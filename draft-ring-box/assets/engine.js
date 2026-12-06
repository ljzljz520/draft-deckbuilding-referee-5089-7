/*!
 * 三人环传 · 轮抽小牌盒 —— 纯规则引擎
 * 无 DOM / 无依赖，浏览器经典脚本与 Node(require) 共用。
 * 浏览器挂载 globalThis.DraftBox；Node 下 module.exports = DraftBox。
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.DraftBox = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const VERSION = '1.1.0';
  const SEAT_ORDER = ['S1', 'S2', 'S3'];
  const WITHDRAW_REJECT_CODE = 'WITHDRAW_CONTENT_VIEWED';
  const RING_EXTRAS_DISABLED_CODE = 'RING_EXTRAS_DISABLED';

  function nextSeat(seat) {
    const i = SEAT_ORDER.indexOf(seat);
    return SEAT_ORDER[(i + 1) % SEAT_ORDER.length];
  }

  /* ------------------------------------------------------------------ */
  /* 环向数学：换向 / 跳席时统一由这里重算收件环                            */
  /* ------------------------------------------------------------------ */

  /** 沿环序 order 从 seat 前进 steps 步（steps=1 即正常下家；skip 个跳过席位 => steps=1+skip）。 */
  function ringStep(order, seat, steps) {
    const ord = order && order.length ? order : SEAT_ORDER;
    const i = ord.indexOf(seat);
    if (i < 0) return null;
    const n = ord.length;
    const s = ((Number(steps) || 0) % n + n) % n;
    return ord[(i + s) % n];
  }

  /** 一次传递的收件席：正常前进 1 步，再跳过 skip 席。 */
  function recipientFor(orderOrState, seat, skip) {
    const order = Array.isArray(orderOrState) ? orderOrState : (orderOrState && orderOrState.direction) || SEAT_ORDER;
    return ringStep(order, seat, 1 + (Number(skip) || 0));
  }

  /** 反转环序（固定锚点 order[0]，便于展示 S1→S2→S3 与 S1→S3→S2 两种环）。 */
  function reverseRingOrder(order) {
    const ord = (order && order.length ? order : SEAT_ORDER).slice();
    return [ord[0]].concat(ord.slice(1).reverse());
  }

  function ringLabel(order) {
    const ord = order || SEAT_ORDER;
    return ord.join('→') + '→' + ord[0];
  }

  function extrasOn(state) {
    return !state.options || state.options.ringExtras !== false;
  }

  function seatName(state, id) {
    const s = (state.seats || []).find((x) => x.id === id);
    return s ? s.name : id;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleDeterministic(ids, seed) {
    const arr = ids.slice();
    const rnd = mulberry32(seed || 1);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function ok(result, extra) {
    return Object.assign({ ok: true }, result || {}, extra || {});
  }

  function fail(code, message, extra) {
    return Object.assign({ ok: false, code, message }, extra || {});
  }

  /* ------------------------------------------------------------------ */
  /* 状态工厂                                                            */
  /* ------------------------------------------------------------------ */

  function createGame(spec) {
    spec = spec || {};
    const cards = spec.cards || [];
    const ringOrder = (spec.direction && spec.direction.length ? spec.direction : SEAT_ORDER).slice();
    const state = {
      format: 'draft-ring-box/1',
      version: VERSION,
      scenarioId: spec.id || spec.scenarioId || 'custom',
      title: spec.title || '三人环传小牌盒',
      direction: ringOrder, // 当前生效的收件环序（换向即时翻转；deferred 模式在交接完成时提交）
      options: {
        ringExtras: spec.ringExtras !== false, // 新能力总开关：轮次换向 / 弃传 / 跳席
        reverseMode: spec.reverseMode || 'immediate' // immediate=按换向后席位重排在途包；deferred=保留原轮次直至交接
      },
      stagedRing: null, // deferred 模式下待交接完成后提交的新环序
      ringLog: [], // 每次换向的审计记录（含两种策略下的在途包重路由）
      routeLog: [], // 逐手公开流向（from→to / skip / 当时环序 / 结局），不含未选手牌身份
      rounds: [], // 显式开启的新一轮记录
      discardRecords: [], // 弃传动作入账的公开弃牌堆记录（身份可被裁判/断言核对）
      seats: spec.seats || [
        { id: 'S1', name: '席1', title: '东座', color: '#e0a458' },
        { id: 'S2', name: '席2', title: '南座', color: '#6fb7a8' },
        { id: 'S3', name: '席3', title: '西座', color: '#9b8fd4' }
      ],
      cardDefs: cards,
      cardIndex: new Map(cards.map((c) => [c.id, c])),
      universe: cards.map((c) => c.id),
      box: {
        cards: (spec.initialBox || cards.map((c) => c.id)).slice(),
        holder: spec.holder || 'S1',
        status: 'open', // open（持盒席可见）| sealed（密封待开包）
        round: 1,
        fromSeat: null
      },
      hands: { S1: [], S2: [], S3: [] },
      privateViewed: { S1: false, S2: false, S3: false },
      pending: null, // { seat, cardId, boxIndex } 已选取但尚未传递的暂存牌
      handRecords: [], // 每手记录（含已撤回/已锁定）
      lockedHandNos: {},
      ledger: [], // 计数台账（每个动作一行，失败动作也留痕）
      events: [],
      publicZone: { cards: [], note: '公开区只登记张数，不展示牌张身份' },
      redeals: [],
      seq: 0,
      lastResult: null
    };
    return state;
  }

  function snapshotCounts(state) {
    return {
      boxBefore: 0, // 由 dispatch 填充
      boxAfter: state.box.cards.length,
      private: {
        S1: state.hands.S1.length,
        S2: state.hands.S2.length,
        S3: state.hands.S3.length
      },
      public: state.publicZone.cards.length,
      pendingCount: state.pending ? 1 : 0
    };
  }

  function pushEvent(state, type, payload) {
    const ev = Object.assign({ seq: state.seq, type }, payload);
    state.events.push(ev);
    return ev;
  }

  function pushLedger(state, row) {
    state.ledger.push(Object.assign({ seq: state.seq }, row));
  }

  /* ------------------------------------------------------------------ */
  /* 守恒与视图                                                          */
  /* ------------------------------------------------------------------ */

  /** 全桌牌张身份分区核对：每张牌恰好位于 私牌/在盒/暂存/公开区 之一。 */
  function partition(state) {
    const locations = new Map(); // cardId -> location string
    const duplicates = [];
    const put = (cardId, loc) => {
      if (!cardId) return;
      if (locations.has(cardId)) duplicates.push({ cardId, a: locations.get(cardId), b: loc });
      else locations.set(cardId, loc);
    };
    state.hands.S1.forEach((c) => put(c, 'private:S1'));
    state.hands.S2.forEach((c) => put(c, 'private:S2'));
    state.hands.S3.forEach((c) => put(c, 'private:S3'));
    state.box.cards.forEach((c) => put(c, 'box:' + state.box.holder + ':' + state.box.status));
    if (state.pending) put(state.pending.cardId, 'pending:' + state.pending.seat);
    state.publicZone.cards.forEach((c) => put(c, 'public'));

    const universe = state.universe.slice();
    const missing = universe.filter((id) => !locations.has(id));
    const extra = Array.from(locations.keys()).filter((id) => state.cardIndex.size && !state.cardIndex.has(id));
    const total = universe.length;
    const located = locations.size;
    const ok = duplicates.length === 0 && missing.length === 0 && extra.length === 0 && located === total;
    return {
      ok, total, located, duplicates, missing, extra,
      locations: Object.fromEntries(locations),
      counts: {
        private: { S1: state.hands.S1.length, S2: state.hands.S2.length, S3: state.hands.S3.length },
        box: state.box.cards.length,
        pending: state.pending ? 1 : 0,
        public: state.publicZone.cards.length
      }
    };
  }

  /**
   * 席位视图：只返回该席在当前信息状态下“能够据以选牌”的内容。
   * 裁判视图 viewerSeat=null 返回全部身份（用于重放核对）。
   */
  function viewFor(state, viewerSeat) {
    const referee = !viewerSeat;
    const boxVisible = referee || (state.box.status === 'open' && state.box.holder === viewerSeat);
    const handView = {};
    SEAT_ORDER.forEach((sid) => {
      // 私牌数量对全桌可见；身份仅裁判视图，或「本席视图 + 该席已执行查看私牌」时揭示。
      // 席位 X 的观察视图永远看不到其他席位的私牌身份。
      const revealed = referee || (viewerSeat === sid && state.privateViewed[sid]);
      handView[sid] = {
        count: state.hands[sid].length,
        visible: revealed,
        cards: revealed ? state.hands[sid].slice() : []
      };
    });
    return {
      viewer: viewerSeat || 'REFEREE',
      referee,
      ring: state.direction.slice(),
      ringLabel: ringLabel(state.direction),
      ringExtras: !!extrasOn(state),
      reverseMode: state.options ? state.options.reverseMode : 'immediate',
      stagedRing: state.stagedRing ? state.stagedRing.slice() : null,
      box: {
        holder: state.box.holder,
        status: state.box.status,
        round: state.box.round,
        count: state.box.cards.length,
        cards: boxVisible ? state.box.cards.slice() : null, // null = 只能看到牌背与数量
        visibleTo: boxVisible ? (referee ? 'referee' : state.box.holder) : null
      },
      pending: state.pending
        ? { seat: state.pending.seat, cardId: referee || state.pending.seat === viewerSeat ? state.pending.cardId : null }
        : null,
      hands: handView,
      privateViewed: Object.assign({}, state.privateViewed),
      publicCount: state.publicZone.cards.length, // 公开区/公共弃牌堆任何视图都只见数量
      publicCards: referee ? state.publicZone.cards.slice() : null,
      discardCount: state.discardRecords.length,
      handRecords: state.handRecords.map((r) => ({
        no: r.no, seat: r.seat, cardId: r.cardId, round: r.round,
        status: r.status, outcome: r.outcome || 'kept', withdrawn: !!r.withdrawn, locked: !!r.locked,
        openedByNext: !!r.openedByNext, privateSeen: !!r.privateSeen,
        sentTo: r.sentTo, skip: r.skip || 0, direction: (r.direction || SEAT_ORDER).slice(),
        rerouted: !!r.rerouted, originalSentTo: r.originalSentTo || null
      }))
    };
  }

  /**
   * 逐手公开流向（任何视图都可看路线与张数；非裁判视图不附带牌张身份，
   * 因而不会揭露仍在他人私牌/未选牌中的身份）。
   */
  function publicFlow(state, viewerSeat) {
    const referee = !viewerSeat;
    return state.routeLog.map((r) => ({
      seq: r.seq, kind: r.kind || 'pass', handNo: r.handNo || null,
      from: r.fromSeat, to: r.toSeat, oldTo: r.oldToSeat || null,
      skip: r.skip || 0, direction: (r.direction || state.direction).slice(),
      outcome: r.outcome || 'kept', round: r.round,
      cardId: referee ? (r.cardId || (state.handRecords.find((h) => h.no === r.handNo) || {}).cardId || null) : null
    }));
  }

  /**
   * 匿名牌堆来源核对：换向后仍可沿『手记录 + 逐段流向 + 换向审计』回答
   * 「当前这只密封牌堆由哪些手抽出过牌、经过哪些收件席、是否被换向改派」。
   * 裁判视图给身份；席位视图只给路线与计数（牌堆身份仍按信息边界脱敏）。
   */
  function pileProvenance(state, viewerSeat) {
    const referee = !viewerSeat;
    const part = partition(state);
    const chain = state.handRecords.map((r) => ({
      handNo: r.no, passSeq: r.passSeq || null, seat: r.seat,
      cardId: referee ? r.cardId : null,
      outcome: r.outcome || 'kept', round: r.round,
      withdrawn: !!r.withdrawn, locked: !!r.locked,
      route: { from: r.fromSeat || r.seat, to: r.sentTo },
      skip: r.skip || 0, direction: (r.direction || SEAT_ORDER).slice(),
      rerouted: !!r.rerouted, originalSentTo: r.originalSentTo || null,
      openedByNext: !!r.openedByNext
    }));
    return {
      ok: part.ok,
      total: part.total,
      pile: {
        holder: state.box.holder, status: state.box.status, round: state.box.round,
        count: state.box.cards.length,
        identities: referee ? state.box.cards.slice() : null
      },
      ring: {
        effective: state.direction.slice(), label: ringLabel(state.direction),
        staged: state.stagedRing ? state.stagedRing.slice() : null,
        reversals: state.ringLog.map((r) => ({
          seq: r.seq, mode: r.mode, seat: r.seat,
          fromOrder: r.fromOrder.slice(), toOrder: r.toOrder.slice(),
          atBoundary: r.atBoundary, holderBefore: r.holderBefore,
          rerouted: (r.rerouted || []).map((x) => Object.assign({}, x)),
          committedAt: r.committedAt || null
        }))
      },
      chain,
      routes: publicFlow(state, viewerSeat),
      discards: state.discardRecords.map((d) => ({
        seq: d.seq, handNo: d.handNo, seat: d.seat, round: d.round,
        cardId: referee ? d.cardId : null, toSeat: d.toSeat, skip: d.skip || 0
      })),
      counts: part.counts,
      identityEquation: part.counts && (part.total ===
        (part.counts.private.S1 + part.counts.private.S2 + part.counts.private.S3) +
        part.counts.box + part.counts.pending + part.counts.public)
    };
  }

  /* ------------------------------------------------------------------ */
  /* 动作分发（状态机）                                                   */
  /* ------------------------------------------------------------------ */

  function normalizeAction(action) {
    return {
      type: action.type || action.op,
      seat: action.seat || null,
      cardId: action.cardId || action.card || null,
      handNo: action.handNo != null ? action.handNo : null,
      seed: action.seed,
      expect: action.expect || null,
      mode: action.mode || null, // reverseDirection: immediate | deferred
      skip: action.skip != null ? Number(action.skip) : 0 // 传递时跳过的席位数
    };
  }

  function findHandRecord(state, no) {
    return state.handRecords.find((r) => r.no === no) || null;
  }

  function dispatch(state, rawAction) {
    const action = normalizeAction(rawAction);
    state.seq += 1;
    const seq = state.seq;
    const boxBefore = state.box.cards.length;
    const holderBefore = state.box.holder;
    const statusBefore = state.box.status;
    const directionBefore = state.direction.slice();
    let result;
    let rowCard = action.cardId;
    let rowHandNo = action.handNo;
    let note = '';

    const baseRow = {
      seq, op: action.type, seat: action.seat, handNo: rowHandNo, cardId: rowCard,
      skip: action.skip || 0, mode: action.mode || null,
      boxBefore, boxAfter: boxBefore, holderBefore, holderAfter: holderBefore,
      boxStatusBefore: statusBefore, boxStatusAfter: state.box.status,
      directionBefore: directionBefore.slice(), directionAfter: directionBefore.slice(),
      private: { S1: state.hands.S1.length, S2: state.hands.S2.length, S3: state.hands.S3.length },
      public: state.publicZone.cards.length, pendingCount: state.pending ? 1 : 0,
      ok: true, code: null, note: ''
    };

    try {
      switch (action.type) {
        case 'select': {
          result = doSelect(state, action);
          break;
        }
        case 'cancelSelect': {
          result = doCancelSelect(state, action);
          break;
        }
        case 'pass': {
          result = doPass(state, action);
          const rec = state.handRecords[state.handRecords.length - 1];
          if (rec && rec.seat === action.seat && !rec.withdrawn) { rowHandNo = rec.no; baseRow.handNo = rec.no; baseRow.cardId = rec.cardId; }
          break;
        }
        case 'discardPass':
        case 'discard': {
          result = doDiscardPass(state, action);
          if (result.ok && result.handNo) {
            baseRow.handNo = result.handNo; rowHandNo = result.handNo;
            baseRow.cardId = result.cardId; rowCard = result.cardId;
          }
          break;
        }
        case 'reverseDirection':
        case 'reverse': {
          result = doReverseDirection(state, action);
          break;
        }
        case 'beginRound': {
          result = doBeginRound(state, action);
          break;
        }
        case 'openPack': {
          result = doOpenPack(state, action);
          break;
        }
        case 'viewPrivate': {
          result = doViewPrivate(state, action);
          break;
        }
        case 'withdraw': {
          result = doWithdraw(state, action);
          if (result.recordNo) { baseRow.handNo = result.recordNo; rowHandNo = result.recordNo; baseRow.cardId = result.cardId || baseRow.cardId; }
          break;
        }
        case 'lockHand': {
          result = doLockHand(state, action);
          break;
        }
        case 'redeal': {
          result = doRedeal(state, action);
          break;
        }
        default:
          result = fail('UNKNOWN_ACTION', '未知动作：' + action.type);
      }
    } catch (e) {
      result = fail('ENGINE_EXCEPTION', String(e && e.message || e));
    }

    baseRow.ok = !!result.ok;
    baseRow.code = result.code || null;
    baseRow.note = result.message || '';
    baseRow.boxAfter = state.box.cards.length;
    baseRow.holderAfter = state.box.holder;
    baseRow.boxStatusAfter = state.box.status;
    baseRow.directionAfter = state.direction.slice();
    baseRow.private = { S1: state.hands.S1.length, S2: state.hands.S2.length, S3: state.hands.S3.length };
    baseRow.public = state.publicZone.cards.length;
    baseRow.pendingCount = state.pending ? 1 : 0;
    pushLedger(state, baseRow);
    pushEvent(state, 'action:' + action.type, {
      seq, seat: action.seat, ok: !!result.ok, code: result.code || null,
      cardId: baseRow.cardId, handNo: baseRow.handNo, skip: action.skip || 0,
      direction: state.direction.slice(), message: result.message || ''
    });
    state.lastResult = result;
    return result;
  }

  function doSelect(state, a) {
    if (!a.seat || SEAT_ORDER.indexOf(a.seat) < 0) return fail('BAD_SEAT', '缺少有效席位');
    if (state.box.holder !== a.seat) {
      return fail('NOT_HOLDER', seatName(state, a.seat) + ' 不是当前持盒席，当前持盒为 ' + seatName(state, state.box.holder));
    }
    if (state.box.status !== 'open') {
      return fail('PACK_SEALED', '牌堆仍密封，' + seatName(state, a.seat) + ' 需先开包才能选牌');
    }
    if (state.pending) return fail('PENDING_EXISTS', '已有一张已选取未传递的牌，请先传递或取消');
    const idx = state.box.cards.indexOf(a.cardId);
    if (idx < 0) return fail('CARD_NOT_IN_BOX', '牌 ' + a.cardId + ' 不在当前牌堆中，不能选取');
    state.box.cards.splice(idx, 1);
    state.pending = { seat: a.seat, cardId: a.cardId, boxIndex: idx };
    pushEvent(state, 'card-selected', { seat: a.seat, cardId: a.cardId, boxIndex: idx, remaining: state.box.cards.length });
    return ok({ cardId: a.cardId, remaining: state.box.cards.length });
  }

  function doCancelSelect(state, a) {
    if (!state.pending) return fail('NO_PENDING', '当前没有暂存的选取');
    if (a.seat && state.pending.seat !== a.seat) return fail('NOT_OWN_PENDING', '只能取消本席的选取');
    const p = state.pending;
    state.box.cards.splice(Math.min(p.boxIndex, state.box.cards.length), 0, p.cardId);
    state.pending = null;
    pushEvent(state, 'select-cancelled', { seat: p.seat, cardId: p.cardId });
    return ok({ restored: p.cardId });
  }

  /**
   * 传递提交内核：把暂存牌按 outcome 入账（kept=进入送牌席私牌；discarded=进入公共弃牌堆），
   * 并把余牌密封按『当前生效环序 + skip』交给收件席。反向/跳席同时发生时在此统一重算收件环。
   */
  function commitPendingPass(state, a, outcome) {
    if (!state.pending) return fail('NO_PENDING', '请先选取一张牌，再传递余牌');
    if (a.seat && state.pending.seat !== a.seat) return fail('NOT_OWN_PENDING', '只能传递本席选取后的余牌');
    const skip = Math.max(0, Number(a.skip) || 0);
    if (skip > 0 && !extrasOn(state)) {
      return fail(RING_EXTRAS_DISABLED_CODE, '跳席需要先启用「轮次换向/弃传/跳席」新能力');
    }
    const seat = state.pending.seat;
    const cardId = state.pending.cardId;
    const boxIndex = state.pending.boxIndex;
    const order = state.direction.slice();
    const sentTo = recipientFor(order, seat, skip);
    const no = state.handRecords.length + 1;

    if (outcome === 'discarded') {
      state.publicZone.cards.push(cardId);
      state.discardRecords.push({
        seq: state.seq, handNo: no, seat, cardId, round: state.box.round,
        skip, direction: order.slice(), toSeat: sentTo, at: new Date(0).toISOString()
      });
    } else {
      state.hands[seat].push(cardId);
    }

    const rec = {
      no, seat, cardId,
      outcome: outcome || 'kept', // kept=选入私牌；discarded=弃传进入公共弃牌堆
      round: state.box.round,
      boxBeforeSelect: state.box.cards.length + 1,
      boxAfterPass: state.box.cards.length,
      restoreIndex: boxIndex,
      handIndexInPrivate: outcome === 'discarded' ? -1 : state.hands[seat].length - 1,
      fromSeat: seat,
      sentTo,
      skip,
      direction: order.slice(),
      rerouted: false,
      originalSentTo: null,
      status: 'committed', // committed | withdrawn | locked | discarded
      withdrawn: false,
      locked: false,
      openedByNext: false,
      privateSeen: !!state.privateViewed[seat],
      passSeq: state.seq
    };
    if (outcome === 'discarded') rec.status = 'discarded';
    state.handRecords.push(rec);
    state.routeLog.push({
      seq: state.seq, handNo: no, fromSeat: seat, toSeat: sentTo,
      skip, direction: order.slice(), outcome: rec.outcome, round: state.box.round
    });
    state.pending = null;
    state.box.fromSeat = seat;
    state.box.holder = sentTo;
    state.box.status = 'sealed';
    pushEvent(state, outcome === 'discarded' ? 'discard-pass' : 'pack-passed', {
      handNo: no, seat, cardId, to: sentTo, skip, direction: order.slice(),
      remaining: state.box.cards.length, sealed: true, outcome: rec.outcome,
      publicCount: state.publicZone.cards.length
    });
    return ok({
      handNo: no, cardId, sentTo, skip, direction: order.slice(),
      outcome: rec.outcome, remaining: state.box.cards.length,
      publicCount: state.publicZone.cards.length
    });
  }

  function doPass(state, a) {
    return commitPendingPass(state, a, 'kept');
  }

  function doDiscardPass(state, a) {
    if (!extrasOn(state)) {
      return fail(RING_EXTRAS_DISABLED_CODE, '弃传动作需要先启用「轮次换向/弃传/跳席」新能力');
    }
    return commitPendingPass(state, a, 'discarded');
  }

  /**
   * 轮次换向。
   * mode='immediate'（按换向后席位重排待传牌）：立即翻转生效环序；若存在『已送出、
   * 仍密封在收件席且对方未开包』的在途牌包，则按新环序从送牌席重算收件席并改派。
   * mode='deferred'（保留原传递轮次直至交接）：只登记待提交环序，当前在途包仍走原收件环，
   * 等收件席 openPack 完成交接时才提交新环序（若换向时牌堆本就打开，则下一手即生效）。
   */
  function doReverseDirection(state, a) {
    if (!extrasOn(state)) {
      return fail(RING_EXTRAS_DISABLED_CODE, '轮次换向需要先启用「轮次换向/弃传/跳席」新能力');
    }
    if (a.seat && SEAT_ORDER.indexOf(a.seat) < 0) return fail('BAD_SEAT', '缺少有效换向席位');
    const mode = a.mode || state.options.reverseMode || 'immediate';
    if (mode !== 'immediate' && mode !== 'deferred') {
      return fail('BAD_REVERSE_MODE', '换向策略只能是 immediate 或 deferred');
    }
    const fromOrder = state.direction.slice();
    const toOrder = reverseRingOrder(fromOrder);
    const reversal = {
      seq: state.seq, seat: a.seat || null, mode,
      fromOrder, toOrder, atBoundary: state.box.status,
      holderBefore: state.box.holder, rerouted: [], committedAt: null
    };

    if (mode === 'deferred') {
      if (state.box.status === 'sealed') {
        // 当前交接尚未完成：保留原轮次与原收件席，待开包交接时提交。
        state.stagedRing = toOrder.slice();
        state.ringLog.push(reversal);
        pushEvent(state, 'direction-reverse-staged', {
          mode, fromOrder, toOrder, effective: fromOrder.slice(),
          holder: state.box.holder, note: '保留原传递轮次直至收件席开包交接'
        });
        return ok({ mode, direction: fromOrder.slice(), staged: toOrder.slice(), effective: fromOrder.slice(), awaitingOpen: true, rerouted: [] });
      }
      // 牌堆已打开（上一交接已完成或开局）：没有在途交接，新环序立即对下一手生效。
      state.direction = toOrder.slice();
      state.stagedRing = null;
      reversal.committedAt = state.seq;
      state.ringLog.push(reversal);
      pushEvent(state, 'direction-reversed', { mode, fromOrder, toOrder, rerouted: [], committed: 'at-open-boundary' });
      return ok({ mode, direction: toOrder.slice(), staged: null, awaitingOpen: false, rerouted: [] });
    }

    // immediate：立即换环，并重算在途密封包的收件环。
    state.direction = toOrder.slice();
    state.stagedRing = null;
    const rerouted = rerouteInFlightPack(state, toOrder, reversal);
    reversal.rerouted = rerouted;
    reversal.committedAt = state.seq;
    state.ringLog.push(reversal);
    pushEvent(state, 'direction-reversed', {
      mode, fromOrder, toOrder, rerouted,
      note: rerouted.length ? '已按换向后席位重排在途匿名牌堆的收件环' : '当前无在途密封包，新环序作用于下一手'
    });
    return ok({ mode, direction: toOrder.slice(), staged: null, awaitingOpen: false, rerouted });
  }

  /** 按新环序重路由当前在途、未开包的密封牌包；返回改派明细（同时改写手记录与盒持盒席，留审计字段）。 */
  function rerouteInFlightPack(state, newOrder, reversal) {
    const out = [];
    if (state.box.status !== 'sealed' || !state.box.fromSeat) return out;
    const sender = state.box.fromSeat;
    const holder = state.box.holder;
    const rec = state.handRecords
      .filter((r) => r.seat === sender && !r.withdrawn && r.sentTo === holder && r.round === state.box.round)
      .pop();
    if (!rec || rec.openedByNext) return out;
    const newTo = recipientFor(newOrder, sender, rec.skip || 0);
    if (newTo === holder) return out;
    rec.originalSentTo = rec.sentTo;
    rec.sentTo = newTo;
    rec.rerouted = true;
    rec.rerouteSeq = state.seq;
    rec.directionAfter = newOrder.slice();
    state.box.holder = newTo;
    state.routeLog.push({
      seq: state.seq, handNo: rec.no, kind: 'reroute', fromSeat: sender,
      oldToSeat: holder, toSeat: newTo, skip: rec.skip || 0,
      direction: newOrder.slice(), outcome: rec.outcome, round: rec.round
    });
    out.push({ handNo: rec.no, seat: sender, cardId: rec.cardId, from: sender, oldTo: holder, newTo, skip: rec.skip || 0 });
    pushEvent(state, 'pack-rerouted', {
      handNo: rec.no, seat: sender, oldTo: holder, to: newTo,
      skip: rec.skip || 0, direction: newOrder.slice(), cardId: rec.cardId
    });
    return out;
  }

  /** 显式开启新一轮（轮次计数 +1，不移动牌张；用于「反向传牌后再启一轮」的边界标记）。 */
  function doBeginRound(state, a) {
    if (a.seat && SEAT_ORDER.indexOf(a.seat) < 0) return fail('BAD_SEAT', '缺少有效席位');
    state.box.round += 1;
    const rec = { seq: state.seq, round: state.box.round, seat: a.seat || null, at: state.seq };
    state.rounds.push(rec);
    pushEvent(state, 'round-begun', { round: state.box.round, seat: a.seat || null });
    return ok({ round: state.box.round });
  }

  function doOpenPack(state, a) {
    if (!a.seat) return fail('BAD_SEAT', '缺少席位');
    if (state.box.holder !== a.seat) {
      return fail('NOT_HOLDER', '当前牌盒在 ' + seatName(state, state.box.holder) + ' 手中');
    }
    if (state.box.status !== 'sealed') return fail('PACK_ALREADY_OPEN', '牌堆已是打开状态');
    state.box.status = 'open';
    const last = state.handRecords[state.handRecords.length - 1];
    if (last && last.sentTo === a.seat && !last.withdrawn) {
      last.openedByNext = true;
      last.openSeq = state.seq;
    }
    // deferred 换向：收件席开包即本次交接完成，此刻提交保留期内的新环序。
    let ringCommitted = null;
    if (state.stagedRing) {
      ringCommitted = state.stagedRing.slice();
      state.direction = state.stagedRing.slice();
      state.stagedRing = null;
      const rev = state.ringLog[state.ringLog.length - 1];
      if (rev && rev.mode === 'deferred') rev.committedAt = state.seq;
      pushEvent(state, 'direction-reversed-committed', {
        seq: state.seq, seat: a.seat, direction: ringCommitted,
        note: '原传递轮次已随开包交接完成，换向后环序自此手之后生效'
      });
    }
    pushEvent(state, 'pack-opened', {
      seat: a.seat, round: state.box.round,
      cardIds: state.box.cards.slice(), count: state.box.cards.length,
      direction: state.direction.slice(), ringCommitted
    });
    return ok({ openedBy: a.seat, count: state.box.cards.length, cardIds: state.box.cards.slice(), direction: state.direction.slice(), ringCommitted });
  }

  function doViewPrivate(state, a) {
    if (!a.seat || SEAT_ORDER.indexOf(a.seat) < 0) return fail('BAD_SEAT', '缺少有效席位');
    state.privateViewed[a.seat] = true;
    state.handRecords.forEach((r) => {
      if (r.seat === a.seat && !r.withdrawn) r.privateSeen = true;
    });
    pushEvent(state, 'private-viewed', {
      seat: a.seat, cardIds: state.hands[a.seat].slice(), count: state.hands[a.seat].length
    });
    return ok({ seat: a.seat, cards: state.hands[a.seat].slice() });
  }

  /**
   * 撤牌（核心规则）：只撤回『一席刚送出的牌包』——即最近一条本席送出、
   * 仍在下游密封处的手记录。
   * 可盲复原条件：下家尚未开包 且 送牌席尚未查看私牌 且 该手未锁定。
   */
  function doWithdraw(state, a) {
    const seat = a.seat;
    if (!seat) return fail('BAD_SEAT', '缺少撤牌席位');

    // 只取本席最近一条未撤回的手记录（= 本席刚送出的那一包）
    let rec = null;
    for (let i = state.handRecords.length - 1; i >= 0; i--) {
      const r = state.handRecords[i];
      if (r.seat === seat && !r.withdrawn) { rec = r; break; }
    }
    if (!rec) return fail('NO_SENT_PACK', seatName(state, seat) + ' 没有刚送出、可撤回的牌包');
    if (rec.locked) {
      return fail('HAND_LOCKED', '第 ' + rec.no + ' 手已锁定，不能撤回', { recordNo: rec.no });
    }
    if (state.box.round !== rec.round || state.box.holder !== rec.sentTo || state.box.status !== 'sealed') {
      return fail('BOUNDARY_MOVED', '该牌包已离开传牌边界，不能按『刚送出的牌包』撤回', { recordNo: rec.no });
    }

    const flags = { openedByNext: !!rec.openedByNext, privateSeen: !!rec.privateSeen };
    if (flags.openedByNext || flags.privateSeen) {
      const reasons = [];
      if (flags.openedByNext) reasons.push('下家已开包查看余牌');
      if (flags.privateSeen) reasons.push('本席已查看私牌（所选牌身份已被知晓）');
      return fail(WITHDRAW_REJECT_CODE,
        '内容已经过查看（' + reasons.join('；') + '），不能复原为盲选；请锁住该手或按桌规重新发包',
        { recordNo: rec.no, cardId: rec.cardId, flags });
    }

    // —— 合法盲复原：把所选牌按原索引插回盒中，私牌清单移除 ——
    const handArr = state.hands[seat];
    const hi = handArr.indexOf(rec.cardId);
    if (hi >= 0) handArr.splice(hi, 1);
    const insertAt = Math.max(0, Math.min(rec.restoreIndex, state.box.cards.length));
    state.box.cards.splice(insertAt, 0, rec.cardId);
    rec.withdrawn = true;
    rec.status = 'withdrawn';
    rec.withdrawSeq = state.seq;
    state.box.holder = seat;
    state.box.status = 'open';
    state.box.fromSeat = null;
    pushEvent(state, 'withdraw-ok', {
      handNo: rec.no, seat, cardId: rec.cardId, restoredIndex: insertAt,
      boxCount: state.box.cards.length, scope: 'one-seat-last-sent-pack'
    });
    return ok({ recordNo: rec.no, cardId: rec.cardId, restoredIndex: insertAt, boxCount: state.box.cards.length });
  }

  function doLockHand(state, a) {
    const rec = findHandRecord(state, a.handNo);
    if (!rec) return fail('HAND_NOT_FOUND', '找不到第 ' + a.handNo + ' 手记录');
    if (rec.withdrawn) return fail('HAND_WITHDRAWN', '第 ' + rec.no + ' 手已撤回，无需锁定');
    rec.locked = true;
    rec.status = 'locked';
    rec.lockSeq = state.seq;
    state.lockedHandNos[rec.no] = true;
    pushEvent(state, 'hand-locked', { handNo: rec.no, seat: rec.seat, cardId: rec.cardId });
    return ok({ handNo: rec.no });
  }

  /**
   * 桌规重新发包：当前在传余牌收为新一包，按固定种子确定性重排，
   * 轮次 +1，仍交当前持盒席密封待开。牌张身份集合不变（守恒）。
   */
  function doRedeal(state, a) {
    const before = state.box.cards.slice();
    const seed = a.seed != null ? a.seed : (Date.now ? 20261204 : 1);
    const order = shuffleDeterministic(before, seed);
    state.box.cards = order;
    state.box.round += 1;
    state.box.status = 'sealed';
    state.redeals.push({ seq: state.seq, round: state.box.round, seed, count: order.length, order });
    pushEvent(state, 'redeal', {
      round: state.box.round, seed, count: order.length, order,
      holder: state.box.holder, rule: '锁定争议手后，当前余牌重排为新一包'
    });
    return ok({ round: state.box.round, seed, order, count: order.length });
  }

  /* ------------------------------------------------------------------ */
  /* 脚本重放与牌张追踪                                                  */
  /* ------------------------------------------------------------------ */

  function replay(spec, actions) {
    const state = createGame(spec);
    const results = [];
    (actions || []).forEach((act) => {
      results.push(dispatch(state, act));
    });
    return { state, results };
  }

  /** 沿脚本追踪某张牌在每个动作后的位置（盒内随盒移动 / 进入私牌）。 */
  function traceScript(spec, cardId) {
    const state = createGame(spec);
    const originSeat = (spec.track && spec.track.originSeat) || spec.holder || 'S1';
    const trace = [];
    let where = { zone: 'box', holder: state.box.holder, privateSeat: null };
    let prevAtOrigin = true; // 开局牌盒就在原玩家席

    const record = (action, result, returned) => {
      trace.push({
        seq: state.seq,
        op: action.op || action.type,
        seat: action.seat || null,
        ok: result.ok !== false,
        cardId: action.card || action.cardId || null,
        where: { zone: where.zone, holder: where.holder, privateSeat: where.privateSeat || null },
        boxCount: state.box.cards.length,
        inBox: state.box.cards.includes(cardId),
        inPrivate: SEAT_ORDER.some((s) => state.hands[s].includes(cardId)),
        atOrigin: where.zone === 'box' && where.holder === originSeat,
        returnedToOrigin: !!returned
      });
    };

    const actions = spec.actions || [];
    actions.forEach((raw) => {
      const action = normalizeAction(raw);
      const isTrackSelect = action.type === 'select' && action.cardId === cardId;
      const result = dispatch(state, raw);

      if (isTrackSelect && result.ok) {
        where = { zone: 'private', privateSeat: action.seat, holder: null };
      } else if (action.type === 'pass' && where.zone === 'box') {
        where = { zone: 'box', holder: state.box.holder, privateSeat: null };
      } else if (action.type === 'withdraw' && result.ok) {
        const inPriv = SEAT_ORDER.some((s) => state.hands[s].includes(cardId));
        where = inPriv
          ? { zone: 'private', privateSeat: action.seat, holder: null }
          : { zone: 'box', holder: state.box.holder, privateSeat: null };
      } else if (action.type === 'redeal' || action.type === 'openPack') {
        if (where.zone === 'box') where = { zone: 'box', holder: state.box.holder, privateSeat: null };
      }

      const atOrigin = where.zone === 'box' && where.holder === originSeat;
      const returned = atOrigin && !prevAtOrigin;
      record(raw, result, returned);
      prevAtOrigin = atOrigin;
    });

    const firstReturn = trace.find((t) => t.returnedToOrigin) || null;
    return {
      cardId, originSeat,
      trace,
      firstReturn: firstReturn ? { seq: firstReturn.seq, afterHand: trace.slice(0, firstReturn.seq).filter((t) => t.op === 'pass').length, holder: originSeat } : null,
      finalWhere: trace.length ? trace[trace.length - 1].where : where
    };
  }

  /* ------------------------------------------------------------------ */
  /* 并发协议实验室：锁定交接 / 可撤销预约（安全 & 朴素竞争）             */
  /* ------------------------------------------------------------------ */

  const Lab = {
    /** 枚举两个有序程序的全部交错（保持各自内部顺序）。 */
    enumerateSchedules(programs) {
      const [a, b] = programs;
      const out = [];
      const merge = (i, j, acc) => {
        if (i === a.length && j === b.length) { out.push(acc.slice()); return; }
        if (i < a.length) merge(i + 1, j, acc.concat([Object.assign({ actor: 'A' }, a[i])]));
        if (j < b.length) merge(i, j + 1, acc.concat([Object.assign({ actor: 'B' }, b[j])]));
      };
      merge(0, 0, []);
      return out;
    },

    createRunner(protocol, cardIds) {
      const mode = protocol === 'naive' || protocol === 'revocable-naive' ? 'naive'
        : protocol === 'locked' || protocol === 'locked-handoff' ? 'locked' : 'safe';
      const pool = {};
      cardIds.forEach((id) => { pool[id] = { owner: null, reservation: null }; });
      const claims = [];
      const traces = [];
      let doubleTake = false;

      function apply(op) {
        const o = Object.assign({}, op);
        const card = pool[o.card];
        let r;
        if (!card) r = fail('UNKNOWN_CARD', '未知牌 ' + o.card);
        else if (o.op === 'reserve') {
          if (mode === 'naive') {
            card.reservation = o.seat; // 朴素实现：无原子冲突检查，后写覆盖
            r = ok({ reserved: o.card, by: o.seat });
          } else {
            if (card.owner || card.reservation) r = fail('RESERVE_CONFLICT', o.card + ' 已被预约/取走');
            else { card.reservation = o.seat; r = ok({ reserved: o.card, by: o.seat }); }
          }
        } else if (o.op === 'revoke') {
          if (card.reservation === o.seat) { card.reservation = null; r = ok({ revoked: o.card, by: o.seat }); }
          else r = fail('REVOKE_NOT_OWNER', '该预约不属于 ' + o.seat);
        } else if (o.op === 'confirm') {
          if (mode === 'naive') {
            if (card.owner && card.owner !== o.seat) doubleTake = true;
            card.owner = o.seat;
            card.reservation = null;
            claims.push({ card: o.card, by: o.seat });
            if (claims.filter((c) => c.card === o.card).length > 1) doubleTake = true;
            r = ok({ claimed: o.card, by: o.seat, naive: true });
          } else {
            if (card.reservation !== o.seat || card.owner) {
              r = fail('CONFIRM_CONFLICT', o.card + ' 的预约状态不允许 ' + o.seat + ' 确认');
            } else {
              card.owner = o.seat; card.reservation = null;
              claims.push({ card: o.card, by: o.seat });
              r = ok({ claimed: o.card, by: o.seat });
            }
          }
        } else if (o.op === 'claim') {
          // 锁定后交接：检查与变更在同一把表锁内原子完成
          if (card.owner || card.reservation) {
            r = fail('CARD_TAKEN', o.card + ' 已被 ' + (card.owner || card.reservation) + ' 锁定');
          } else {
            card.owner = o.seat;
            claims.push({ card: o.card, by: o.seat });
            r = ok({ claimed: o.card, by: o.seat, locked: true });
          }
        } else {
          r = fail('UNKNOWN_LAB_OP', o.op);
        }
        traces.push({ op: o.op, seat: o.seat, card: o.card, ok: !!r.ok, code: r.code || null });
        return r;
      }

      function partitionOk() {
        const claimCards = claims.map((c) => c.card);
        const dup = claimCards.filter((id, i) => claimCards.indexOf(id) !== i);
        const owned = Object.keys(pool).filter((id) => pool[id].owner);
        return dup.length === 0 && owned.length === claims.length && !doubleTake;
      }

      return {
        protocol, pool, claims, traces, apply,
        get doubleTake() { return doubleTake; },
        partitionOk,
        owners() {
          const o = {};
          Object.keys(pool).forEach((id) => { if (pool[id].owner) o[id] = pool[id].owner; });
          return o;
        }
      };
    },

    runSchedule(schedule, protocol, cardIds) {
      const runner = Lab.createRunner(protocol, cardIds);
      schedule.forEach((op) => runner.apply(op));
      const target = cardIds[1] || cardIds[0];
      return {
        protocol,
        schedule: schedule.map((o) => o.actor + ':' + o.op + '(' + o.seat + ',' + o.card + ')'),
        traces: runner.traces,
        claims: runner.claims.slice(),
        owners: runner.owners(),
        doubleTake: runner.doubleTake,
        partitionOk: runner.partitionOk()
      };
    },

    compare(scenario) {
      const target = scenario.target;
      const cards = scenario.freezeCards.slice();
      const S2 = scenario.lastTwo[0];
      const S3 = scenario.lastTwo[1];

      const racePrograms = {
        'locked-handoff': [
          [{ op: 'claim', seat: S2, card: target }],
          [{ op: 'claim', seat: S3, card: target }]
        ],
        'revocable-safe': [
          [{ op: 'reserve', seat: S2, card: target }, { op: 'confirm', seat: S2, card: target }],
          [{ op: 'reserve', seat: S3, card: target }, { op: 'confirm', seat: S3, card: target }]
        ],
        'revocable-naive': [
          [{ op: 'reserve', seat: S2, card: target }, { op: 'confirm', seat: S2, card: target }],
          [{ op: 'reserve', seat: S3, card: target }, { op: 'confirm', seat: S3, card: target }]
        ]
      };

      const summary = {};
      const examples = {};
      Object.keys(racePrograms).forEach((proto) => {
        const schedules = Lab.enumerateSchedules(racePrograms[proto]);
        const runs = schedules.map((s) => Lab.runSchedule(s, proto, cards));
        const bad = runs.filter((r) => !r.partitionOk);
        const winners = {};
        runs.forEach((r) => {
          const w = r.owners[target];
          winners[w || 'none'] = (winners[w || 'none'] || 0) + 1;
        });
        summary[proto] = {
          schedules: runs.length,
          badSchedules: bad.length,
          doubleTakeSchedules: runs.filter((r) => r.doubleTake).length,
          winners
        };
        examples[proto] = runs;
      });

      // 撤销预约路径：S2 预约后撤销，S3 预约并确认
      const revokePrograms = [
        [{ op: 'reserve', seat: S2, card: target }, { op: 'revoke', seat: S2, card: target }],
        [{ op: 'reserve', seat: S3, card: target }, { op: 'confirm', seat: S3, card: target }]
      ];
      const revokeRuns = Lab.enumerateSchedules(revokePrograms)
        .map((s) => Lab.runSchedule(s, 'revocable-safe', cards));
      summary.revoke = {
        schedules: revokeRuns.length,
        badSchedules: revokeRuns.filter((r) => !r.partitionOk).length,
        doubleTakeSchedules: revokeRuns.filter((r) => r.doubleTake).length
      };
      examples.revoke = revokeRuns;

      return { target, cards, summary, examples };
    }
  };

  /* ------------------------------------------------------------------ */
  /* 环向换向 / 弃传 / 跳席 对照实验室（Node 结果脚本与浏览器新标签共用）     */
  /* ------------------------------------------------------------------ */

  const RingLab = {
    /** 跳席 × 环向 的收件环重算矩阵（纯函数，独立可核对）。 */
    skipMatrix() {
      const d0 = SEAT_ORDER.slice(); // S1→S2→S3→S1
      const d1 = reverseRingOrder(d0); // S1→S3→S2→S1
      const rows = [];
      [['原方向 D0', d0], ['换向 D1', d1]].forEach(([label, order]) => {
        SEAT_ORDER.forEach((seat) => {
          [0, 1].forEach((skip) => {
            rows.push({
              ring: label, order: order.slice(), seat, skip,
              steps: 1 + skip, recipient: recipientFor(order, seat, skip),
              skipped: skip === 1 ? ringStep(order, seat, 1) : null // 被跳过的紧邻下家
            });
          });
        });
      });
      return rows;
    },

    compactLedger(state) {
      return state.ledger.map((r) => ({
        seq: r.seq, op: r.op, seat: r.seat, handNo: r.handNo, cardId: r.cardId,
        ok: r.ok, code: r.code || null, skip: r.skip || 0, mode: r.mode || null,
        boxBefore: r.boxBefore, boxAfter: r.boxAfter,
        holderBefore: r.holderBefore, holderAfter: r.holderAfter,
        boxStatusAfter: r.boxStatusAfter,
        directionAfter: (r.directionAfter || state.direction).slice(),
        private: { S1: r.private.S1, S2: r.private.S2, S3: r.private.S3 },
        public: r.public, pendingCount: r.pendingCount, note: r.note || ''
      }));
    },

    perHand(state) {
      return state.handRecords.map((r) => ({
        handNo: r.no, passSeq: r.passSeq || null, seat: r.seat, cardId: r.cardId,
        outcome: r.outcome || 'kept', round: r.round,
        boxRemaining: r.boxAfterPass,
        from: r.fromSeat || r.seat, to: r.sentTo,
        skip: r.skip || 0, direction: (r.direction || SEAT_ORDER).slice(),
        rerouted: !!r.rerouted, originalSentTo: r.originalSentTo || null,
        withdrawn: !!r.withdrawn, locked: !!r.locked
      }));
    },

    /** 跑一个剧本并提取每手剩余牌数 / 流向 / 终态分区 / 逐动作守恒 / 行动权追溯。 */
    runPlaybook(input, scenarioKey, actions, overrides) {
      const sc = input.scenarios[scenarioKey] || {};
      const spec = Object.assign({}, input, sc, { seats: input.seats }, overrides || {});
      const { state, results } = replay(spec, actions || sc.actions);
      let everyStepConserved = true;
      const g = createGame(spec);
      (actions || sc.actions || []).forEach((act) => { dispatch(g, act); if (!partition(g).ok) everyStepConserved = false; });
      const part = partition(state);
      // 行动权追溯：每个提交行（pass/discardPass）动作开始时持盒席必须就是动作席。
      const rights = [];
      state.ledger.forEach((r) => {
        if (r.op === 'pass' || r.op === 'discardPass') {
          rights.push({
            seq: r.seq, op: r.op, actor: r.seat, holderBefore: r.holderBefore,
            actorHeldRights: r.seat === r.holderBefore,
            recipientAfter: r.holderAfter, boxAfter: r.boxAfter
          });
        }
      });
      return {
        scenarioKey,
        specOptions: { ringExtras: spec.ringExtras !== false, reverseMode: spec.reverseMode || 'immediate' },
        ok: results.every((r) => r.ok !== false) || results.length === 0,
        failedActions: results.map((r, i) => ({ seq: i + 1, ok: r.ok, code: r.code || null, message: r.message || '' }))
          .filter((x) => !x.ok),
        ledger: RingLab.compactLedger(state),
        perHand: RingLab.perHand(state),
        flow: publicFlow(state),
        provenance: pileProvenance(state),
        final: {
          box: state.box.cards.length, holder: state.box.holder, status: state.box.status, round: state.box.round,
          boxIds: state.box.cards.slice(),
          private: { S1: state.hands.S1.length, S2: state.hands.S2.length, S3: state.hands.S3.length },
          privateIds: { S1: state.hands.S1.slice(), S2: state.hands.S2.slice(), S3: state.hands.S3.slice() },
          public: state.publicZone.cards.length, publicIds: state.publicZone.cards.slice(),
          pending: state.pending ? 1 : 0
        },
        conservation: { ok: part.ok, total: part.total, counts: part.counts, duplicates: part.duplicates, missing: part.missing, extra: part.extra },
        everyStepConserved,
        actionRightsTrace: rights,
        ringLog: state.ringLog.map((r) => ({
          seq: r.seq, mode: r.mode, fromOrder: r.fromOrder.slice(), toOrder: r.toOrder.slice(),
          holderBefore: r.holderBefore, rerouted: r.rerouted || [], committedAt: r.committedAt || null
        }))
      };
    },

    /** 同一输入下『新能力关 / 开』A/B：关=纯旧环序剧本（仅 select/pass/open）；开=换向·弃传完整剧本。 */
    abToggle(input) {
      const lab = input.ringExtrasLab || {};
      const offActions = (lab.ab && lab.ab.offActions) || [];
      const off = RingLab.runPlaybook(input, 'ringReverse', offActions, { ringExtras: false, reverseMode: 'immediate' });
      const on = RingLab.runPlaybook(input, 'ringReverse', input.scenarios.ringReverse.actions, { ringExtras: true });
      // 开关闸门探针：关闭时新动作必须被拒绝且不改状态。
      const gateProbe = (op, extra) => {
        const spec = Object.assign({}, input, input.scenarios.ringReverse, { seats: input.seats, ringExtras: false });
        const g = createGame(spec);
        dispatch(g, { op: 'select', seat: 'S1', card: 'R01' });
        const r = dispatch(g, Object.assign({ op, seat: 'S1' }, extra || {}));
        return { op, ok: !!r.ok, code: r.code || null, stateUnchanged: g.ledger.length === 2 && !!g.pending && g.box.cards.length === 8 };
      };
      const gates = [
        gateProbe('reverseDirection', { mode: 'immediate' }),
        gateProbe('discardPass', {}),
        gateProbe('pass', { skip: 1 })
      ];
      const countDiff = on.ledger.map((row, i) => {
        const o = off.ledger[i];
        return {
          seqOn: row.seq, opOn: row.op, boxAfterOn: row.boxAfter,
          privateOn: row.private, publicOn: row.public, holderAfterOn: row.holderAfter, directionOn: row.directionAfter,
          offAtSameIndex: o ? { seqOff: o.seq, opOff: o.op, boxAfterOff: o.boxAfter, privateOff: o.private, publicOff: o.public, holderAfterOff: o.holderAfter, directionOff: o.directionAfter } : null
        };
      });
      const handCountOff = off.perHand.map((h) => ({ handNo: h.handNo, boxRemaining: h.boxRemaining, seat: h.seat, to: h.to, outcome: h.outcome }));
      const handCountOn = on.perHand.map((h) => ({ handNo: h.handNo, boxRemaining: h.boxRemaining, seat: h.seat, to: h.to, outcome: h.outcome, skip: h.skip, rerouted: h.rerouted }));
      return { off, on, gates, handCountOff, handCountOn, countDiff };
    },

    /** 交换行动先后：成对剧本终点身份/计数一致，且每行剩余牌数可追溯到行动权方。 */
    orderSwap(input) {
      const pairs = ((input.ringExtrasLab && input.ringExtrasLab.orderSwap && input.ringExtrasLab.orderSwap.pairs) || []);
      return pairs.map((p) => {
        const a = RingLab.runPlaybook(input, p.scenarioKey || 'ringReverse', p.a.actions, p.a.overrides);
        const b = RingLab.runPlaybook(input, p.scenarioKey || 'ringReverse', p.b.actions, p.b.overrides);
        const samePartition = JSON.stringify(a.final.privateIds) === JSON.stringify(b.final.privateIds) &&
          JSON.stringify(a.final.publicIds) === JSON.stringify(b.final.publicIds) &&
          JSON.stringify(a.final.boxIds) === JSON.stringify(b.final.boxIds) &&
          a.final.box === b.final.box;
        const sameHandCounts = JSON.stringify(a.perHand.map((h) => h.boxRemaining)) ===
          JSON.stringify(b.perHand.map((h) => h.boxRemaining));
        const traceA = a.actionRightsTrace.every((r) => r.actorHeldRights);
        const traceB = b.actionRightsTrace.every((r) => r.actorHeldRights);
        return {
          name: p.name, description: p.description || '',
          a: { label: p.a.label, ledger: a.ledger, perHand: a.perHand, final: a.final, conservation: a.conservation, everyStepConserved: a.everyStepConserved, rightsTraceOk: traceA },
          b: { label: p.b.label, ledger: b.ledger, perHand: b.perHand, final: b.final, conservation: b.conservation, everyStepConserved: b.everyStepConserved, rightsTraceOk: traceB },
          endStatesEqual: samePartition, handCountSequencesEqual: sameHandCounts,
          traceabilityOk: traceA && traceB,
          ok: samePartition && sameHandCounts && traceA && traceB && a.everyStepConserved && b.everyStepConserved && a.conservation.ok && b.conservation.ok
        };
      });
    },

    /** 两策略对照：同一前缀到换向边界，immediate 重排在途包 vs deferred 保留原轮次至开包交接。 */
    comparePolicies(input) {
      const immediate = RingLab.runPlaybook(input, 'ringReverse', input.scenarios.ringReverse.actions, { ringExtras: true, reverseMode: 'immediate' });
      const deferred = RingLab.runPlaybook(input, 'ringReverseHold', input.scenarios.ringReverseHold.actions, { ringExtras: true, reverseMode: 'deferred' });
      const revI = immediate.ringLog[0] || null;
      const revD = deferred.ringLog[0] || null;
      const boundary = {
        // 换向动作那一行的持盒后席位：immediate=重算后的 S1；deferred=仍为原收件 S3
        immediateReverseRow: immediate.ledger.find((r) => r.op === 'reverseDirection') || null,
        deferredReverseRow: deferred.ledger.find((r) => r.op === 'reverseDirection') || null,
        immediateReroute: revI && revI.rerouted ? revI.rerouted : [],
        deferredStaged: !!(revD && deferred.ledger.some((r) => r.op === 'openPack' && r.directionAfter.join(',') === 'S1,S3,S2'))
      };
      const flowDiff = immediate.perHand.map((h, i) => {
        const d = deferred.perHand[i];
        return {
          handNo: h.handNo,
          immediate: { seat: h.seat, cardId: h.cardId, boxRemaining: h.boxRemaining, to: h.to, outcome: h.outcome, skip: h.skip, rerouted: h.rerouted },
          deferred: d ? { seat: d.seat, cardId: d.cardId, boxRemaining: d.boxRemaining, to: d.to, outcome: d.outcome, skip: d.skip, rerouted: d.rerouted } : null,
          boxCountSame: d ? h.boxRemaining === d.boxRemaining : null,
          flowSame: d ? h.to === d.to && h.seat === d.seat : null
        };
      });
      return { immediate, deferred, boundary, flowDiff };
    },

    /** 最后两席同时改选：复用并发实验室，并给出全桌守恒证书。 */
    lastTwo(input) {
      const cl = input.scenarios.concurrentLastTwo;
      const cmp = Lab.compare(cl);
      const locked = cmp.summary['locked-handoff'];
      const safe = cmp.summary['revocable-safe'];
      const naive = cmp.summary['revocable-naive'];
      const revoke = cmp.summary.revoke;
      return {
        scenario: 'concurrentLastTwo', target: cl.target, lastTwo: cl.lastTwo,
        lockedHandoff: locked, revocableSafe: safe, revocableNaive: naive, revoke,
        productionConservationOk: locked.badSchedules === 0 && safe.badSchedules === 0 && revoke.badSchedules === 0,
        naiveHazardReproduced: naive.doubleTakeSchedules === 6 && naive.badSchedules === 6,
        certificate: '最后两席 ' + cl.lastTwo.join(' 与 ') + ' 同时改选 ' + cl.target +
          '：锁定后交接 ' + locked.schedules + ' 个交错全部守恒（0 双取）；安全可撤销预约 ' +
          safe.schedules + ' 交错全部守恒；朴素预约 ' + naive.doubleTakeSchedules + '/' + naive.schedules + ' 复现双取（反面）。'
      };
    },

    /** 汇总全部新能力验收项，产出可存档的结果报告（Node 脚本与浏览器标签共用）。 */
    buildReport(input) {
      const checks = [];
      const add = (id, name, ok, detail) => checks.push({ id, name, ok: !!ok, detail: detail || '' });

      const matrix = RingLab.skipMatrix();
      const combo = matrix.find((r) => r.ring.indexOf('换向') >= 0 && r.seat === 'S1' && r.skip === 1);
      const comboS2 = matrix.find((r) => r.ring.indexOf('换向') >= 0 && r.seat === 'S2' && r.skip === 1);
      add('skip-ring-recompute', '反向传牌 + 跳过一席同时发生：收件环按换向后环序重算（D1 S1 skip1→S2；D1 S2 skip1→S3）',
        combo && combo.recipient === 'S2' && comboS2 && comboS2.recipient === 'S3',
        JSON.stringify(combo) + ' / ' + JSON.stringify(comboS2));
      add('skip-matrix-complete', '跳席矩阵覆盖 2 环序 × 3 席 × 2 跳席 = 12 个收件结果', matrix.length === 12, 'rows=' + matrix.length);

      const pol = RingLab.comparePolicies(input);
      const ir = pol.boundary.immediateReverseRow, dr = pol.boundary.deferredReverseRow;
      add('policy-immediate-reroutes', '策略A『按换向后席位重排待传牌』：换向行持盒后由 S3 重算为 S1，手#2 留 rerouted 审计',
        ir && ir.holderAfter === 'S1' && pol.boundary.immediateReroute.length === 1 &&
        pol.boundary.immediateReroute[0].oldTo === 'S3' && pol.boundary.immediateReroute[0].newTo === 'S1',
        'immediateReverseRow=' + JSON.stringify(ir && { holderBefore: ir.holderBefore, holderAfter: ir.holderAfter, directionAfter: ir.directionAfter }) +
        ' reroute=' + JSON.stringify(pol.boundary.immediateReroute));
      add('policy-deferred-keeps-leg', '策略B『保留原传递轮次直至交接』：换向行持盒后仍为 S3、环序不变，S3 开包后才提交 D1',
        dr && dr.holderAfter === 'S3' && JSON.stringify(dr.directionAfter) === JSON.stringify(['S1', 'S2', 'S3']) && pol.boundary.deferredStaged,
        'deferredReverseRow=' + JSON.stringify(dr && { holderBefore: dr.holderBefore, holderAfter: dr.holderAfter, directionAfter: dr.directionAfter }) +
        ' committedAfterOpen=' + pol.boundary.deferredStaged);
      add('policy-both-conserved', '两策略全程每动作牌张身份守恒，终点计数各自闭合',
        pol.immediate.everyStepConserved && pol.deferred.everyStepConserved &&
        pol.immediate.conservation.ok && pol.deferred.conservation.ok,
        'immediate=' + JSON.stringify(pol.immediate.conservation.counts) + ' deferred=' + JSON.stringify(pol.deferred.conservation.counts));
      const boxCountsSame = pol.flowDiff.every((f) => f.boxCountSame);
      add('policy-per-hand-counts', '两策略每手传递后盒余同为 8..0（差异只在收件流向与取牌席位），可逐手复查',
        boxCountsSame && pol.immediate.perHand.length === 9,
        pol.flowDiff.map((f) => '#' + f.handNo + ' 盒余' + f.immediate.boxRemaining + '/' + f.deferred.boxRemaining +
          ' 流向 ' + f.immediate.seat + '→' + f.immediate.to + ' vs ' + f.deferred.seat + '→' + f.deferred.to).join('；'));
      add('provenance-after-reversal', '换向后仍可核对匿名牌堆来源：链含 9 手、换向审计与改派记录',
        pol.immediate.provenance.chain.length === 9 && pol.immediate.ringLog.length === 1 &&
        pol.immediate.provenance.routes.some((r) => r.kind === 'reroute'),
        'chain=' + pol.immediate.provenance.chain.length + ' reversals=' + pol.immediate.ringLog.length +
        ' routes=' + pol.immediate.provenance.routes.length);

      const ab = RingLab.abToggle(input);
      add('ab-gates-when-off', '关闭新能力时换向/弃传/跳席三个新动作均被 RING_EXTRAS_DISABLED 拒绝且状态不变',
        ab.gates.every((g) => !g.ok && g.code === RING_EXTRAS_DISABLED_CODE && g.stateUnchanged),
        JSON.stringify(ab.gates));
      add('ab-off-legacy-counts', '同输入关闭新能力：旧环序 9 手盒余 8..0，终态私牌 3/3/3、公共弃牌 0',
        ab.off.perHand.length === 9 && ab.off.perHand.map((h) => h.boxRemaining).join(',') === '8,7,6,5,4,3,2,1,0' &&
        ab.off.final.private.S1 === 3 && ab.off.final.private.S2 === 3 && ab.off.final.private.S3 === 3 && ab.off.final.public === 0,
        JSON.stringify({ perHand: ab.handCountOff, final: ab.off.final }));
      add('ab-on-new-counts', '同一输入启用新能力：9 手盒余仍 8..0，但 R04 弃传入公共堆、收件环随换向/跳席改变',
        ab.on.perHand.length === 9 && ab.on.final.publicIds.join(',') === 'R04' && ab.on.final.public === 1 &&
        ab.on.final.private.S1 === 4 && ab.on.final.private.S2 === 2 && ab.on.final.private.S3 === 2 &&
        ab.on.perHand.some((h) => h.outcome === 'discarded' && h.cardId === 'R04') &&
        ab.on.perHand.find((h) => h.handNo === 3).to === 'S2' &&
        ab.on.perHand.find((h) => h.handNo === 2).rerouted === true,
        JSON.stringify({ perHand: ab.handCountOn, final: { private: ab.on.final.private, privateIds: ab.on.final.privateIds, publicIds: ab.on.final.publicIds } }));
      const abHandDiff = ab.handCountOn.map((h, i) => {
        const o = ab.handCountOff[i] || {};
        return {
          handNo: h.handNo, boxSame: h.boxRemaining === o.boxRemaining,
          flowChanged: h.seat !== o.seat || h.to !== o.to || h.outcome !== o.outcome ||
            (h.skip || 0) !== (o.skip || 0) || !!h.rerouted
        };
      });
      const changedHands = abHandDiff.filter((d) => d.flowChanged).map((d) => '#' + d.handNo);
      add('ab-difference-attributable', '开/关两次按手号读取每手剩余牌数：盒余序列完全相同（8..0），但 ' + changedHands.join('、') +
        ' 的取牌席/流向/结局不同，差异可归因于本次能力选择（同牌盒、同选牌次序 R01..R09）',
        abHandDiff.length === 9 && abHandDiff.every((d) => d.boxSame) && changedHands.length >= 4 &&
        ab.on.conservation.ok && ab.off.conservation.ok,
        '盒余逐手相同；流向改变的手：' + changedHands.join(','));

      const swaps = RingLab.orderSwap(input);
      swaps.forEach((s) => {
        add('order-swap:' + s.name, '交换行动先后后每手剩余牌数仍可追溯至取得行动权的一方（' + s.name + '）',
          s.ok, s.description + '；A 权追溯=' + s.traceabilityOk + ' 终点相等=' + s.endStatesEqual + ' 盒余序列相等=' + s.handCountSequencesEqual);
      });

      const lt = RingLab.lastTwo(input);
      add('last-two-conservation-recorded', '最后两席同时改选：锁定交接/安全预约全部交错全桌身份守恒，朴素反面 6/6 复现双取',
        lt.productionConservationOk && lt.naiveHazardReproduced, lt.certificate);

      // 全部剧本逐动作守恒总览
      const runs = [pol.immediate, pol.deferred, ab.off, ab.on].concat(swaps.flatMap((s) => [s.a, s.b]));
      const allConserved = runs.every((r) => r.everyStepConserved && r.conservation.ok);
      add('all-ring-runs-conservation', '本次全部环传运行（两策略/A-B/顺序交换）每个动作后牌张身份全桌守恒', allConserved,
        runs.map((r) => (r.scenarioKey || 'swap') + ':' + (r.conservation.ok ? 'ok' : 'BAD')).join(' '));

      const passed = checks.filter((c) => c.ok).length;
      return {
        artifact: 'draft-ring-box/ring-extras-results',
        engineVersion: VERSION,
        generatedBy: 'assets/engine.js RingLab.buildReport（Node tests/ring-extras-check.cjs 与浏览器⑥标签共用）',
        checks,
        summary: { total: checks.length, passed, failed: checks.length - passed, ok: passed === checks.length },
        skipMatrix: matrix,
        policies: pol,
        abToggle: {
          gates: ab.gates, handCountOff: ab.handCountOff, handCountOn: ab.handCountOn,
          handDiff: abHandDiff,
          offFinal: ab.off.final, onFinal: ab.on.final
        },
        orderSwap: swaps,
        lastTwo: lt
      };
    }
  };

  /* ------------------------------------------------------------------ */
  /* 共享断言内核（Node assertions.cjs 与浏览器自检共用）                 */
  /* ------------------------------------------------------------------ */

  function runScenario(spec, actions) {
    return replay(spec, actions);
  }

  function verifyAll(input, expected) {
    const checks = [];
    const add = (name, cond, detail) => checks.push({ name, ok: !!cond, detail: detail || '' });
    const scenarios = input.scenarios || {};
    const expSc = (expected && expected.scenarios) || {};

    // 1) 五个剧本齐备
    ['canonical', 'withdrawBeforeOpen', 'withdrawAfterView', 'practiceThree', 'concurrentLastTwo']
      .forEach((k) => add('参考输入包含剧本 ' + k, !!scenarios[k]));

    // 2) 线性剧本：逐行台账 + 守恒 + expect 结果
    ['canonical', 'withdrawBeforeOpen', 'practiceThree'].forEach((key) => {
      const sc = scenarios[key];
      const exp = expSc[key];
      if (!sc || !exp) return;
      const { state, results } = replay(sc, sc.actions);
      const expRows = exp.ledger || [];
      let rowsMatch = state.ledger.length === expRows.length;
      const mismatches = [];
      state.ledger.forEach((row, i) => {
        const e = expRows[i];
        if (!e) { mismatches.push('多出实际行 seq=' + row.seq); return; }
        ['seq', 'op', 'seat', 'handNo', 'cardId', 'ok', 'code', 'boxBefore', 'boxAfter',
          'holderBefore', 'holderAfter', 'boxStatusAfter', 'public', 'pendingCount']
          .forEach((f) => {
            const av = row[f];
            const ev = e[f];
            const same = (av === ev) || (av == null && ev == null);
            if (!same) mismatches.push('seq' + row.seq + '.' + f + ': 实际=' + JSON.stringify(av) + ' 预期=' + JSON.stringify(ev));
          });
        ['S1', 'S2', 'S3'].forEach((s) => {
          if (row.private[s] !== e.private[s]) mismatches.push('seq' + row.seq + '.private.' + s + ': 实际=' + row.private[s] + ' 预期=' + e.private[s]);
        });
      });
      if (state.ledger.length < expRows.length) mismatches.push('实际行数不足');
      rowsMatch = mismatches.length === 0;
      add('[' + key + '] 每手剩余牌数台账逐行等于另算预期（' + expRows.length + ' 行）', rowsMatch,
        rowsMatch ? expRows.map((r) => 'seq' + r.seq + ' ' + r.op + ' 盒余 ' + r.boxAfter).join('；')
          : mismatches.slice(0, 8).join(' | '));

      const part = partition(state);
      add('[' + key + '] 终点牌张身份全桌守恒（' + part.total + ' 张无重复/缺失）', part.ok,
        JSON.stringify(part.counts));

      // 每个台账行时刻的守恒（重放中逐动作快照）
      const guard = replay(sc, sc.actions);
      let everyStepConserved = true;
      const g2 = createGame(sc);
      sc.actions.forEach((act) => { dispatch(g2, act); if (!partition(g2).ok) everyStepConserved = false; });
      add('[' + key + '] 每个动作后分区守恒', everyStepConserved);

      // expect 注解
      (sc.actions || []).forEach((act, i) => {
        if (act.expect) {
          const r = results[i];
          const cond = r.ok === !!act.expect.ok &&
            (act.expect.code == null || r.code === act.expect.code);
          add('[' + key + '] 动作 seq' + (i + 1) + ' ' + (act.op) + ' 结果符合参考预期', cond,
            '实际 ok=' + r.ok + ' code=' + r.code + '；预期 ' + JSON.stringify(act.expect));
        }
      });

      const fin = exp.final || {};
      add('[' + key + '] 终点计数符合预期',
        state.box.cards.length === fin.box &&
        state.hands.S1.length === fin.private.S1 &&
        state.hands.S2.length === fin.private.S2 &&
        state.hands.S3.length === fin.private.S3,
        '实际 box=' + state.box.cards.length + ' private=' + JSON.stringify({ S1: state.hands.S1.length, S2: state.hands.S2.length, S3: state.hands.S3.length }));
    });

    // 3) 撤牌对照 B：基线拒绝 + 两个分支
    const wv = scenarios.withdrawAfterView;
    const wve = expSc.withdrawAfterView;
    if (wv && wve) {
      const base = replay(wv, wv.actions);
      const baseRowsOk = compareRows(base.state.ledger, wve.base.ledger);
      add('[withdrawAfterView] 查看私牌后的撤牌被拒绝且台账符合预期',
        baseRowsOk && base.results[3] && base.results[3].ok === false &&
        base.results[3].code === WITHDRAW_REJECT_CODE,
        '拒绝码=' + (base.results[3] && base.results[3].code));
      add('[withdrawAfterView] 拒绝后状态不变（盒 11、S1 私牌 1、密封在 S2）',
        base.state.box.cards.length === 11 && base.state.hands.S1.length === 1 &&
        base.state.box.holder === 'S2' && base.state.box.status === 'sealed');

      Object.keys(wv.branches || {}).forEach((bk) => {
        const branch = wv.branches[bk];
        const be = wve.branches[bk];
        const g = createGame(wv);
        wv.actions.forEach((a) => dispatch(g, a));
        const tailResults = branch.actions.map((a) => dispatch(g, a));
        const tailRows = g.ledger.slice(wv.actions.length);
        const rowsOk = compareRows(tailRows, be.ledger);
        const part = partition(g);
        add('[withdrawAfterView/' + bk + '] 分支台账符合预期（' + be.ledger.length + ' 行）', rowsOk,
          rowsOk ? '' : rowMismatch(tailRows, be.ledger).slice(0, 6).join(' | '));
        add('[withdrawAfterView/' + bk + '] 分支终点身份守恒', part.ok, JSON.stringify(part.counts));
        add('[withdrawAfterView/' + bk + '] 分支终点计数符合预期',
          g.box.cards.length === be.final.box &&
          g.hands.S1.length === be.final.private.S1 &&
          g.hands.S2.length === be.final.private.S2 &&
          g.hands.S3.length === be.final.private.S3,
          'box=' + g.box.cards.length + ' private=' + JSON.stringify({ S1: g.hands.S1.length, S2: g.hands.S2.length, S3: g.hands.S3.length }));
        if (bk === 'redeal') {
          const rd = tailResults[1];
          const perm = rd.ok && rd.order.length === 11 &&
            rd.order.slice().sort().join(',') === wv.initialBox.filter((id) => !['K05'].includes(id)).sort().join(',');
          add('[withdrawAfterView/redeal] 重新发包仅重排 11 张余牌、身份集合不变、轮次 +1',
            perm && g.box.round === 2, '新次序=' + (rd.order || []).join(','));
        }
        if (bk === 'lock') {
          add('[withdrawAfterView/lock] 第 1 手处于 locked 状态且 K05 仍在 S1 私牌',
            g.handRecords[0].locked === true && g.hands.S1.includes('K05'));
        }
      });
    }

    // 4) 练习局追踪
    const pt = scenarios.practiceThree;
    const pte = expSc.practiceThree;
    if (pt && pte && pte.trace) {
      const tr = traceScript(pt, pt.track.cardId);
      const expFirst = pte.trace.firstReturn;
      const cond = tr.firstReturn && expFirst &&
        tr.firstReturn.seq === expFirst.seq &&
        tr.firstReturn.afterHand === expFirst.afterHand &&
        tr.firstReturn.holder === expFirst.holder &&
        tr.trace.filter((t) => t.inPrivate).length === 1 &&
        tr.trace[tr.trace.length - 1].where.privateSeat === 'S3';
      add('[practiceThree] 追踪牌 ' + pt.track.cardId + ' 在第 ' + (expFirst && expFirst.afterHand) +
        ' 手后（seq ' + (expFirst && expFirst.seq) + '）回到原玩家 ' + (expFirst && expFirst.holder), cond,
        tr.firstReturn ? 'firstReturn=' + JSON.stringify(tr.firstReturn) : '未找到回归');
      const { state } = replay(pt, pt.actions);
      add('[practiceThree] 每人恰好三张（S1/S2/S3 = 3/3/3）且盒空',
        state.hands.S1.length === 3 && state.hands.S2.length === 3 && state.hands.S3.length === 3 &&
        state.box.cards.length === 0,
        JSON.stringify({ S1: state.hands.S1, S2: state.hands.S2, S3: state.hands.S3 }));
      add('[practiceThree] 九张牌身份全桌守恒', partition(state).ok);
    }

    // 5) 并发协议实验室
    const cl = scenarios.concurrentLastTwo;
    const cle = (expected.concurrent || {}).lab;
    if (cl && cle) {
      const cmp = Lab.compare(cl);
      ['locked-handoff', 'revocable-safe', 'revocable-naive', 'revoke'].forEach((k) => {
        const a = cmp.summary[k];
        const e = cle[k];
        const cond = a && e && a.schedules === e.schedules && a.badSchedules === e.badSchedules &&
          a.doubleTakeSchedules === e.doubleTakeSchedules;
        add('[concurrent] 协议 ' + k + ' 交错比对符合另算预期 ' + JSON.stringify(e), cond,
          '实际=' + JSON.stringify(a));
      });
      add('[concurrent] 锁定交接：所有交错均无同牌双取',
        cmp.summary['locked-handoff'].badSchedules === 0);
      add('[concurrent] 安全可撤销预约：所有交错均无同牌双取',
        cmp.summary['revocable-safe'].badSchedules === 0);
      add('[concurrent] 朴素可撤销预约：复现同一张 B02 被 S2/S3 先后取走的竞争',
        cmp.summary['revocable-naive'].doubleTakeSchedules === 6 &&
        cmp.examples['revocable-naive'][0].claims.length === 2,
        '示例交错 claims=' + JSON.stringify(cmp.examples['revocable-naive'][0].claims));
    }

    // 6) 席位信息视图审计：每次选牌都发生在持盒席已打开的牌堆内
    ['canonical', 'practiceThree', 'withdrawBeforeOpen'].forEach((key) => {
      const sc = scenarios[key];
      if (!sc) return;
      const g = createGame(sc);
      let auditOk = true; const bad = [];
      sc.actions.forEach((act) => {
        if ((act.op || act.type) === 'select') {
          const visible = g.box.status === 'open' && g.box.holder === act.seat && g.box.cards.includes(act.card);
          if (!visible) { auditOk = false; bad.push('seq' + g.seq + '+1 ' + act.seat + ' 选 ' + act.card + ' 时牌堆不可见'); }
        }
        dispatch(g, act);
      });
      add('[' + key + '] 信息审计：每次选取都有当前打开牌堆中的可见牌作为依据', auditOk, bad.join(' | '));

      // 视图隔离：密封盒对非持盒席只给数量不给身份；他人私牌不可见
      const g2 = createGame(sc);
      if (key === 'canonical') {
        dispatch(g2, sc.actions[0]); dispatch(g2, sc.actions[1]); // 已传 S2 密封
        const s1 = viewFor(g2, 'S1');
        add('[canonical] 视图隔离：S1 观察 S2 处密封盒只见数量（11）不见牌面',
          s1.box.holder === 'S2' && s1.box.status === 'sealed' && s1.box.count === 11 && s1.box.cards === null);
        const s2 = viewFor(g2, 'S2');
        add('[canonical] 视图隔离：S2 开包前也只能看到密封牌背（count=11, cards=null）',
          s2.box.cards === null && s2.box.count === 11);
      }
    });

    // 7) 环向换向 / 弃传 / 跳席：引擎 RingLab 重放 vs tests/compute-expected.cjs 独立预期
    const re = expected.ringExtras;
    if (re) {
      const ringFieldMismatches = (actualRows, expRows, label) => {
        const mm = [];
        if (actualRows.length !== expRows.length) mm.push(label + ' 行数 实际=' + actualRows.length + ' 预期=' + expRows.length);
        actualRows.forEach((r, i) => {
          const e = expRows[i];
          if (!e) { mm.push(label + ' 多出 seq=' + r.seq); return; }
          ['seq', 'op', 'seat', 'handNo', 'cardId', 'ok', 'code', 'skip', 'mode',
            'boxBefore', 'boxAfter', 'holderBefore', 'holderAfter', 'boxStatusAfter',
            'public', 'pendingCount'].forEach((f) => {
            const av = r[f]; const ev = e[f];
            if (!((av === ev) || (av == null && ev == null))) {
              mm.push(label + ' seq' + r.seq + '.' + f + ': 实际=' + JSON.stringify(av) + ' 预期=' + JSON.stringify(ev));
            }
          });
          ['S1', 'S2', 'S3'].forEach((s) => {
            if ((r.private || {})[s] !== (e.private || {})[s]) mm.push(label + ' seq' + r.seq + '.private.' + s);
          });
          if (JSON.stringify(r.directionAfter) !== JSON.stringify(e.directionAfter)) {
            mm.push(label + ' seq' + r.seq + '.directionAfter: 实际=' + JSON.stringify(r.directionAfter) + ' 预期=' + JSON.stringify(e.directionAfter));
          }
        });
        return mm;
      };
      const perHandMismatches = (actual, exp, label) => {
        const mm = [];
        if (actual.length !== exp.length) mm.push(label + ' 手数 实际=' + actual.length + ' 预期=' + exp.length);
        actual.forEach((h, i) => {
          const e = exp[i];
          if (!e) return;
          ['handNo', 'passSeq', 'seat', 'cardId', 'outcome', 'round', 'boxRemaining', 'from', 'to', 'skip', 'rerouted', 'originalSentTo']
            .forEach((f) => { if (h[f] !== e[f]) mm.push(label + ' #' + h.handNo + '.' + f + ': 实际=' + JSON.stringify(h[f]) + ' 预期=' + JSON.stringify(e[f])); });
          if (JSON.stringify(h.direction) !== JSON.stringify(e.direction)) {
            mm.push(label + ' #' + h.handNo + '.direction: 实际=' + JSON.stringify(h.direction) + ' 预期=' + JSON.stringify(e.direction));
          }
        });
        return mm;
      };
      const finalMismatches = (a, e, label) => {
        const mm = [];
        ['box', 'holder', 'status', 'round', 'public', 'pending'].forEach((f) => {
          if (a[f] !== e[f]) mm.push(label + '.final.' + f + ': 实际=' + JSON.stringify(a[f]) + ' 预期=' + JSON.stringify(e[f]));
        });
        ['boxIds', 'privateIds', 'publicIds'].forEach((f) => {
          if (JSON.stringify(a[f]) !== JSON.stringify(e[f])) mm.push(label + '.final.' + f + ': 实际=' + JSON.stringify(a[f]) + ' 预期=' + JSON.stringify(e[f]));
        });
        ['S1', 'S2', 'S3'].forEach((s) => { if (a.private[s] !== e.private[s]) mm.push(label + '.final.private.' + s); });
        return mm;
      };

      // 7.1 跳席 × 环向矩阵逐格一致
      const matrix = RingLab.skipMatrix();
      const matrixMm = [];
      if (matrix.length !== re.skipMatrix.length) matrixMm.push('矩阵行数 ' + matrix.length + ' vs ' + re.skipMatrix.length);
      matrix.forEach((r, i) => {
        const e = re.skipMatrix[i];
        if (!e) return;
        ['ring', 'seat', 'skip', 'steps', 'recipient', 'skipped'].forEach((f) => {
          if (r[f] !== e[f]) matrixMm.push('matrix[' + i + '.' + f + '] 实际=' + JSON.stringify(r[f]) + ' 预期=' + JSON.stringify(e[f]));
        });
        if (JSON.stringify(r.order) !== JSON.stringify(e.order)) matrixMm.push('matrix[' + i + '].order');
      });
      add('[ring-extras] 跳席重算矩阵 12 格与独立计算逐格一致（2 环序×3 席×2 跳席）',
        matrixMm.length === 0, matrixMm.slice(0, 6).join(' | ') || matrix.map((r) => r.ring + ' ' + r.seat + ' skip' + r.skip + '→' + r.recipient).join('；'));

      // 7.2 两种换向策略剧本：台账逐行 + 每手流向 + 终点身份分区
      [['ringReverse', 'immediate'], ['ringReverseHold', 'deferred']].forEach(([key, mode]) => {
        const scn = scenarios[key];
        const expRun = re.scenarios[key];
        if (!scn || !expRun) return;
        const run = RingLab.runPlaybook(input, key, scn.actions, { ringExtras: true, reverseMode: mode });
        const mm = [].concat(
          ringFieldMismatches(run.ledger, expRun.ledger, '[' + key + ']'),
          perHandMismatches(run.perHand, expRun.perHand, '[' + key + ']'),
          finalMismatches(run.final, expRun.final, '[' + key + ']')
        );
        add('[' + key + '] 环传新能力重放与独立预期逐行/逐手/终点一致（' + run.ledger.length + ' 行台账、' + run.perHand.length + ' 手）',
          mm.length === 0 && run.ok && run.failedActions.length === 0,
          mm.slice(0, 8).join(' | ') || ('盒余 ' + run.perHand.map((h) => h.boxRemaining).join(',') + '；终点 ' + JSON.stringify(run.final.privateIds) + ' 公共 ' + JSON.stringify(run.final.publicIds)));
        add('[' + key + '] 每动作守恒 + 行动权追溯全部成立',
          run.everyStepConserved && run.conservation.ok && run.actionRightsTrace.every((t) => t.actorHeldRights),
          'conservation=' + run.conservation.ok + ' rights=' + run.actionRightsTrace.every((t) => t.actorHeldRights));
      });

      // 7.3 A/B 关闭侧（旧环序 26 动作）与关闸探针
      const lab = input.ringExtrasLab || {};
      const offActions = (lab.ab && lab.ab.offActions) || [];
      const offRun = RingLab.runPlaybook(input, 'ringReverse', offActions, { ringExtras: false, reverseMode: 'immediate' });
      const offExp = re.ab.off;
      const offMm = [].concat(
        ringFieldMismatches(offRun.ledger, offExp.ledger, '[ab-off]'),
        perHandMismatches(offRun.perHand, offExp.perHand, '[ab-off]'),
        finalMismatches(offRun.final, offExp.final, '[ab-off]')
      );
      add('[ring-extras-ab] 关闭新能力的旧环序 26 行动作与独立预期一致（9 手盒余 8..0、3/3/3、公共 0）',
        offMm.length === 0 && offRun.failedActions.length === 0,
        offMm.slice(0, 8).join(' | ') || JSON.stringify(offRun.final.privateIds));
      const ab = RingLab.abToggle(input);
      const gateMm = [];
      ab.gates.forEach((g, i) => {
        const e = re.ab.gates[i];
        if (!e || g.op !== e.op || g.ok !== e.ok || g.code !== e.code || g.stateUnchanged !== e.stateUnchanged) {
          gateMm.push('gate' + i + ' 实际=' + JSON.stringify(g) + ' 预期=' + JSON.stringify(e));
        }
      });
      add('[ring-extras-ab] 三个关闸探针与独立推导一致：新动作均 RING_EXTRAS_DISABLED 且状态不变',
        gateMm.length === 0 && ab.gates.every((g) => !g.ok && g.code === RING_EXTRAS_DISABLED_CODE && g.stateUnchanged),
        gateMm.join(' | ') || JSON.stringify(ab.gates));

      // 7.4 顺序交换成对剧本
      const swaps = RingLab.orderSwap(input);
      swaps.forEach((s, i) => {
        const e = re.orderSwap[i];
        if (!e) return;
        const mm = [].concat(
          ringFieldMismatches(s.a.ledger, e.a.ledger, 'swap' + i + '-A'),
          perHandMismatches(s.a.perHand, e.a.perHand, 'swap' + i + '-A'),
          finalMismatches(s.a.final, e.a.final, 'swap' + i + '-A'),
          ringFieldMismatches(s.b.ledger, e.b.ledger, 'swap' + i + '-B'),
          perHandMismatches(s.b.perHand, e.b.perHand, 'swap' + i + '-B'),
          finalMismatches(s.b.final, e.b.final, 'swap' + i + '-B')
        );
        add('[order-swap] ' + s.name + '：引擎成对重放与独立预期一致且终点/盒余/权追溯闭合',
          s.ok && mm.length === 0, mm.slice(0, 8).join(' | ') ||
          ('A=' + JSON.stringify(s.a.final.privateIds) + ' B=' + JSON.stringify(s.b.final.privateIds) + ' box=' + s.a.final.box));
      });

      // 7.5 RingLab 15 项验收报告整体通过（浏览器⑥标签与 tests/ring-extras-check.cjs 共用同一内核）
      const report = RingLab.buildReport(input);
      add('[ring-extras-report] RingLab.buildReport 15 项验收全部 ok（换向两策略/A-B/顺序交换/最后两席守恒）',
        report.summary.ok && report.summary.total === 15,
        report.checks.filter((c) => !c.ok).map((c) => c.id + ':' + c.detail.slice(0, 120)).join(' | ') ||
        report.checks.map((c) => c.id).join(', '));
    }

    const failed = checks.filter((c) => !c.ok);
    return { ok: failed.length === 0, checks, passed: checks.length - failed.length, failedCount: failed.length };
  }

  function compareRows(actual, expected) {
    if (actual.length !== expected.length) return false;
    return rowMismatch(actual, expected).length === 0;
  }

  function rowMismatch(actual, expected) {
    const mm = [];
    actual.forEach((row, i) => {
      const e = expected[i];
      if (!e) { mm.push('多出行 seq=' + row.seq); return; }
      ['seq', 'op', 'seat', 'handNo', 'cardId', 'ok', 'code', 'boxBefore', 'boxAfter',
        'holderBefore', 'holderAfter', 'boxStatusAfter', 'public', 'pendingCount']
        .forEach((f) => {
          const av = row[f]; const ev = e[f];
          if (!((av === ev) || (av == null && ev == null))) {
            mm.push('seq' + row.seq + '.' + f + ': 实际=' + JSON.stringify(av) + ' 预期=' + JSON.stringify(ev));
          }
        });
      ['S1', 'S2', 'S3'].forEach((s) => {
        if (row.private[s] !== e.private[s]) mm.push('seq' + row.seq + '.private.' + s);
      });
    });
    return mm;
  }

  return {
    VERSION, SEAT_ORDER, nextSeat, ringStep, recipientFor, reverseRingOrder, ringLabel,
    createGame, dispatch, replay, partition,
    viewFor, publicFlow, pileProvenance, traceScript, shuffleDeterministic, mulberry32,
    Lab, RingLab, verifyAll,
    WITHDRAW_REJECT_CODE, RING_EXTRAS_DISABLED_CODE
  };
});
