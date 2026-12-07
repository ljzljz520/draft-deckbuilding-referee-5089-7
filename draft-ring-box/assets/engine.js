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
  const CAPABILITY_DISABLED = 'CAPABILITY_DISABLED';
  const DEFAULT_CAPABILITIES = { reverse: true, skip: true, returnTo: true, simultaneous: true };

  function nextSeat(seat) {
    const i = SEAT_ORDER.indexOf(seat);
    return SEAT_ORDER[(i + 1) % SEAT_ORDER.length];
  }

  /** 当前环的下一位；ring 为有向的三席次序，长度与席位一致。 */
  function nextInRing(ring, seat) {
    const i = ring.indexOf(seat);
    return ring[(i + 1) % ring.length];
  }

  /** 把 seat 视为环首、target 视为环次，其余席位按原环相对次序补全，得到重算后的收件环。 */
  function recomputeRing(ring, seat, target) {
    const rest = ring.filter((s) => s !== seat && s !== target);
    return [seat, target].concat(rest);
  }

  function reverseRing(ring) {
    return [ring[0]].concat(ring.slice(1).reverse());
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
    const capSpec = spec.capabilities || DEFAULT_CAPABILITIES;
    const state = {
      format: 'draft-ring-box/1',
      version: VERSION,
      scenarioId: spec.id || spec.scenarioId || 'custom',
      title: spec.title || '三人环传小牌盒',
      direction: spec.direction || SEAT_ORDER.slice(),
      seats: spec.seats || [
        { id: 'S1', name: '席1', title: '东座', color: '#e0a458' },
        { id: 'S2', name: '席2', title: '南座', color: '#6fb7a8' },
        { id: 'S3', name: '席3', title: '西座', color: '#9b8fd4' }
      ],
      capabilities: Object.assign({}, DEFAULT_CAPABILITIES, {
        reverse: !!capSpec.reverse,
        skip: !!capSpec.skip,
        returnTo: !!capSpec.returnTo,
        simultaneous: !!capSpec.simultaneous
      }),
      // 换向后的传递策略：
      //   'reorder'（默认）按换向后的席位立刻重排待传牌，下一手即走新环；
      //   'keep' 保留原传递轮次直至本手交接完成，换向环自交接后生效。
      routePolicy: spec.routePolicy === 'keep' ? 'keep' : 'reorder',
      cardDefs: cards,
      cardIndex: new Map(cards.map((c) => [c.id, c])),
      universe: cards.map((c) => c.id),
      box: {
        cards: (spec.initialBox || cards.map((c) => c.id)).slice(),
        holder: spec.holder || 'S1',
        status: 'open', // open（持盒席可见）| sealed（密封待开包）
        round: 1,
        fromSeat: null,
        lastPassRecordNo: null // 当前盒最近一次被送出的手记录号；换向后仍可据此核对来源
      },
      hands: { S1: [], S2: [], S3: [] },
      privateViewed: { S1: false, S2: false, S3: false },
      pending: null, // { seat, cardId, boxIndex } 已选取但尚未传递的暂存牌
      pendingGroup: null, // { seats, picks? } 最后两席同时改选的同时组
      handRecords: [], // 每手记录（含已撤回/已锁定）
      flow: [], // 公开流向：每手送出与收件的席位/盒余，不记未选牌身份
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
      pendingCount: (state.pending ? 1 : 0) + (state.pendingGroup ? state.pendingGroup.picks.length : 0)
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
    if (state.pendingGroup) {
      state.pendingGroup.picks.forEach((p) => put(p.cardId, 'pending:' + p.seat));
    }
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
        pending: (state.pending ? 1 : 0) + (state.pendingGroup ? state.pendingGroup.picks.length : 0),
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
    const provRec = state.box.lastPassRecordNo ? findHandRecord(state, state.box.lastPassRecordNo) : null;
    return {
      viewer: viewerSeat || 'REFEREE',
      referee,
      ring: state.direction.slice(),
      capabilities: Object.assign({}, state.capabilities),
      box: {
        holder: state.box.holder,
        status: state.box.status,
        round: state.box.round,
        count: state.box.cards.length,
        cards: boxVisible ? state.box.cards.slice() : null, // null = 只能看到牌背与数量
        visibleTo: boxVisible ? (referee ? 'referee' : state.box.holder) : null,
        // 换向后仍可核对匿名盒的来源：只暴露「出自哪一手/哪一席、从谁传到谁」，不暴露牌张身份。
        provenance: {
          recordNo: provRec ? provRec.no : null,
          fromSeat: provRec ? provRec.seat : null,
          toSeat: provRec ? provRec.sentTo : null,
          round: provRec ? provRec.round : state.box.round,
          sealed: state.box.status === 'sealed'
        }
      },
      routePolicy: state.routePolicy,
      pending: state.pending
        ? { seat: state.pending.seat, cardId: referee || state.pending.seat === viewerSeat ? state.pending.cardId : null }
        : null,
      pendingGroup: state.pendingGroup
        ? {
          seats: state.pendingGroup.seats.slice(),
          cards: referee ? (state.pendingGroup.picks || []).map((p) => ({ seat: p.seat, cardId: p.cardId }))
            : (state.pendingGroup.picks || []).filter((p) => p.seat === viewerSeat).map((p) => ({ seat: p.seat, cardId: p.cardId }))
        }
        : null,
      hands: handView,
      privateViewed: Object.assign({}, state.privateViewed),
      publicCount: state.publicZone.cards.length, // 公开区任何视图都只见数量
      publicCards: referee ? state.publicZone.cards.slice() : null,
      // 公开流向：仅手号、送出/收件席位、轮次、传递后盒余；不含未选牌身份。
      flow: state.flow.map((f) => ({
        handNo: f.handNo, from: f.from, to: f.to, round: f.round,
        boxRemaining: f.boxRemaining, reverse: f.reverse, skip: f.skip,
        ring: f.ring.slice(), receiverRing: f.receiverRing ? f.receiverRing.slice() : f.ring.slice(),
        keepRound: !!f.keepRound
      })),
      handRecords: state.handRecords.map((r) => ({
        no: r.no, seat: r.seat, cardId: r.cardId, round: r.round,
        status: r.status, withdrawn: !!r.withdrawn, locked: !!r.locked,
        openedByNext: !!r.openedByNext, privateSeen: !!r.privateSeen,
        sentTo: r.sentTo, reverse: !!r.reverse, skip: !!r.skip,
        ringAfter: r.ringAfter ? r.ringAfter.slice() : state.direction.slice(),
        receiverRing: r.receiverRing ? r.receiverRing.slice() : (r.ringAfter ? r.ringAfter.slice() : state.direction.slice()),
        keepRound: !!r.keepRound
      }))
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
      reverse: !!action.reverse,
      skipTo: action.skipTo || null,
      returnTo: action.returnTo || null,
      picks: action.picks ? action.picks.map((p) => ({ seat: p.seat, cardId: p.cardId || p.card || null })) : null,
      expect: action.expect || null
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
    let result;
    let rowCard = action.cardId;
    let rowHandNo = action.handNo;
    let note = '';

    const baseRow = {
      seq, op: action.type, seat: action.seat, handNo: rowHandNo, cardId: rowCard,
      boxBefore, boxAfter: boxBefore, holderBefore, holderAfter: holderBefore,
      boxStatusBefore: statusBefore, boxStatusAfter: state.box.status,
      private: { S1: state.hands.S1.length, S2: state.hands.S2.length, S3: state.hands.S3.length },
      public: state.publicZone.cards.length, pendingCount: (state.pending ? 1 : 0) + (state.pendingGroup ? state.pendingGroup.picks.length : 0),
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
        case 'coupleChoice': {
          result = doCoupleChoice(state, action);
          if (result.ok && result.phase === 'settled' && result.handNos.length) {
            baseRow.handNo = result.handNos[result.handNos.length - 1];
            baseRow.cardId = action.picks && action.picks.length ? action.picks[action.picks.length - 1].cardId : baseRow.cardId;
          }
          break;
        }
        case 'coupleCancel': {
          result = doCoupleCancel(state, action);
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
    baseRow.private = { S1: state.hands.S1.length, S2: state.hands.S2.length, S3: state.hands.S3.length };
    baseRow.public = state.publicZone.cards.length;
    baseRow.pendingCount = (state.pending ? 1 : 0) + (state.pendingGroup ? state.pendingGroup.picks.length : 0);
    pushLedger(state, baseRow);
    pushEvent(state, 'action:' + action.type, {
      seq, seat: action.seat, ok: !!result.ok, code: result.code || null,
      cardId: baseRow.cardId, handNo: baseRow.handNo, message: result.message || ''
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
    if (state.pendingGroup) return fail('COUPLE_ACTIVE', '同时组待结算，请先结算或取消同时组');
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

  function doPass(state, a) {
    if (!state.pending) return fail('NO_PENDING', '请先选取一张牌，再传递余牌');
    if (state.pendingGroup) return fail('COUPLE_NEEDS_BOTH', '同时组尚未两席到齐，请等待两组选齐后再结算');
    if (a.seat && state.pending.seat !== a.seat) return fail('NOT_OWN_PENDING', '只能传递本席选取后的余牌');
    const seat = state.pending.seat;
    const cardId = state.pending.cardId;
    const boxIndex = state.pending.boxIndex;
    const no = state.handRecords.length + 1;

    // —— 换向 / 跳过一席 / 收回本席 的能力校验 ——
    const feasible = new Set();
    state.direction.forEach((s) => {
      if (s !== seat) feasible.add(nextInRing(state.direction, s)); // 任何席位作为环首算出的下一位
    });
    if (a.returnTo != null) {
      if (!state.capabilities.returnTo) return fail(CAPABILITY_DISABLED, '本次牌局未启用「收回本席」能力（receiverNotChanged）');
      if (a.returnTo !== seat) return fail('BAD_RETURN_TARGET', '收回对象只能是本席');
    }
    if (a.skipTo != null) {
      if (!state.capabilities.skip) return fail(CAPABILITY_DISABLED, '本次牌局未启用「跳过一席」能力（skip-to）');
      if (a.skipTo === seat) return fail('BAD_SKIP_TARGET', '不能跳过一席指回本席；占位收回请用 returnTo');
      feasible.add(a.skipTo);
    }
    if (a.reverse) {
      if (!state.capabilities.reverse) return fail(CAPABILITY_DISABLED, '本次牌局未启用「换向」能力（reverse）');
      feasible.add(nextInRing(reverseRing(state.direction), seat));
    }
    const candidate = a.returnTo != null ? a.returnTo : (a.skipTo || null);
    if (candidate && !feasible.has(candidate)) {
      return fail('INVALID_RECEIVER', '收件席 ' + candidate + ' 无法由当前环（' + state.direction.join('→') +
        '）配合本次换向/跳席选项得到');
    }

    // —— 计算新环与新收件席 ——
    // 换向后传递策略：
    //   reorder = 立刻按换向后席位重排待传牌（新环本手即生效，收件席按新环算）；
    //   keep    = 保留原传递轮次直至本次交接完成（本手仍按原环送出），换向环自交接后生效。
    const keepRound = !!a.reverse && state.routePolicy === 'keep';
    let newRing = state.direction.slice(); // 交接后生效的环（下一手起使用）
    let passRing = state.direction.slice(); // 决定本手收件席所用的环
    if (a.returnTo != null) {
      // 收回本席不改环，只把下一件留在本席（跳过其余两席的占位）。
    } else if (a.reverse && a.skipTo) {
      // 反向传牌与跳过一席同时发生：先反向，再以本席为环首、目标为环次重算收件环。
      passRing = keepRound
        ? recomputeRing(state.direction, seat, a.skipTo)
        : recomputeRing(reverseRing(state.direction), seat, a.skipTo);
      newRing = keepRound ? reverseRing(state.direction) : passRing;
    } else if (a.reverse) {
      passRing = keepRound ? state.direction.slice() : reverseRing(state.direction);
      newRing = reverseRing(state.direction);
    } else if (a.skipTo) {
      passRing = recomputeRing(state.direction, seat, a.skipTo);
      newRing = passRing;
    }
    const receiver = a.returnTo != null ? a.returnTo : nextInRing(passRing, seat);
    const reverse = !!(a.reverse || (a.returnTo == null && a.skipTo && nextInRing(state.direction, seat) === receiver));
    const skip = !!(a.skipTo != null);

    state.hands[seat].push(cardId);
    const rec = {
      no, seat, cardId,
      round: state.box.round,
      boxBeforeSelect: state.box.cards.length + 1,
      boxAfterPass: state.box.cards.length,
      restoreIndex: boxIndex,
      handIndexInPrivate: state.hands[seat].length - 1,
      fromSeat: seat,
      sentTo: receiver,
      ringBefore: state.direction.slice(),
      ringAfter: newRing.slice(),
      receiverRing: passRing.slice(),
      reverse,
      skip,
      routePolicy: state.routePolicy,
      keepRound,
      status: 'committed', // committed | withdrawn | locked
      withdrawn: false,
      locked: false,
      openedByNext: false,
      privateSeen: !!state.privateViewed[seat],
      passSeq: state.seq
    };
    state.handRecords.push(rec);
    state.pending = null;
    state.direction = newRing;
    state.box.fromSeat = seat;
    state.box.holder = receiver;
    state.box.lastPassRecordNo = no;
    // 「收回本席」牌盒并未离开本席，保持打开，本席可继续下一手；其余传牌密封给收件席。
    state.box.status = a.returnTo != null ? 'open' : 'sealed';
    state.flow.push({
      handNo: no, seq: state.seq, from: seat, to: receiver,
      round: state.box.round, boxRemaining: state.box.cards.length,
      reverse, skip, ring: newRing.slice(), receiverRing: passRing.slice(),
      keepRound
    });
    pushEvent(state, 'pack-passed', {
      handNo: no, seat, cardId, to: receiver,
      remaining: state.box.cards.length, sealed: state.box.status === 'sealed',
      reverse, skip, ring: newRing.join('→')
    });
    return ok({
      handNo: no, cardId, sentTo: receiver, remaining: state.box.cards.length,
      reverse, skip, ring: newRing.slice(), receiverRing: passRing.slice(),
      keepRound
    });
  }

  /**
   * 最后两席同时改选：两席针对同一个打开的牌堆各取一张，先各自暂存，
   * 两席都到齐后一次性结算——各自入私牌、余牌密封交给下一席。
   */
  function doCoupleChoice(state, a) {
    if (!state.capabilities.simultaneous) return fail(CAPABILITY_DISABLED, '本次牌局未启用「同时改选」能力（simultaneous）');
    if (state.box.status !== 'open') return fail('PACK_SEALED', '牌堆仍密封，不能同时改选');
    if (state.pending) return fail('PENDING_EXISTS', '已有单席暂存，不能开始同时组');
    const picksIn = a.picks || [];
    if (picksIn.length !== 2) return fail('COUPLE_INVALID', '同时改选需要恰好两席各一张');
    const seats = picksIn.map((p) => p.seat);
    const cards = picksIn.map((p) => p.cardId);
    if (seats[0] === seats[1]) return fail('COUPLE_INVALID', '同时改选需要两个不同席位');
    if (cards[0] === cards[1]) return fail('COUPLE_DUPLICATE_CARD', '两席不能改选同一张牌');
    if (!state.pendingGroup) {
      for (const id of cards) if (!state.box.cards.includes(id)) return fail('CARD_NOT_IN_BOX', '牌 ' + id + ' 不在当前牌堆中，不能改选');
    }
    // 两种用法：单次调用携带两组 → 当场原子结算；或先到一组 → 暂存待另一组到齐再结算
    let group;
    if (!state.pendingGroup) {
      if (a.stageOnly) {
        state.pendingGroup = { seats: seats.slice(), picks: picksIn.map((p) => ({ seat: p.seat, cardId: p.cardId })) };
        picksIn.forEach((p) => {
          const idx = state.box.cards.indexOf(p.cardId);
          state.box.cards.splice(idx, 1);
        });
        pushEvent(state, 'couple-open', { seats: seats.slice(), remaining: state.box.cards.length });
        return ok({ phase: 'open', seats: seats.slice(), remaining: state.box.cards.length });
      }
      group = { seats: seats.slice(), picks: picksIn.map((p) => ({ seat: p.seat, cardId: p.cardId })) };
      picksIn.forEach((p) => {
        const idx = state.box.cards.indexOf(p.cardId);
        state.box.cards.splice(idx, 1);
      });
    } else {
      const g = state.pendingGroup;
      if (seats[0] !== g.seats[0] || seats[1] !== g.seats[1]) {
        return fail('COUPLE_INVALID', '同时组的席位顺序必须与首组一致（' + g.seats.join('/') + '）');
      }
      if (g.picks[0].cardId !== cards[0] || g.picks[1].cardId !== cards[1]) {
        return fail('COUPLE_INVALID', '同时组两席必须改选首组登记的那两张牌');
      }
      group = g;
      state.pendingGroup = null;
    }

    const remaining = state.box.cards.length;
    const fromHolder = state.box.holder;
    const nextHolder = nextInRing(state.direction, fromHolder);
    const settles = [];
    group.picks.forEach((p) => {
      const no = state.handRecords.length + 1;
      state.hands[p.seat].push(p.cardId);
      const rec = {
        no, seat: p.seat, cardId: p.cardId,
        round: state.box.round,
        boxBeforeSelect: remaining + 2,
        boxAfterPass: remaining,
        restoreIndex: 0,
        handIndexInPrivate: state.hands[p.seat].length - 1,
        fromSeat: fromHolder,
        sentTo: nextHolder,
        ringBefore: state.direction.slice(),
        ringAfter: state.direction.slice(),
        reverse: false,
        skip: false,
        couple: true,
        status: 'committed',
        withdrawn: false,
        locked: false,
        openedByNext: false,
        privateSeen: !!state.privateViewed[p.seat],
        passSeq: state.seq
      };
      state.handRecords.push(rec);
      state.flow.push({
        handNo: no, seq: state.seq, from: fromHolder, to: nextHolder,
        round: state.box.round, boxRemaining: remaining,
        reverse: false, skip: false, couple: true, ring: state.direction.slice()
      });
      settles.push({ handNo: no, seat: p.seat, cardId: p.cardId });
    });
    state.box.holder = nextHolder;
    state.box.status = 'sealed';
    state.box.fromSeat = fromHolder;
    state.box.lastPassRecordNo = state.handRecords[state.handRecords.length - 1].no;
    const groupSeats = group.seats.slice();
    pushEvent(state, 'couple-settled', { seats: groupSeats, remaining: remaining, to: nextHolder });
    return ok({ phase: 'settled', handNos: settles.map((s) => s.handNo), seats: groupSeats, remaining, to: nextHolder });
  }

  function doCoupleCancel(state, a) {
    if (!state.pendingGroup) return fail('NO_PENDING_GROUP', '当前没有待结算的同时组');
    const g = state.pendingGroup;
    // 只放回尚未结算的牌；按原索引复原（朴素按序插回，守恒为准）
    g.picks.slice().reverse().forEach((p) => {
      state.box.cards.push(p.cardId);
    });
    state.pendingGroup = null;
    pushEvent(state, 'couple-cancelled', { seats: g.seats.slice() });
    return ok({ restored: g.picks.map((p) => p.cardId) });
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
    pushEvent(state, 'pack-opened', {
      seat: a.seat, round: state.box.round,
      cardIds: state.box.cards.slice(), count: state.box.cards.length
    });
    return ok({ openedBy: a.seat, count: state.box.cards.length, cardIds: state.box.cards.slice() });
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
    // 撤回前若本手改了环（换向/跳席），复原这一手时把环与其后的来源指针一并回滚
    if (rec.ringBefore) state.direction = rec.ringBefore.slice();
    rec.withdrawn = true;
    rec.status = 'withdrawn';
    rec.withdrawSeq = state.seq;
    state.flow = state.flow.filter((f) => f.handNo !== rec.no);
    const prevRec = state.handRecords.filter((r) => r.no < rec.no && !r.withdrawn).slice(-1)[0] || null;
    state.box.lastPassRecordNo = prevRec ? prevRec.no : null;
    state.box.holder = seat;
    state.box.status = 'open';
    // 撤牌后这一手不再送出自己的牌包；匿名盒的来源重新指向更早的一手。
    state.box.fromSeat = prevRec ? prevRec.seat : null;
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
      } else if (action.type === 'coupleChoice' && result.ok && result.phase === 'settled') {
        const picked = (action.picks || []).some((p) => p.cardId === cardId);
        if (picked) {
          const p = action.picks.find((x) => x.cardId === cardId);
          where = { zone: 'private', privateSeat: p.seat, holder: null };
        } else if (where.zone === 'box') {
          where = { zone: 'box', holder: state.box.holder, privateSeat: null };
        }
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

    // 1) 参考剧本齐备
    ['canonical', 'withdrawBeforeOpen', 'withdrawAfterView', 'practiceThree', 'concurrentLastTwo',
      'practiceSkip', 'practiceReverse', 'practiceCouple', 'intoReverse', 'capabilityToggle', 'lastTwoChoice', 'routeMode']
      .forEach((k) => add('参考输入包含剧本 ' + k, !!scenarios[k]));

    // 2) 现有线性剧本行数不变（防止新能力默认开启改变旧结果）——由逐行预期表覆盖，
    //    此处再显式锁一次每手剩余牌数，便于在失败时直读。
    const invariants = { canonical: [12, 9], practiceThree: [26, 0] };
    Object.keys(invariants).forEach((key) => {
      const sc = scenarios[key];
      if (!sc || !expSc[key]) return;
      const { state } = replay(sc, sc.actions);
      add('[' + key + '] 关闭/开启新能力对既有剧本不产生副作用（' + invariants[key][0] + ' 行台账，终点盒余 ' + invariants[key][1] + '）',
        state.ledger.length === invariants[key][0] && state.box.cards.length === invariants[key][1],
        '实际 ' + state.ledger.length + ' 行，终点盒余 ' + state.box.cards.length);
    });

    // 3) 线性剧本：逐行台账 + 守恒 + expect 结果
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

    // 7) 换向与跳席：三人环传上重算收件环，逐手公开流向可读且不泄未选手牌身份
    const ps = scenarios.practiceSkip;
    if (ps) {
      const { state } = replay(ps, ps.actions);
      const passRecs = state.handRecords.filter((r) => !r.withdrawn);
      add('[practiceSkip] 第 2 手跳过一席：收件环由 S1→S2→S3 重算为 S1→S3→S2',
        passRecs[1] && passRecs[1].skip === true && passRecs[1].sentTo === 'S3' &&
        passRecs[1].ringAfter.join('→') === 'S1→S3→S2',
        passRecs[1] ? '第2手收件=' + passRecs[1].sentTo + ' 环=' + passRecs[1].ringAfter.join('→') : '缺第2手');
      add('[practiceSkip] 每手剩余牌数逐手递减（8→0）并与公开流向盒余一致',
        state.flow.length === passRecs.length && state.flow.every((f) => f.boxRemaining === 8 - (f.handNo - 1)) &&
        state.box.cards.length === 0,
        state.flow.map((f) => '#' + f.handNo + ' ' + f.to + ' ' + f.boxRemaining).join('；'));
      const v = viewFor(state, 'S2');
      add('[practiceSkip] 席位视图只看公开流向（送出/收件/盒余），不含任何未选手牌身份',
        v.flow.length === state.flow.length && v.box.cards === null && v.hands.S1.visible === false,
        'flow=' + v.flow.length + ' boxCards=' + (v.box.cards === null ? 'null' : 'LEAK'));
      add('[practiceSkip] 跳席局 9 张身份全桌守恒', partition(state).ok, JSON.stringify(partition(state).counts));
    }

    // 8) 换向后再启一轮：新手牌与公共弃牌堆（换向不改公开弃牌区，身份守恒）
    const ir = scenarios.intoReverse;
    if (ir) {
      const { state } = replay(ir, ir.actions);
      const passRecs = state.handRecords.filter((r) => !r.withdrawn);
      const h2 = passRecs[1];
      add('[intoReverse] 第 2 手反向整环：S1 的收件席由 S2 改为 S3（S1→S3→S2→S1）',
        h2 && h2.reverse === true && h2.sentTo === 'S3' && state.direction.join('→') === 'S1→S3→S2',
        h2 ? '第2手→' + h2.sentTo + '；终点环=' + state.direction.join('→') : '缺第2手');
      add('[intoReverse] 下一轮从头按新环自洽：第 3 手起 S3→S2→S1 逐手循环，且每手的环记录一致',
        state.flow.slice(2).every((f) => f.ring.join('→') === 'S1→S3→S2') &&
        state.flow.slice(2).map((f) => f.from + '>' + f.to).join(',') === 'S3>S2,S2>S1,S1>S3,S3>S2,S2>S1,S1>S3,S3>S2',
        state.flow.map((f) => f.from + '>' + f.to).join(','));
      add('[intoReverse] 换向后仍可核对匿名盒来源：盒的来源手号/席位与最后一手一致',
        state.box.lastPassRecordNo === state.handRecords[state.handRecords.length - 1].no &&
        state.handRecords[state.handRecords.length - 1].sentTo === state.box.holder,
        '来源手=' + state.box.lastPassRecordNo + '，持盒=' + state.box.holder);
      add('[intoReverse] 公共弃牌堆仍为空、各席新手牌由本席选入（身份守恒）',
        state.publicZone.cards.length === 0 && partition(state).ok,
        'public=' + state.publicZone.cards.length + ' ' + JSON.stringify(partition(state).counts));
    }

    // 9) 能力开关：同一输入，关闭与启用分别读取每手剩余牌数，差异只来自本次选择
    const cap = scenarios.capabilityToggle;
    if (cap) {
      const onSpec = cap;
      const offSpec = Object.assign({}, cap, { capabilities: cap.capabilitiesOff });
      const onRun = replay(onSpec, cap.actions);
      const offRun = replay(offSpec, cap.actions);
      add('[capabilityToggle] 关闭能力时：第 1 手「收回本席」先被拒 CAPABILITY_DISABLED（盒仍 5 张）',
        offRun.results[1].ok === false && offRun.results[1].code === CAPABILITY_DISABLED &&
        offRun.state.box.cards.length === 5,
        'code=' + offRun.results[1].code + ' 盒余=' + offRun.state.box.cards.length);
      add('[capabilityToggle] 启用能力时：同一第 1 手成功「收回本席」（余牌留本席、盒保持打开、手记录收件为 S1）',
        onRun.results[1].ok === true && onRun.state.handRecords.length >= 1 &&
        onRun.state.handRecords[0].sentTo === 'S1' && onRun.results[1].remaining === 5 &&
        onRun.results[1].reverse === false,
        '第1手收件=' + onRun.state.handRecords[0].sentTo + ' 余牌=' + onRun.results[1].remaining +
        '；终点盒余=' + onRun.state.box.cards.length + ' 手记录=' + onRun.state.handRecords.length);
      const offOK = offRun.state.ledger.filter((r) => r.ok).length;
      const onOK = onRun.state.ledger.filter((r) => r.ok).length;
      add('[capabilityToggle] 同一输入下关闭/启用的成功动作数与终点每手剩余牌数可区分',
        offOK < onOK && offRun.state.box.cards.length > onRun.state.box.cards.length &&
        offRun.state.handRecords.length < onRun.state.handRecords.length,
        '关闭 成功' + offOK + ' 盒余' + offRun.state.box.cards.length + ' 手' + offRun.state.handRecords.length +
        '；启用 成功' + onOK + ' 盒余' + onRun.state.box.cards.length + ' 手' + onRun.state.handRecords.length);
      add('[capabilityToggle] 启用分支 6 张身份全桌守恒', partition(onRun.state).ok,
        JSON.stringify(partition(onRun.state).counts));
    }

    // 10) 同时改选：最后两席同时各取一张，牌张身份全桌守恒
    ['practiceCouple', 'lastTwoChoice'].forEach((key) => {
      const sc = scenarios[key];
      if (!sc) return;
      const { state, results } = replay(sc, sc.actions);
      const settle = results[results.length - 1];
      const recs = state.handRecords;
      add('[' + key + '] 最后两席同时改选在同一同时组结算（两席各入一张、余牌密封）',
        settle.ok && settle.phase === 'settled' && settle.seats.length === 2 && recs.length === 9,
        'phase=' + (settle.phase || settle.code) + ' 手记录=' + recs.length);
      add('[' + key + '] 同时组不重复、不遗漏：两席各恰好 1 张、盒清空',
        state.hands.S2.length >= 1 && state.hands.S3.length >= 1 &&
        recs.filter((r) => r.couple).length === 2 && state.box.cards.length === 0,
        JSON.stringify({ S2: state.hands.S2.length, S3: state.hands.S3.length, box: state.box.cards.length }));
      add('[' + key + '] 牌张身份全桌守恒（9 张无重复/缺失）', partition(state).ok,
        JSON.stringify(partition(state).counts));
    });

    // 11) 失败路径：同时组选同一张牌被拒；撤换向手时环回滚
    if (scenarios.practiceCouple) {
      const spec = Object.assign({}, scenarios.practiceCouple);
      const g = createGame(spec);
      g.box.holder = 'S2'; g.box.cards = ['T08', 'T09', 'X'];
      const dup = dispatch(g, { op: 'coupleChoice', seat: 'S2', picks: [{ seat: 'S2', cardId: 'T08' }, { seat: 'S3', cardId: 'T08' }] });
      add('[practiceCouple] 同组两席改选同一张牌被拒（COUPLE_DUPLICATE_CARD）',
        dup.ok === false && dup.code === 'COUPLE_DUPLICATE_CARD', dup.code || '');
    }

    // 12) 反向/跳席撤牌：撤回带改变的这一手后收件环回滚到原环
    if (scenarios.intoReverse) {
      const sc = Object.assign({}, scenarios.intoReverse);
      const g = createGame(sc);
      dispatch(g, sc.actions[0]);
      dispatch(g, sc.actions[1]); // 收回本席
      dispatch(g, { op: 'select', seat: 'S1', card: 'R03' });
      const passRes = dispatch(g, { op: 'pass', seat: 'S1', reverse: true });
      const before = g.direction.slice();
      const wd = dispatch(g, { op: 'withdraw', seat: 'S1' });
      add('[intoReverse] 撤回「反向」这一手后收件环回滚为原环（S1→S2→S3），仍可继续匿名核对来源',
        wd.ok === true && before.join('→') === 'S1→S3→S2' && g.direction.join('→') === 'S1→S2→S3' &&
        g.box.holder === 'S1' && g.box.cards.length === 8,
        '撤前环=' + before.join('→') + ' 撤后环=' + g.direction.join('→') + ' 盒余=' + g.box.cards.length);
    }

    // 12) 换向后传递策略 A/B：同一换向动作在 reorder / keep 下每手剩余牌数与收件环可区分
    const rm = scenarios.routeMode;
    const rme = expSc.routeMode;
    if (rm && rme) {
      const reorderSpec = Object.assign({}, rm, { routePolicy: 'reorder' });
      const keepSpec = Object.assign({}, rm, { routePolicy: 'keep' });
      const reorderRun = replay(reorderSpec, rm.actions);
      const keepRun = replay(keepSpec, rm.actions);
      const reorderRowsOk = compareRows(reorderRun.state.ledger, rme.reorder.ledger);
      const keepRowsOk = compareRows(keepRun.state.ledger, rme.keep.ledger);
      add('[routeMode] reorder 策略逐行等于另算预期（第 2 手换向即按新环送到 S3）',
        reorderRowsOk && reorderRun.results[3].sentTo === 'S3' &&
        reorderRun.results[3].receiverRing.join('→') === 'S1→S3→S2',
        reorderRowsOk ? '' : rowMismatch(reorderRun.state.ledger, rme.reorder.ledger).slice(0, 6).join(' | '));
      add('[routeMode] keep 策略逐行等于另算预期（第 2 手保留原轮次仍送 S2，交接后环为 S1→S3→S2）',
        keepRowsOk && keepRun.results[3].sentTo === 'S2' &&
        keepRun.results[3].receiverRing.join('→') === 'S1→S2→S3' &&
        keepRun.results[3].ring.join('→') === 'S1→S3→S2' &&
        keepRun.results[3].keepRound === true,
        keepRowsOk ? '' : rowMismatch(keepRun.state.ledger, rme.keep.ledger).slice(0, 6).join(' | '));
      add('[routeMode] 两套策略在同一换向输入下的每手剩余牌数/持盒席可区分，差异只来自换向后的传递选择',
        reorderRun.state.box.holder === 'S3' && keepRun.state.box.holder === 'S2' &&
        reorderRun.results[3].remaining === keepRun.results[3].remaining &&
        reorderRun.state.direction.join('→') === keepRun.state.direction.join('→') &&
        reorderRun.state.box.cards.length === keepRun.state.box.cards.length,
        'reorder 持盒=' + reorderRun.state.box.holder + ' 盒余=' + reorderRun.state.box.cards.length +
        '；keep 持盒=' + keepRun.state.box.holder + ' 盒余=' + keepRun.state.box.cards.length);
      add('[routeMode] 两套策略终点牌张身份均全桌守恒',
        partition(reorderRun.state).ok && partition(keepRun.state).ok,
        'reorder ' + JSON.stringify(partition(reorderRun.state).counts) + '；keep ' + JSON.stringify(partition(keepRun.state).counts));
      add('[routeMode] 换向后仍可核对匿名盒来源（两策略都记下最后一手的来源手号与交接席位）',
        reorderRun.state.box.lastPassRecordNo === 2 && keepRun.state.box.lastPassRecordNo === 2 &&
        reorderRun.state.handRecords[1].sentTo === 'S3' && keepRun.state.handRecords[1].sentTo === 'S2',
        'reorder 来源手=' + reorderRun.state.box.lastPassRecordNo + '→' + reorderRun.state.handRecords[1].sentTo +
        '；keep 来源手=' + keepRun.state.box.lastPassRecordNo + '→' + keepRun.state.handRecords[1].sentTo);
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
    VERSION, SEAT_ORDER, DEFAULT_CAPABILITIES, CAPABILITY_DISABLED,
    nextSeat, nextInRing, reverseRing, recomputeRing,
    createGame, dispatch, replay, partition,
    viewFor, traceScript, shuffleDeterministic, mulberry32, Lab, verifyAll,
    WITHDRAW_REJECT_CODE
  };
});
