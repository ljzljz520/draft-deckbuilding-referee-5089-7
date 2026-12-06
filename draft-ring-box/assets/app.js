/*!
 * 三人环传 · 轮抽小牌盒 —— 图形应用控制器（无依赖，经典脚本，file:// 可运行）
 */
(function () {
  'use strict';
  const DB = window.DraftBox;
  const BUILTIN_INPUT = window.DRAFT_REFERENCE_INPUT;
  const BUILTIN_EXPECTED = window.DRAFT_REFERENCE_EXPECTED;

  const App = {
    input: BUILTIN_INPUT,
    expected: BUILTIN_EXPECTED,
    builtin: true,
    view: 'REFEREE',
    tab: 'table'
  };

  /* ---------------- 工具 ---------------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const seatName = (id) => {
    const s = (App.input.seats || []).find((x) => x.id === id);
    return s ? s.name : id;
  };
  const SEAT_SHORT = { S1: '席1', S2: '席2', S3: '席3' };
  const seatShort = (id) => SEAT_SHORT[id] || id || '—';
  const ringShort = (order) => (order || []).map(seatShort).join('→');
  let toastTimer = null;
  function toast(msg, kind) {
    const t = $('#toast');
    t.textContent = msg;
    t.className = 'toast show' + (kind ? ' ' + kind : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.className = 'toast'; }, 2600);
  }
  function specFor(key) {
    const sc = App.input.scenarios[key];
    if (!sc) return null;
    return Object.assign({}, App.input, sc, { seats: App.input.seats });
  }
  function cardName(state, id) {
    const c = state.cardIndex && state.cardIndex.get ? state.cardIndex.get(id) : null;
    return c ? c.name : id;
  }
  function cardHTML(state, id, opts) {
    opts = opts || {};
    const c = (state.cardIndex && state.cardIndex.get ? state.cardIndex.get(id) : null) || { id, name: id, kind: '' };
    const cls = ['card', opts.size || '', opts.clickable ? 'clickable' : '', opts.selected ? 'selected' : ''].join(' ');
    const cost = c.cost != null ? `<span class="card-cost">${esc(c.cost)}</span>` : '';
    const kind = c.kind ? `<span class="card-kind">${esc(c.kind)}</span>` : '';
    const click = opts.clickable ? ` data-card="${esc(id)}"` : '';
    return `<button type="button" class="${cls}"${click} title="${esc(c.name)}（${esc(c.id)}）">
      <span class="card-id">${esc(c.id)}</span>${cost}<span class="card-name">${esc(c.name)}</span>${kind}</button>`;
  }
  const backHTML = (size, label) => `<div class="card-back ${size || ''}"><span>${esc(label || '盒')}</span></div>`;

  function eventText(ev) {
    switch (ev.type) {
      case 'card-selected': return `${ev.seat} 选取 ${ev.cardId}，盒内余 ${ev.remaining} 张（暂存待传递）`;
      case 'select-cancelled': return `取消 ${ev.seat} 的暂存选取 ${ev.cardId}，牌已放回`;
      case 'pack-passed': return `第 ${ev.handNo} 手：${ev.seat} 取走 ${ev.cardId}，余 ${ev.remaining} 张密封传至 ${ev.to}${ev.skip ? '（跳过 ' + ev.skip + ' 席）' : ''}`;
      case 'discard-pass': return `第 ${ev.handNo} 手：${ev.seat} 弃传 ${ev.cardId} 入公共弃牌堆（公开计数 ${ev.publicCount}），余 ${ev.remaining} 张密封传至 ${ev.to}${ev.skip ? '（跳过 ' + ev.skip + ' 席）' : ''}`;
      case 'direction-reversed': return `轮次换向（${ev.mode === 'deferred' ? 'deferred 边界立即生效' : 'immediate 即时重排'}）：环序转为 ${ringShort(ev.direction)}${ev.rerouted && ev.rerouted.length ? '；在途包改派：' + ev.rerouted.map((r) => '第' + r.handNo + '手 ' + r.oldTo + '→' + r.newTo).join('，') : '；当前无在途密封包'}`;
      case 'direction-reverse-staged': return `轮次换向登记（deferred）：保留原环 ${ringShort(ev.effective)}，待 ${ev.holder} 开包交接后提交 ${ringShort(ev.staged)}`;
      case 'direction-reversed-committed': return `开包交接完成，deferred 新环序自此生效：${ringShort(ev.direction)}（${ev.seat} 开包）`;
      case 'pack-rerouted': return `在途匿名牌包改派：第 ${ev.handNo} 手 ${ev.cardId} 由 ${ev.oldTo} 重算至 ${ev.to}（新环 ${ringShort(ev.direction)}）`;
      case 'round-begun': return `开启新一轮：第 ${ev.round} 轮（牌张不移动，仅轮次标记 +1）`;
      case 'pack-opened': return `${ev.seat} 开包，查看余牌 ${ev.count} 张${ev.ringCommitted ? '；换向环序已提交为 ' + ringShort(ev.ringCommitted) : ''}`;
      case 'private-viewed': return `${ev.seat} 查看私牌清单（${ev.count} 张）`;
      case 'withdraw-ok': return `撤牌成功：第 ${ev.handNo} 手 ${ev.cardId} 原样复原，盒内 ${ev.boxCount} 张，牌盒回到 ${ev.seat}`;
      case 'hand-locked': return `第 ${ev.handNo} 手锁定（${ev.seat} · ${ev.cardId}），不可再撤`;
      case 'redeal': return `桌规重新发包：新第 ${ev.round} 包，${ev.count} 张余牌确定性重排（种子 ${ev.seed}）`;
      default:
        if (ev.type.startsWith('action:')) {
          return `${ev.type.replace('action:', '')} ${ev.seat || ''} ${ev.cardId || ''} ${ev.ok ? '完成' : '被拒：' + ev.code}`;
        }
        return ev.type;
    }
  }
  function logHTML(state, limit) {
    const evs = state.events.filter((e) => !e.type.startsWith('action:') || e.ok === false);
    const shown = limit ? evs.slice(-limit) : evs;
    return shown.map((e) => {
      const bad = e.type.startsWith('action:') && e.ok === false;
      const cls = bad ? 'bad' : (e.type === 'withdraw-ok' || e.type === 'hand-locked' || e.type === 'redeal' ? 'warn' : 'ok');
      const tag = e.type.replace(/^action:/, '').replace(/-/g, '·');
      return `<div class="log-line ${cls}"><span class="log-seq">#${String(e.seq).padStart(2, '0')}</span><span class="log-tag">${esc(tag)}</span><span class="log-msg">${esc(eventText(e))}</span></div>`;
    }).join('');
  }
  function scrollLog(box) { if (box) box.scrollTop = box.scrollHeight; }

  function conservationHTML(state) {
    const p = DB.partition(state);
    const c = p.counts;
    const chips = [
      ['牌张总数', p.total, ''],
      ['私牌合计', c.private.S1 + c.private.S2 + c.private.S3, ''],
      ['在盒', c.box, ''],
      ['暂存', c.pending, ''],
      ['公开区', c.public, '']
    ];
    return `
      <div class="conservation">
        ${chips.map(([l, n]) => `<div class="cons-chip ${p.ok ? 'ok' : 'bad'}"><span class="num">${n}</span><span class="lbl">${l}</span></div>`).join('')}
      </div>
      <div class="cons-formula">身份恒等式：${p.total} = 私牌(${c.private.S1}+${c.private.S2}+${c.private.S3}) + 在盒 ${c.box} + 暂存 ${c.pending} + 公开 ${c.public}</div>
      <div style="margin-top:8px">${p.ok
        ? '<span class="pill ok">✓ 牌张身份全桌守恒：每张牌恰好有一个位置</span>'
        : `<span class="pill bad">✗ 守恒破坏：重复 ${p.duplicates.length} / 缺失 ${p.missing.join(',')}</span>`}</div>
      ${p.ok ? '' : `<pre class="actual-out" style="max-height:120px">${esc(JSON.stringify({ duplicates: p.duplicates, missing: p.missing, extra: p.extra }, null, 2))}</pre>`}`;
  }

  function ringCellHTML(r) {
    const order = r.directionAfter || r.direction || ['S1', 'S2', 'S3'];
    let txt = ringShort(order);
    if (r.op === 'pass' || r.op === 'discardPass') {
      txt += ' → ' + seatShort(r.holderAfter);
      if (r.skip) txt += ' <b class="ring-skip">跳' + r.skip + '</b>';
    }
    if (r.mode) txt += ` <span class="ring-mode-tag">${r.mode === 'immediate' ? '即时' : '延后'}</span>`;
    return `<span class="ring-cell">${txt}</span>`;
  }

  function ledgerTableHTML(rows, expectedRows, opts) {
    opts = opts || {};
    const expMap = new Map((expectedRows || []).map((r) => [r.seq, r]));
    const ringHead = opts.ringColumn ? '<th>环序 / 收件</th>' : '';
    const head = `<tr>
      <th class="num">步</th><th>动作</th><th>席位</th><th class="num">手</th><th>牌张</th>
      <th class="num">盒前</th><th class="num">盒后</th><th>持盒后</th>${ringHead}
      <th class="num">私S1</th><th class="num">私S2</th><th class="num">私S3</th>
      <th>判定</th>${expectedRows ? '<th>预期匹配</th>' : ''}
    </tr>`;
    const body = rows.map((r) => {
      const e = expMap.get(r.seq);
      let rowCls = '';
      if (r.code === DB.WITHDRAW_REJECT_CODE) rowCls = 'row-reject';
      else if (r.op === 'withdraw' && r.ok) rowCls = 'row-withdraw';
      else if (r.op === 'discardPass' && r.ok) rowCls = 'row-discard';
      else if (r.op === 'reverseDirection' && r.ok) rowCls = 'row-reverse';
      else if (!r.ok) rowCls = 'row-bad';
      const match = expectedRows ? (e ? (e.boxAfter === r.boxAfter && e.private.S1 === r.private.S1 && e.private.S2 === r.private.S2 && e.private.S3 === r.private.S3 && !!e.ok === r.ok)
        ? '<span class="match-yes">✓</span>' : '<span class="match-no">✗</span>' : '<span class="muted">—</span>') : '';
      return `<tr class="${rowCls}">
        <td class="num">${r.seq}</td>
        <td>${esc(r.op)}</td>
        <td>${r.seat ? `<span class="pill ${r.seat.toLowerCase()}">${r.seat}</span>` : '<span class="muted">—</span>'}</td>
        <td class="num">${r.handNo == null ? '—' : r.handNo}</td>
        <td class="mono">${r.cardId ? esc(r.cardId) : '—'}</td>
        <td class="num">${r.boxBefore}</td>
        <td class="num"><strong>${r.boxAfter}</strong></td>
        <td>${esc(r.holderAfter || '—')} · ${r.boxStatusAfter === 'open' ? '开' : '密封'}</td>
        ${opts.ringColumn ? `<td>${ringCellHTML(r)}</td>` : ''}
        <td class="num">${r.private.S1}</td><td class="num">${r.private.S2}</td><td class="num">${r.private.S3}</td>
        <td>${r.ok ? '<span class="pill ok">ok</span>' : `<span class="pill bad" title="${esc(r.code || '')}">${esc(r.code || 'fail')}</span>`}</td>
        ${expectedRows ? `<td>${match}</td>` : ''}
      </tr>`;
    }).join('');
    return `<div class="table-wrap" style="${opts.maxHeight ? 'max-height:' + opts.maxHeight : ''}"><table class="data ledger-ring"><thead>${head}</thead><tbody>${body}</tbody></table></div>`;
  }

  function seatPanelHTML(state, view, sid, extraBtn) {
    const seat = state.seats.find((s) => s.id === sid) || { id: sid, name: sid, title: '', color: '#888' };
    const hv = view.hands[sid];
    const isHolder = state.box.holder === sid;
    const pill = isHolder
      ? (state.box.status === 'open' ? '<span class="pill ok">持盒 · 已开包</span>' : '<span class="pill warn">持盒 · 密封待开</span>')
      : '<span class="pill dim">等待</span>';
    let handContent;
    if (hv.visible && hv.cards.length) {
      handContent = `<div class="private-row">${hv.cards.map((id) => cardHTML(state, id, { size: 'tiny' })).join('')}</div>`;
    } else if (hv.count) {
      const revealHint = view.referee ? ''
        : (view.viewer === sid ? '（点「查看私牌」揭示）' : '（其他席位的私牌身份不可见）');
      handContent = `<div class="back-stack">${Array.from({ length: Math.min(hv.count, 9) }).map(() => backHTML('tiny')).join('')}
        <span class="small muted">私牌 ${hv.count} 张${revealHint}</span></div>`;
    } else {
      handContent = `<div class="small muted" style="padding:10px 2px">私牌清单为空</div>`;
    }
    return `<div class="seat seat-${sid.toLowerCase()} ${isHolder ? 'is-holder' : ''}" style="--seat-color:${seat.color}">
      <div class="seat-head">
        <span class="seat-dot" style="background:${seat.color}"></span>
        <div><div class="seat-name">${esc(seat.name)}</div><div class="seat-title">${esc(seat.title || '')}</div></div>
        <span class="seat-status">${pill}</span>
      </div>
      <div class="seat-zone-label"><span>座位私有清单</span><span class="pill dim">${hv.count} 张</span></div>
      ${handContent}
      ${extraBtn ? `<div class="toolbar" style="margin:0"><button type="button" class="btn btn-sm btn-ghost" data-act="view-private" data-seat="${sid}">查看私牌</button></div>` : ''}
    </div>`;
  }

  function directionStripHTML(state) {
    const order = (state && state.direction) || ['S1', 'S2', 'S3'];
    const nodes = order.map((sid, i) =>
      `<span class="dir-node" style="color:var(--${sid.toLowerCase()})">${seatShort(sid)}</span>` +
      (i < order.length - 1 ? '<span class="dir-arrow">→</span>' : '')).join('');
    const extrasOff = state && state.options && state.options.ringExtras === false;
    const mode = state && state.options ? state.options.reverseMode : 'immediate';
    const modePill = extrasOff
      ? '<span class="pill dim">新能力关 · 固定原环</span>'
      : `<span class="pill ${mode === 'deferred' ? 'warn' : 'info'}">换向策略：${mode === 'deferred' ? 'B 保留原轮次至交接' : 'A 即时重排在途包'}</span>`;
    const staged = state && state.stagedRing ? `<span class="pill warn">待交接提交：${ringShort(state.stagedRing)}</span>` : '';
    return `<div class="dir-strip ring-live">
      ${nodes}<span class="dir-arrow">→</span>
      <span class="dir-node" style="color:var(--gold)">${seatShort(order[0])}（环回）</span>
      ${modePill}${staged}
    </div>`;
  }

  /** 匿名牌堆来源链（裁判视图给身份；席位视图只给路线与计数，不揭露未选手牌身份）。 */
  function provenanceChainHTML(state, viewer) {
    const prov = DB.pileProvenance(state, viewer);
    const rows = prov.chain.map((c) => `<tr class="${c.rerouted ? 'row-reverse' : ''} ${c.outcome === 'discarded' ? 'row-discard' : ''}">
      <td class="num">#${c.handNo}</td>
      <td>${c.seat ? `<span class="pill ${c.seat.toLowerCase()}">${c.seat}</span>` : '—'}</td>
      <td class="mono">${c.cardId ? esc(c.cardId) : '<span class="muted">身份保密</span>'}</td>
      <td>${c.outcome === 'discarded' ? '<span class="pill bad">弃传·公共堆</span>' : '<span class="pill ok">入私牌</span>'}${c.withdrawn ? ' <span class="pill dim">已撤回</span>' : ''}</td>
      <td class="mono">${c.route.from}→${c.route.to}${c.skip ? ` <b class="ring-skip">跳${c.skip}</b>` : ''}</td>
      <td class="mono small">${ringShort(c.direction)}</td>
      <td>${c.rerouted ? `<span class="pill warn">改派 ${c.originalSentTo}→${c.route.to}</span>` : '<span class="muted">—</span>'}</td>
    </tr>`).join('');
    const rev = prov.ring.reversals.map((r) => `<div class="log-line warn"><span class="log-seq">#${r.seq}</span><span class="log-tag">换向·${r.mode === 'deferred' ? '延后' : '即时'}</span><span class="log-msg">${ringShort(r.fromOrder)} → ${ringShort(r.toOrder)}（边界=${r.atBoundary}，持盒 ${r.holderBefore}${r.committedAt ? '，seq' + r.committedAt + ' 提交' : '，待开包提交'}）${r.rerouted.length ? '；改派 ' + r.rerouted.map((x) => '#' + x.handNo + ' ' + x.oldTo + '→' + x.newTo).join('，') : ''}</span></div>`).join('');
    return `<div class="table-wrap" style="max-height:300px"><table class="data"><thead><tr>
        <th class="num">手</th><th>送牌席</th><th>牌张身份</th><th>结局</th><th>流向</th><th>当时环序</th><th>换向审计</th>
      </tr></thead><tbody>${rows || '<tr><td colspan="7" class="muted">尚无手记录</td></tr>'}</tbody></table></div>
      <div class="small muted" style="margin:6px 0 4px">当前匿名牌堆：${prov.pile.count} 张 · 持盒 ${prov.pile.holder} · ${prov.pile.status === 'open' ? '已开包' : '密封'} · 生效环 ${prov.ring.label}${prov.ring.staged ? ' · 待提交 ' + ringShort(prov.ring.staged) : ''}</div>
      ${rev ? `<div class="log-box" style="max-height:150px">${rev}</div>` : ''}`;
  }

  /* ================================================================== */
  /* ① 环传牌桌                                                          */
  /* ================================================================== */
  const Table = {
    key: 'canonical',
    state: null,
    replay: { actions: [], index: 0, timer: null, playing: false },
    withdrawSeat: 'S1',
    feedback: null,
    extrasEnabled: true,
    reverseMode: 'immediate',
    skip: 0,
    scenarioOptions: [
      ['canonical', '主参考局 · K 卡 12 张（旧环序）'],
      ['practiceThree', '练习局 · T 卡 9 张（26 动作）'],
      ['ringReverse', '环传盒 · R 卡 9 张：换向A即时 + 跳席 + 弃传 + 再启轮'],
      ['ringReverseHold', '环传盒 · R 卡 9 张：换向B保留原轮次至交接']
    ],
    init() {
      if (this.state) return;
      this.stopPlay();
      const spec = specFor(this.key);
      this.state = DB.createGame(spec);
      this.replay = { actions: spec.actions.slice(), index: 0, timer: null, playing: false };
      this.feedback = null;
      this.withdrawSeat = 'S1';
      this.syncRingOptions(spec);
    },
    syncRingOptions(spec) {
      this.extrasEnabled = !spec || spec.ringExtras !== false;
      this.reverseMode = (spec && spec.reverseMode) || 'immediate';
      this.skip = 0;
    },
    setScenario(key) {
      if (!App.input.scenarios[key]) return;
      this.key = key;
      this.stopPlay();
      const spec = specFor(key);
      this.state = DB.createGame(spec);
      this.replay = { actions: spec.actions.slice(), index: 0, timer: null, playing: false };
      this.feedback = null;
      this.syncRingOptions(spec);
      persistSave();
      renderTable();
      toast('已载入剧本：' + (App.input.scenarios[key].title || key), 'ok');
    },
    applyExtrasToggle(on) {
      this.extrasEnabled = !!on;
      if (this.state) this.state.options.ringExtras = this.extrasEnabled;
      if (!this.extrasEnabled) this.skip = 0;
      renderTable();
      toast(this.extrasEnabled ? '新能力已启用：换向 / 弃传 / 跳席可用' : '新能力已关闭：换向、弃传、跳席将被规则拒绝（旧环序行为不变）',
        this.extrasEnabled ? 'ok' : 'warn');
    },
    reset() {
      this.stopPlay();
      const spec = specFor(this.key);
      this.state = DB.createGame(spec);
      this.replay = { actions: spec.actions.slice(), index: 0, timer: null, playing: false };
      this.feedback = null;
      this.syncRingOptions(spec);
      persistSave();
    },
    afterMutation(msg, kind) {
      renderTable();
      persistSave();
      if (msg) toast(msg, kind);
    },
    stopPlay() {
      if (this.replay.timer) { clearInterval(this.replay.timer); this.replay.timer = null; }
      this.replay.playing = false;
    },
    stepScript() {
      const r = this.replay;
      if (r.index >= r.actions.length) { toast('参考剧本已执行完毕，点「参考开局」可重来', 'warn'); return; }
      const act = r.actions[r.index];
      const res = DB.dispatch(this.state, act);
      r.index += 1;
      if (!res.ok) toast('剧本动作 ' + (act.op || act.type) + ' 未通过：' + (res.code || res.message), 'bad');
      this.feedback = null;
      renderTable();
      persistSave();
    },
    togglePlay() {
      const r = this.replay;
      if (r.playing) { this.stopPlay(); renderTable(); return; }
      if (r.index >= r.actions.length) this.reset();
      r.playing = true;
      renderTable();
      r.timer = setInterval(() => {
        if (r.index >= r.actions.length) { this.stopPlay(); renderTable(); return; }
        this.stepScript();
      }, 750);
    },
    onCard(id) {
      const s = this.state;
      if (s.pending) { toast('已有一张选取牌暂存，请先「传递余牌」或「取消选取」', 'warn'); return; }
      const visibleToView = App.view === 'REFEREE' || App.view === s.box.holder;
      if (!visibleToView) { toast('当前「' + App.view + '」视图看不到该牌面，请切换到持盒席或裁判视图', 'bad'); return; }
      const res = DB.dispatch(s, { op: 'select', seat: s.box.holder, card: id });
      if (!res.ok) { toast('选取失败：' + res.message, 'bad'); return; }
      this.feedback = null;
      this.afterMutation('已选取 ' + cardName(s, id) + '（' + id + '），盒余 ' + res.remaining + ' 张；请传递余牌');
    },
    act(act, el) {
      const s = this.state;
      switch (act) {
        case 't-reset': this.reset(); renderTable(); toast('已重置为当前参考开局（' + s.universe.length + ' 张）'); return;
        case 't-step': this.stepScript(); return;
        case 't-play': this.togglePlay(); return;
        case 't-reverse': {
          if (!this.extrasEnabled) { toast('新能力处于关闭状态，请先勾选「启用换向/弃传/跳席」', 'bad'); return; }
          const r = DB.dispatch(s, { op: 'reverseDirection', mode: this.reverseMode });
          if (!r.ok) { this.afterMutation('换向被拒：' + (r.message || r.code), 'bad'); return; }
          const rerouteMsg = r.rerouted && r.rerouted.length
            ? '；在途包改派：' + r.rerouted.map((x) => '第' + x.handNo + '手 ' + x.oldTo + '→' + x.newTo).join('，')
            : (r.awaitingOpen ? '；当前在途包保留原环，待开包交接' : '；无在途密封包，新环作用于下一手');
          this.afterMutation('轮次换向（' + this.reverseMode + '）：' + DB.ringLabel(r.direction || s.direction) + rerouteMsg, 'ok');
          return;
        }
        case 't-discard': {
          if (!this.extrasEnabled) { toast('弃传需要先启用新能力', 'bad'); return; }
          if (!s.pending) { toast('请先点选一张牌，再「弃传」到公共弃牌堆', 'warn'); return; }
          const seat = s.pending.seat;
          const card = s.pending.cardId;
          const r = DB.dispatch(s, { op: 'discardPass', seat, skip: this.skip });
          if (!r.ok) { toast('弃传失败：' + (r.message || r.code), 'bad'); return; }
          this.afterMutation('第 ' + r.handNo + ' 手：' + seatName(seat) + ' 弃传 ' + cardName(s, card) +
            '（' + card + '）入公共弃牌堆，余 ' + r.remaining + ' 张密封传至 ' + seatName(r.sentTo), 'ok');
          return;
        }
        case 't-begin-round': {
          const r = DB.dispatch(s, { op: 'beginRound', seat: s.box.holder });
          if (!r.ok) { toast('开启新一轮失败：' + (r.message || r.code), 'bad'); return; }
          this.afterMutation('已开启第 ' + r.round + ' 轮（牌张不移动；可继续选牌传递并核对公共弃牌堆）', 'ok');
          return;
        }
        case 'view-private': {
          const seat = el.dataset.seat;
          const r = DB.dispatch(s, { op: 'viewPrivate', seat });
          this.afterMutation(r.ok ? seatName(seat) + ' 已查看私牌清单（' + r.cards.length + ' 张）' : r.message, r.ok ? 'ok' : 'bad');
          return;
        }
        case 't-cancel': {
          if (!s.pending) { toast('当前没有暂存选取', 'warn'); return; }
          const r = DB.dispatch(s, { op: 'cancelSelect', seat: s.pending.seat });
          this.afterMutation(r.ok ? '已取消选取，牌放回盒中' : r.message, r.ok ? 'ok' : 'bad');
          return;
        }
        case 't-pass': {
          if (!s.pending) { toast('请先点选一张牌，再传递余牌', 'warn'); return; }
          const seat = s.pending.seat;
          const card = s.pending.cardId;
          const r = DB.dispatch(s, { op: 'pass', seat, skip: this.skip });
          if (!r.ok) {
            if (r.code === DB.RING_EXTRAS_DISABLED_CODE) { this.skip = 0; renderTable(); }
            toast('传递失败：' + (r.message || r.code), 'bad'); return;
          }
          this.afterMutation('第 ' + r.handNo + ' 手：' + seatName(seat) + ' 取走 ' + cardName(s, card) +
            '，余 ' + r.remaining + ' 张密封传至 ' + seatName(r.sentTo) + (r.skip ? '（跳过 ' + r.skip + ' 席，按新环重算）' : ''), 'ok');
          return;
        }
        case 't-open': {
          if (s.box.status !== 'sealed') { toast('牌堆已是打开状态', 'warn'); return; }
          const seat = s.box.holder;
          const r = DB.dispatch(s, { op: 'openPack', seat });
          this.afterMutation(r.ok ? seatName(seat) + ' 开包，可见余牌 ' + r.count + ' 张' : r.message, r.ok ? 'ok' : 'bad');
          return;
        }
        case 't-withdraw': {
          const seat = this.withdrawSeat;
          const r = DB.dispatch(s, { op: 'withdraw', seat });
          if (r.ok) {
            this.feedback = { kind: 'ok', title: '撤牌成功（信息未公开，盲选已复原）', msg: '第 ' + r.recordNo + ' 手的 ' + r.cardId +
              ' 已按原次序插回牌盒，' + seatName(seat) + ' 私牌清单移除该牌，牌盒回到 ' + seatName(seat) + ' 打开状态。现在可以重新选牌（换牌）。' };
            this.afterMutation('撤牌成功：' + r.cardId + ' 复原，盒内恢复 ' + r.boxCount + ' 张', 'ok');
          } else {
            this.feedback = { kind: 'bad', title: '撤牌被拒绝：' + r.code, msg: r.message + '。引擎未改动任何状态。', code: r.code, recordNo: r.recordNo };
            this.afterMutation('撤牌被拒：内容已查看，不能复原为盲选', 'bad');
          }
          renderTable();
          return;
        }
        case 't-lock': {
          const rec = s.handRecords[s.handRecords.length - 1];
          if (!rec) { toast('还没有可锁定的手', 'warn'); return; }
          const r = DB.dispatch(s, { op: 'lockHand', handNo: rec.no });
          this.feedback = r.ok ? { kind: 'ok', title: '第 ' + rec.no + ' 手已锁定', msg: rec.cardId + ' 留在 ' + rec.seat + ' 私牌清单，该手不可再撤回。' } : null;
          this.afterMutation(r.ok ? '第 ' + rec.no + ' 手已锁定' : r.message, r.ok ? 'ok' : 'bad');
          return;
        }
        case 't-redeal': {
          const r = DB.dispatch(s, { op: 'redeal', seed: 20261204 });
          if (!r.ok) { toast('重新发包失败：' + r.message, 'bad'); return; }
          this.feedback = { kind: 'info', title: '已按桌规重新发包（新第 ' + r.round + ' 包）', msg: '当前 ' + r.count + ' 张余牌按固定种子重排，身份集合不变、守恒保持。' };
          this.afterMutation('重新发包：' + r.count + ' 张余牌重排为第 ' + r.round + ' 包', 'ok');
          return;
        }
      }
    }
  };

  function tableExpectedRows() {
    if (!App.builtin || !App.expected) return null;
    if (Table.key === 'ringReverse' || Table.key === 'ringReverseHold') {
      return (App.expected.ringExtras && App.expected.ringExtras.scenarios[Table.key] &&
        App.expected.ringExtras.scenarios[Table.key].ledger) || null;
    }
    return (App.expected.scenarios[Table.key] && App.expected.scenarios[Table.key].ledger) || null;
  }

  function renderTable() {
    Table.init();
    const root = $('#tab-table');
    const s = Table.state;
    const view = DB.viewFor(s, App.view === 'REFEREE' ? null : App.view);
    const r = Table.replay;
    const headerRing = $('#header-ring-label');
    if (headerRing) headerRing.textContent = DB.ringLabel(s.direction);
    const expRows = tableExpectedRows();
    const ringOn = Table.extrasEnabled;
    const scnDef = App.input.scenarios[Table.key] || {};

    const hint = (() => {
      if (Table.feedback) return Table.feedback;
      if (s.pending) return { kind: 'info', title: '步骤 ②：传递余牌', msg: '已暂存 ' +
        (view.pending && view.pending.cardId ? cardName(s, view.pending.cardId) : '一张牌（当前视图不可见身份）') +
        '；盒内余 ' + s.box.cards.length + ' 张。点击「传递余牌 → 下家」完成本手。' };
      if (s.box.status === 'sealed') return { kind: 'warn', title: '下家开包边界', msg: '牌盒在 ' + seatName(s.box.holder) +
        ' 处密封，余 ' + s.box.cards.length + ' 张（数量公开、身份保密）。由 ' + seatName(s.box.holder) + ' 点击「开包」后才能选牌。' };
      return { kind: 'info', title: '步骤 ①：选取一张', msg: '当前持盒席为 ' + seatName(s.box.holder) + '，牌堆已打开（' + s.box.cards.length +
        ' 张）。点击任意牌面选取一张，然后再传递余牌。' };
    })();

    const canClickCards = App.view === 'REFEREE' || App.view === s.box.holder;
    let center;
    if (view.box.cards) {
      center = `<div class="box-stage">
        <div class="box-head">
          <span class="box-title">小牌盒 · 第 ${s.box.round} 包</span>
          <span class="pill ${s.box.status === 'open' ? 'ok' : 'warn'}">${s.box.status === 'open' ? '已开包' : '密封'}</span>
          <span class="pill ${s.box.holder.toLowerCase()}">持盒：${esc(seatName(s.box.holder))}</span>
        </div>
        <div class="box-cards">
          ${view.box.cards.map((id) => cardHTML(s, id, { clickable: canClickCards && !s.pending })).join('')}
        </div>
        ${!canClickCards ? '<div class="small muted" style="margin-top:8px">当前席位视图看不到此牌堆牌面（切换到持盒席或裁判视图可操作）</div>' : ''}
      </div>`;
    } else {
      center = `<div class="box-stage">
        <div class="box-head">
          <span class="box-title">小牌盒 · 第 ${s.box.round} 包</span>
          <span class="pill warn">密封待开</span>
          <span class="pill ${s.box.holder.toLowerCase()}">在 ${esc(seatName(s.box.holder))} 处</span>
        </div>
        <div class="box-visual">
          <div class="box-stack"><span class="box-glyph">盒</span><span class="box-count-big">${s.box.cards.length}</span></div>
        </div>
        <div class="small muted">牌面背对当前视图；仅可见剩余张数。开包后身份才对该席公开。</div>
      </div>`;
    }

    const pendingStrip = s.pending ? `<div class="pending-strip">
      <span>已选取暂存：</span>
      ${view.pending && view.pending.cardId ? cardHTML(s, view.pending.cardId, { size: 'mini', selected: true }) : '<span class="pill dim">身份对当前视图保密</span>'}
      <span>尚未进入私牌清单，传递后才入账</span>
    </div>` : '';

    const withdrawOptions = App.input.seats.map((st) =>
      `<option value="${st.id}" ${Table.withdrawSeat === st.id ? 'selected' : ''}>${st.name} 撤回自己刚送出的牌包</option>`).join('');

    const nextActorSeat = s.pending ? s.pending.seat : s.box.holder;
    const nextRecipient = DB.recipientFor(s.direction, nextActorSeat, Table.skip);
    const ringOptionsBar = `
      <div class="ring-options">
        <label class="switch-label" title="关闭后换向/弃传/跳席动作返回 RING_EXTRAS_DISABLED，旧环序剧本行为不变">
          <input type="checkbox" data-change="t-extras" ${ringOn ? 'checked' : ''}>
          <span>新能力：轮次换向 / 弃传 / 跳席</span>
        </label>
        <label class="ring-field">换向语义
          <select class="ui-select" data-change="t-reverse-mode" ${ringOn ? '' : 'disabled'}>
            <option value="immediate" ${Table.reverseMode === 'immediate' ? 'selected' : ''}>A 即时重排在途包</option>
            <option value="deferred" ${Table.reverseMode === 'deferred' ? 'selected' : ''}>B 保留原轮次至交接</option>
          </select>
        </label>
        <label class="ring-field">下一次传递
          <select class="ui-select" data-change="t-skip" ${ringOn ? '' : 'disabled'}>
            <option value="0" ${Table.skip === 0 ? 'selected' : ''}>正常传下家（skip=0）</option>
            <option value="1" ${Table.skip === 1 ? 'selected' : ''}>跳过紧邻下家（skip=1）</option>
          </select>
        </label>
        <span class="small muted">当前环：<code>${esc(DB.ringLabel(s.direction))}</code>${Table.skip && ringOn ? `；${seatShort(nextActorSeat)} 跳 ${Table.skip} 席 → ${seatShort(nextRecipient)}` : ''}</span>
      </div>`;

    root.innerHTML = `
      <div class="grid-2">
        <div>
          <div class="panel-card">
            <h3>环传牌桌 <span class="tag">观察视图：${App.view === 'REFEREE' ? '裁判·全桌（可见全部身份）' : App.view + ' 席视图（按信息边界渲染）'}</span>
              <span class="spacer"></span>
              <span class="small muted" id="t-progress">剧本进度 ${r.index}/${r.actions.length || '—'}</span>
            </h3>
            <div class="toolbar" style="margin-bottom:12px">
              <label class="small muted" for="t-scenario-select">演示剧本</label>
              <select id="t-scenario-select" class="ui-select" data-change="t-scenario" aria-label="选择演示剧本">
                ${Table.scenarioOptions.map(([k, label]) => `<option value="${k}" ${k === Table.key ? 'selected' : ''}>${esc(label)}</option>`).join('')}
              </select>
              <button type="button" class="btn btn-sm btn-ghost" data-act="t-reset">↺ 重置当前开局（${s.universe.length} 张）</button>
              <button type="button" class="btn btn-sm btn-dark" data-act="t-step">▶ 单步重放剧本</button>
              <button type="button" class="btn btn-sm" data-act="t-play">${r.playing ? '⏸ 暂停自动播放' : '⏩ 自动播放'}</button>
            </div>
            <div class="board" data-context="table">
              ${seatPanelHTML(s, view, 'S1', App.view === 'REFEREE' || App.view === 'S1')}
              <div class="board-center">
                ${center}
                ${pendingStrip}
                ${directionStripHTML(s)}
              </div>
              ${seatPanelHTML(s, view, 'S2', App.view === 'REFEREE' || App.view === 'S2')}
              ${seatPanelHTML(s, view, 'S3', App.view === 'REFEREE' || App.view === 'S3')}
            </div>
          </div>

          <div class="panel-card">
            <h3>本手操作 <span class="tag">强制顺序：先点选一张 → 再传递 / 弃传</span></h3>
            ${ringOptionsBar}
            <div class="toolbar">
              <button type="button" class="btn btn-sm btn-ghost" data-act="t-cancel" ${s.pending ? '' : 'disabled'}>取消选取（放回）</button>
              <button type="button" class="btn btn-sm btn-dark" data-act="t-pass" ${s.pending ? '' : 'disabled'}>② 传递余牌 → ${seatShort(nextRecipient)}${Table.skip ? '（跳' + Table.skip + '）' : ''}</button>
              <button type="button" class="btn btn-sm btn-discard" data-act="t-discard" ${s.pending && ringOn ? '' : 'disabled'}>🗑 弃传本手（入公共弃牌堆）</button>
              <button type="button" class="btn btn-sm btn-reverse" data-act="t-reverse" ${ringOn ? '' : 'disabled'}>⇄ 轮次换向（${Table.reverseMode === 'immediate' ? 'A 即时重排' : 'B 保留原轮'}）</button>
              <button type="button" class="btn btn-sm" data-act="t-begin-round">🔄 开启新一轮</button>
              <button type="button" class="btn btn-sm" data-act="t-open" ${s.box.status === 'sealed' ? '' : 'disabled'}>开包（当前持盒席 ${seatShort(s.box.holder)}）</button>
              <select class="ui-select" data-change="t-withdraw-seat" aria-label="撤牌席位">${withdrawOptions}</select>
              <button type="button" class="btn-withdraw btn-sm" data-act="t-withdraw">↩ 撤牌（撤回该席刚送出的牌包）</button>
              <button type="button" class="btn btn-sm btn-lock" data-act="t-lock">🔒 锁定最近一手</button>
              <button type="button" class="btn btn-sm btn-redeal" data-act="t-redeal">📦 按桌规重新发包</button>
            </div>
            <div class="banner ${hint.kind}"><span class="banner-title">${esc(hint.title)}</span>${esc(hint.msg)}
              ${Table.feedback && Table.feedback.code ? `<div class="small" style="margin-top:4px">错误码：<code>${esc(Table.feedback.code)}</code> —— 请改用「锁定最近一手」或「按桌规重新发包」。</div>` : ''}
            </div>
          </div>

          <div class="panel-card">
            <h3>每手剩余牌数 <span class="tag">环序列随换向/跳席实时重算；「盒后」固定为第 7 列，可逐手复查实际结果</span></h3>
            ${ledgerTableHTML(s.ledger, expRows, { maxHeight: '320px', ringColumn: true })}
          </div>

          <div class="panel-card">
            <h3>匿名牌堆来源链 · 换向后仍可核对来源 <span class="tag">手记录 + 逐段流向 + 换向改派审计；席位视图自动遮蔽牌张身份</span></h3>
            ${provenanceChainHTML(s, App.view === 'REFEREE' ? null : App.view)}
          </div>
        </div>

        <div>
          <div class="panel-card"><h3>牌张守恒核对</h3><div id="t-conservation">${conservationHTML(s)}</div></div>
          <div class="panel-card">
            <h3>桌面公开弃牌堆 <span class="tag">任何席位视图只见数量；裁判视图可见身份</span></h3>
            <div class="exchange-zone">
              <div style="font-size:30px;font-weight:900;font-family:var(--mono);color:var(--gold-bright)">${s.publicZone.cards.length}</div>
              <div class="small muted">公共弃牌堆张数（弃传的牌不进私牌，单独分区记账）</div>
              ${view.publicCards && view.publicCards.length ? `<div class="private-row" style="justify-content:center;margin-top:10px">${view.publicCards.map((id) => cardHTML(s, id, { size: 'tiny' })).join('')}</div>` : ''}
            </div>
            <div class="small muted" style="margin-top:8px">传牌边界上的盒内剩余张数同样对全桌公开（见左侧台账「盒后」列）；逐手公开流向只给路线与结局，不揭露未选手牌身份。</div>
          </div>
          <div class="panel-card">
            <h3>事件与判定日志</h3>
            <div class="log-box" id="t-log">${logHTML(s)}</div>
          </div>
        </div>
      </div>`;
    const logBox = $('#t-log');
    scrollLog(logBox);
  }

  function persistSave() {
    try {
      const s = Table.state;
      const plain = JSON.parse(JSON.stringify(s));
      delete plain.cardIndex;
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        key: Table.key, savedAt: new Date().toISOString(),
        replayIndex: Table.replay ? Table.replay.index : 0,
        ledgerRows: s.ledger.length,
        state: plain
      }));
    } catch (e) { /* 隐私模式等场景忽略 */ }
  }
  const SAVE_KEY = 'draft-ring-box:round-order:v1';

  /* ================================================================== */
  /* ② 撤牌对照                                                          */
  /* ================================================================== */
  const Withdraw = {
    A: null, B: null,
    init() {
      if (!this.A) this.A = { state: DB.createGame(specFor('withdrawBeforeOpen')), stage: 0, banner: null };
      if (!this.B) this.B = { state: DB.createGame(specFor('withdrawAfterView')), stage: 0, banner: null };
    },
    resetA() { this.A = { state: DB.createGame(specFor('withdrawBeforeOpen')), stage: 0, banner: null }; renderWithdraw(); },
    resetB() { this.B = { state: DB.createGame(specFor('withdrawAfterView')), stage: 0, banner: null }; renderWithdraw(); },
    runACheckpoint() {
      const a = this.A; const acts = specFor('withdrawBeforeOpen').actions.slice(0, 2);
      acts.forEach((x) => DB.dispatch(a.state, x));
      a.stage = 2; a.banner = null;
      renderWithdraw(); toast('场景 A 已到检查点：K03 已取走，11 张余牌密封在 S2，S2 未开包、S1 未查看私牌');
    },
    runBCheckpoint() {
      const b = this.B; const acts = specFor('withdrawAfterView').actions.slice(0, 3);
      acts.forEach((x) => DB.dispatch(b.state, x));
      b.stage = 3; b.banner = null;
      renderWithdraw(); toast('场景 B 已到检查点：S1 已查看私牌，K05 身份已知；余牌仍密封在 S2');
    },
    withdrawA() {
      const a = this.A;
      const r = DB.dispatch(a.state, { op: 'withdraw', seat: 'S1' });
      if (r.ok) {
        a.banner = { kind: 'ok', title: '撤牌成功 —— 下家开包之前，信息未公开', msg: '第 ' + r.recordNo + ' 手 K03 按原索引插回盒中（盒内恢复 12 张），S1 私牌清零，牌盒回到 S1 打开。此即「未公开信息时可撤回自己的选择并换牌」。' };
      } else {
        a.banner = { kind: 'bad', title: '意外：A 场景撤牌被拒', msg: r.message };
      }
      renderWithdraw();
    },
    quickPickA() {
      const a = this.A;
      const r1 = DB.dispatch(a.state, { op: 'select', seat: 'S1', card: 'K07' });
      if (!r1.ok) { toast('换选失败：' + r1.message, 'bad'); return; }
      DB.dispatch(a.state, { op: 'pass', seat: 'S1' });
      a.banner = { kind: 'ok', title: '已换牌：改选 K07 并传递余牌', msg: 'S1 私牌现为 [K07]，盒内 11 张密封传至 S2。台账中可看到撤牌行（盒 11→12）与新一手（盒 12→11）的后果。' };
      renderWithdraw(); toast('已换选 K07 并传递', 'ok');
    },
    withdrawB() {
      const b = this.B;
      const r = DB.dispatch(b.state, { op: 'withdraw', seat: 'S1' });
      if (!r.ok) {
        b.banner = { kind: 'bad', title: '撤牌被拒绝 —— ' + r.code, msg: r.message + '（状态未做任何改动）。同一个撤牌按钮，在「查看私牌之后」不能复原为盲选。请选择桌规处理：锁住该手，或锁住后重新发包。', reject: true };
      } else {
        b.banner = { kind: 'ok', title: '意外：B 场景撤牌成功', msg: '与剧本预期不符' };
      }
      renderWithdraw();
    },
    lockB() {
      const b = this.B;
      const r = DB.dispatch(b.state, { op: 'lockHand', handNo: 1 });
      b.banner = r.ok ? { kind: 'warn', title: '第 1 手已锁定', msg: 'K05 留在 S1 私有清单（计数不变），该手成为最终选择，不能再撤回。' } : { kind: 'bad', title: '锁定失败', msg: r.message };
      renderWithdraw(); toast('第 1 手已锁定', 'ok');
    },
    branchBLock() {
      const b = this.B;
      const acts = specFor('withdrawAfterView').branches.lock.actions;
      acts.forEach((x) => DB.dispatch(b.state, x));
      const p = DB.partition(b.state);
      b.banner = { kind: 'ok', title: '分支①完成：锁住该手，继续环传', msg: '第 1 手 K05 锁定；S2 开包后选 K02 并把 10 张余牌传至 S3。终点私牌 S1=1（K05）、S2=1（K02）、S3=0，盒内 10 张；守恒 ' + (p.ok ? '通过 ✓' : '失败') + '。' };
      renderWithdraw(); toast('锁手分支执行完成', 'ok');
    },
    branchBRedeal() {
      const b = this.B;
      const acts = specFor('withdrawAfterView').branches.redeal.actions;
      acts.forEach((x) => DB.dispatch(b.state, x));
      const p = DB.partition(b.state);
      const rd = b.state.redeals[b.state.redeals.length - 1];
      b.banner = { kind: 'info', title: '分支②完成：锁住该手，按桌规重新发包', msg: '第 1 手 K05 锁定保留；当前 11 张余牌按种子 20261204 重排为新第 2 包（次序：' + (rd ? rd.order.join('、') : '') + '），仍密封在 S2。身份集合不变，守恒 ' + (p.ok ? '通过 ✓' : '失败') + '。' };
      renderWithdraw(); toast('重新发包分支执行完成', 'ok');
    }
  };

  function laneBoardHTML(state, context, clickable) {
    const view = DB.viewFor(state, App.view === 'REFEREE' ? null : App.view);
    const box = view.box;
    const boxVisual = box.cards
      ? `<div class="lane-cards">${box.cards.map((id) => cardHTML(state, id, { size: 'tiny', clickable: clickable && context === 'laneA' && !state.pending })).join('')}</div>`
      : `<div class="lane-cards">${Array.from({ length: Math.min(box.count, 8) }).map(() => backHTML('tiny')).join('')}
         <span class="pill warn">盒余 ${box.count} · ${box.holder} 密封</span></div>`;
    return `<div class="lane-board" data-context="${context}">
      <div class="dir-strip">
        <span class="dir-node" style="color:var(--s1)">S1 私 ${view.hands.S1.count}</span><span class="dir-arrow">→</span>
        <span class="dir-node" style="color:var(--s2)">S2 私 ${view.hands.S2.count}</span><span class="dir-arrow">→</span>
        <span class="dir-node" style="color:var(--s3)">S3 私 ${view.hands.S3.count}</span><span class="dir-arrow">→</span>
        <span class="dir-node">盒余 ${box.count}</span>
      </div>
      ${boxVisual}
      ${state.pending ? `<div class="small">暂存：${state.pending.cardId}（未入账）</div>` : ''}
    </div>`;
  }

  function renderWithdraw() {
    Withdraw.init();
    const root = $('#tab-withdraw');
    const A = Withdraw.A, B = Withdraw.B;
    const sa = A.state, sb = B.state;
    const aRec = sa.handRecords[0];
    const bRec = sb.handRecords[0];
    root.innerHTML = `
      <div class="panel-card">
        <h3>两次「看起来相同」的撤牌对照 <span class="tag">同一个按钮 · 不同信息时点 · 不同规则后果</span></h3>
        <p class="muted" style="margin:4px 0 0">两个场景的机械开局完全同形：S1 从 12 张盒中选走一张并把 11 张余牌密封传给 S2。
        差异只在撤牌请求发生时的信息状态：<strong style="color:var(--ok)">A 在「下家开包之前」</strong>（且未查看私牌），
        <strong style="color:var(--bad)">B 在「查看私牌之后」</strong>。</p>
      </div>
      <div class="lane-grid">
        <div class="lane lane-a">
          <h3>场景 A · 下家开包之前 <span class="pill ok">可盲复原</span></h3>
          <div class="lane-sub">剧本：S1 选 K03 → 传递（余 11 张密封在 S2）→ 撤牌 → 换选 K07。</div>
          <div class="lane-checks">
            <span class="pill ${aRec && aRec.openedByNext ? 'bad' : 'ok'}">下家 S2 已开包：${aRec && aRec.openedByNext ? '是' : '否'}</span>
            <span class="pill ${sa.privateViewed.S1 ? 'bad' : 'ok'}">S1 已查看私牌：${sa.privateViewed.S1 ? '是' : '否'}</span>
            <span class="pill dim">手状态：${aRec ? (aRec.withdrawn ? '已撤回' : aRec.locked ? '已锁定' : '已送出') : '未开始'}</span>
          </div>
          ${laneBoardHTML(sa, 'laneA', false)}
          <div class="lane-actions">
            <button type="button" class="btn btn-sm btn-dark" data-act="wa-checkpoint" ${A.stage >= 2 ? 'disabled' : ''}>① 执行到检查点（选 K03 → 传递）</button>
            <button type="button" class="btn-withdraw btn-sm" data-act="wa-withdraw" ${A.stage < 2 ? 'disabled' : ''}>↩ 撤牌（撤回本席刚送出的牌包）</button>
            <button type="button" class="btn btn-sm" data-act="wa-quick-pick" ${A.banner && A.banner.kind === 'ok' && sa.box.status === 'open' ? '' : 'disabled'}>换牌：改选 K07 并传递</button>
            <button type="button" class="btn btn-sm btn-ghost" data-act="wa-reset">重置场景 A</button>
          </div>
          ${A.banner ? `<div class="banner ${A.banner.kind}"><span class="banner-title">${esc(A.banner.title)}</span>${esc(A.banner.msg)}</div>` : '<div class="banner info"><span class="banner-title">等待操作</span>先点「执行到检查点」，再点击与 B 完全相同的撤牌按钮。</div>'}
          <details open><summary class="small muted" style="cursor:pointer">场景 A 台账（每手剩余牌数）</summary>${ledgerTableHTML(sa.ledger, App.builtin ? App.expected.scenarios.withdrawBeforeOpen.ledger : null, { maxHeight: '240px' })}</details>
        </div>

        <div class="lane lane-b">
          <h3>场景 B · 查看私牌之后 <span class="pill bad">不可盲复原</span></h3>
          <div class="lane-sub">剧本：S1 选 K05 → 传递（余 11 张密封在 S2）→ <strong>查看私牌</strong> → 撤牌被拒 → 锁手或重新发包。</div>
          <div class="lane-checks">
            <span class="pill ${bRec && bRec.openedByNext ? 'bad' : 'ok'}">下家 S2 已开包：${bRec && bRec.openedByNext ? '是' : '否'}</span>
            <span class="pill ${sb.privateViewed.S1 ? 'bad' : 'ok'}">S1 已查看私牌：${sb.privateViewed.S1 ? '是' : '否'}</span>
            <span class="pill ${bRec && bRec.locked ? 'warn' : 'dim'}">手状态：${bRec ? (bRec.locked ? '已锁定' : bRec.withdrawn ? '已撤回' : '已送出') : '未开始'}</span>
          </div>
          ${laneBoardHTML(sb, 'laneB', false)}
          <div class="lane-actions">
            <button type="button" class="btn btn-sm btn-dark" data-act="wb-checkpoint" ${B.stage >= 3 ? 'disabled' : ''}>① 执行到检查点（含查看私牌）</button>
            <button type="button" class="btn-withdraw btn-sm" data-act="wb-withdraw" ${B.stage < 3 ? 'disabled' : ''}>↩ 撤牌（撤回本席刚送出的牌包）</button>
            <button type="button" class="btn btn-sm btn-lock" data-act="wb-lock-only" ${B.stage < 3 || (bRec && bRec.locked) ? 'disabled' : ''}>🔒 锁住该手</button>
            <button type="button" class="btn btn-sm btn-lock" data-act="wb-branch-lock" ${B.stage < 3 ? 'disabled' : ''}>分支① 锁手并继续环传</button>
            <button type="button" class="btn btn-sm btn-redeal" data-act="wb-branch-redeal" ${B.stage < 3 ? 'disabled' : ''}>分支② 锁手并重新发包</button>
            <button type="button" class="btn btn-sm btn-ghost" data-act="wb-reset">重置场景 B</button>
          </div>
          ${B.banner ? `<div class="banner ${B.banner.kind}"><span class="banner-title">${esc(B.banner.title)}</span>${esc(B.banner.msg)}</div>` : '<div class="banner info"><span class="banner-title">等待操作</span>先点「执行到检查点」（关键差异：S1 已查看私牌），再点击外观相同的撤牌按钮。</div>'}
          <details open><summary class="small muted" style="cursor:pointer">场景 B 台账（基线 + 分支动作）</summary>${ledgerTableHTML(sb.ledger, null, { maxHeight: '240px' })}</details>
        </div>
      </div>

      <div class="panel-card" style="margin-top:16px">
        <h3>规则对照与核对结论</h3>
        <div class="table-wrap">
          <table class="data compare-table">
            <thead><tr><th>对照维度</th><th>场景 A · 下家开包之前</th><th>场景 B · 查看私牌之后</th></tr></thead>
            <tbody>
              <tr><td>撤牌按钮外观</td><td colspan="2" class="center">完全相同：同一样式、同一文案「↩ 撤牌（撤回本席刚送出的牌包）」</td></tr>
              <tr><td>下家是否看到余牌</td><td>否（密封在 S2，未开包）</td><td>否（同样密封在 S2）</td></tr>
              <tr><td>送牌席是否查看私牌</td><td>否（K03 仅在选牌瞬间被拿取）</td><td><strong style="color:var(--bad)">是</strong>（K05 身份已进入已知信息）</td></tr>
              <tr><td>引擎判定</td><td><span class="pill ok">WITHDRAW_OK</span> 按原索引复原</td><td><span class="pill bad">WITHDRAW_CONTENT_VIEWED</span> 拒绝且不改状态</td></tr>
              <tr><td>允许的后续</td><td>撤回自己的选择并换牌（K03→K07），再开下一手</td><td>锁住该手（终局有效），或按桌规把余牌重排重新发包</td></tr>
              <tr><td>私有清单 / 公共张数</td><td>S1 私牌 1→0→1；盒 11→12→11，分别吻合</td><td>拒绝时不变（S1=1，盒 11）；锁手分支终态 1/1/0 与盒 10；重发分支私牌不变、盒仍 11（轮次 +1）</td></tr>
              <tr><td>身份守恒断言</td><td><span class="match-yes">✓ 12 张</span></td><td><span class="match-yes">✓ 12 张（两个分支各自通过）</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>`;
  }

  /* ================================================================== */
  /* ③ 并发换选实验                                                      */
  /* ================================================================== */
  const Concurrent = {
    compare: null,
    proto: 'locked-handoff',
    runner: null,
    script: [],
    index: 0,
    timer: null,
    playing: false,
    lastResult: null,
    init() {
      if (!this.compare) this.compare = DB.Lab.compare(App.input.scenarios.concurrentLastTwo);
      if (!this.runner) this.resetLive();
    },
    resetLive() {
      this.stopPlay();
      const cl = App.input.scenarios.concurrentLastTwo;
      const proto = this.proto;
      this.runner = DB.Lab.createRunner(proto, cl.freezeCards);
      this.index = 0;
      this.lastResult = null;
      const T = cl.target, F = cl.fallback, S2 = cl.lastTwo[0], S3 = cl.lastTwo[1];
      if (proto === 'locked-handoff') {
        this.script = [
          { label: '冻结：三席当轮牌堆快照（边界 6 张，各席一致）', freeze: true },
          { label: S2 + ' 改选争议牌 ' + T + '（表锁内原子认领）', op: { op: 'claim', seat: S2, card: T } },
          { label: S3 + ' 同时改选 ' + T + '（锁内校验：已被锁定）', op: { op: 'claim', seat: S3, card: T }, expectFail: true },
          { label: S3 + ' 改选备选 ' + F, op: { op: 'claim', seat: S3, card: F } },
          { label: '全部确认 → 同时交接交换（原子提交）', finalize: true }
        ];
      } else if (proto === 'revocable-safe') {
        this.script = [
          { label: '冻结：三席当轮牌堆快照', freeze: true },
          { label: S2 + ' 预约 ' + T + '（可撤销预约，原子登记）', op: { op: 'reserve', seat: S2, card: T } },
          { label: S2 + ' 确认 ' + T, op: { op: 'confirm', seat: S2, card: T } },
          { label: S3 + ' 预约 ' + T + '（冲突，安全拒绝）', op: { op: 'reserve', seat: S3, card: T }, expectFail: true },
          { label: S3 + ' 改预约备选 ' + F, op: { op: 'reserve', seat: S3, card: F } },
          { label: S3 + ' 确认 ' + F, op: { op: 'confirm', seat: S3, card: F } },
          { label: '全部确认 → 同时交接交换', finalize: true }
        ];
      } else {
        this.script = [
          { label: '冻结：三席当轮牌堆快照（两席都看到 ' + T + ' 空闲）', freeze: true },
          { label: S2 + ' 预约 ' + T + '（朴素实现：仅写意向，无冲突检查）', op: { op: 'reserve', seat: S2, card: T } },
          { label: S3 + ' 预约 ' + T + '（基于同一冻结快照，覆盖预约）', op: { op: 'reserve', seat: S3, card: T } },
          { label: S2 + ' 盲提交确认 ' + T, op: { op: 'confirm', seat: S2, card: T } },
          { label: S3 + ' 盲提交确认 ' + T + ' → 同一张牌被前后两人取走', op: { op: 'confirm', seat: S3, card: T }, expectFail: false, hazard: true },
          { label: '结算：全桌身份守恒核对（预期失败）', finalize: true }
        ];
      }
      renderConcurrent();
    },
    stopPlay() { if (this.timer) { clearInterval(this.timer); this.timer = null; } this.playing = false; },
    step() {
      if (this.index >= this.script.length) return;
      const step = this.script[this.index];
      this.index += 1;
      if (step.op) {
        const r = this.runner.apply(step.op);
        step.trace = this.runner.traces[this.runner.traces.length - 1] || null;
        this.lastResult = r;
      } else if (step.finalize) {
        this.lastResult = { finalized: true, partitionOk: this.runner.partitionOk(), owners: this.runner.owners(), claims: this.runner.claims.slice(), doubleTake: this.runner.doubleTake };
      }
      renderConcurrent();
    },
    togglePlay() {
      if (this.playing) { this.stopPlay(); renderConcurrent(); return; }
      if (this.index >= this.script.length) this.resetLive();
      this.playing = true; renderConcurrent();
      this.timer = setInterval(() => {
        if (this.index >= this.script.length) { this.stopPlay(); renderConcurrent(); return; }
        this.step();
      }, 800);
    },
    setProto(p) { this.proto = p; this.resetLive(); }
  };

  function renderConcurrent() {
    Concurrent.init();
    const root = $('#tab-concurrent');
    const cl = App.input.scenarios.concurrentLastTwo;
    const cmp = Concurrent.compare;
    const sum = cmp.summary;
    const runner = Concurrent.runner;

    const protoCards = [
      ['locked-handoff', '锁定后交接（生产采用）', 'p-locked', '表锁把「校验归属 + 认领 + 交接」合成原子操作；后到请求直接收到 CARD_TAKEN。'],
      ['revocable-safe', '可撤销预约（带原子冲突校验）', 'p-safe', '预约可撤销，但预约/确认都在登记表上原子校验；冲突即拒绝，不会双取。'],
      ['revocable-naive', '可撤销预约（朴素竞争 · 反面演示）', 'p-naive', '两席都基于冻结快照各自检查、无原子冲突检查；交错竞争下同牌可被两人先后提交。']
    ].map(([key, title, cls, desc]) => {
      const s = sum[key];
      return `<div class="proto-card ${cls}">
        <h4>${title} <span class="pill ${key === 'revocable-naive' ? 'bad' : 'ok'}">${s.badSchedules === 0 ? '安全' : '出现双取'}</span></h4>
        <div class="small muted" style="min-height:38px">${desc}</div>
        <div class="proto-stat"><span>交错次序总数</span><strong>${s.schedules}</strong></div>
        <div class="proto-stat"><span>出现同牌双取的交错</span><strong style="color:${s.doubleTakeSchedules ? 'var(--bad)' : 'var(--ok)'}">${s.doubleTakeSchedules}</strong></div>
        <div class="proto-stat"><span>守恒失败交错</span><strong style="color:${s.badSchedules ? 'var(--bad)' : 'var(--ok)'}">${s.badSchedules}</strong></div>
        <div class="proto-stat"><span>争议牌 ${cl.target} 最终归属分布</span><strong class="mono">S2×${(s.winners.S2 || 0)} / S3×${(s.winners.S3 || 0)}${s.winners.none ? ' / 空×' + s.winners.none : ''}</strong></div>
      </div>`;
    }).join('');

    const scheduleRows = (protoKey, runs) => runs.map((r, i) => {
      const bad = !r.partitionOk;
      return `<tr class="${bad ? 'row-reject' : ''}">
        <td class="num">${i + 1}</td>
        <td class="sch">${r.schedule.join(' ｜ ')}</td>
        <td>${bad ? '<span class="pill bad">双取/不守恒</span>' : '<span class="pill ok">安全</span>'}</td>
        <td class="mono small">${r.claims.map((c) => c.card + '→' + c.by).join('，') || '无认领'}</td>
      </tr>`;
    }).join('');

    // 实时实验牌池
    const owners = runner.owners();
    const poolHTML = cl.freezeCards.map((id) => {
      const c = (App.input.scenarios.concurrentLastTwo.cards.find((x) => x.id === id)) || { id, name: id };
      const owner = owners[id];
      const tag = owner
        ? `<span class="owner-tag owner-${owner}">${owner} 取走</span>`
        : (runner.pool[id].reservation ? `<span class="owner-tag owner-free">预约中·${runner.pool[id].reservation}</span>`
          : `<span class="owner-tag owner-free">冻结池中</span>`);
      return `<div class="card lab-card">
        <span class="card-id">${esc(c.id)}</span>
        <span class="card-name" style="margin-top:14px;font-size:11px">${esc(c.name)}</span>
        ${tag}
      </div>`;
    }).join('');

    const stepLog = Concurrent.script.slice(0, Concurrent.index).map((st, i) => {
      let cls = 'info'; let txt = st.label;
      if (st.freeze) { cls = 'info'; }
      else if (st.finalize) {
        const fr = Concurrent.lastResult;
        cls = fr && fr.partitionOk ? 'ok' : 'bad';
        txt += ' → ' + (fr && fr.partitionOk ? '守恒核对通过' : '守恒核对失败：存在同牌重复归属');
      } else if (st.trace) {
        const tr = st.trace;
        if (!tr.ok) cls = st.expectFail ? 'warn' : 'bad';
        else cls = st.hazard ? 'bad' : 'ok';
        txt += tr.ok
          ? (st.hazard ? ' → 盲提交成功，但已造成同牌双取' : ' → 成功')
          : ' → 拒绝：' + tr.code;
      }
      return `<div class="log-line ${cls}"><span class="log-seq">${i + 1}</span><span class="log-msg">${esc(txt)}</span></div>`;
    }).join('');

    const finalized = Concurrent.lastResult && Concurrent.lastResult.finalized;
    let cert = '';
    if (finalized) {
      const fr = Concurrent.lastResult;
      if (fr.partitionOk) {
        cert = `<div class="banner ok"><span class="banner-title">✓ 牌张身份全桌守恒（锁定后交接 / 安全预约）</span>
          争议牌 ${cl.target} 仅归属 ${fr.owners[cl.target]}；${cl.fallback} 归属 ${fr.owners[cl.fallback] || '—'}；
          其余 ${cl.freezeCards.length - 2} 张留在边界牌堆。恒等式：${cl.freezeCards.length} = 已认领 ${fr.claims.length} + 池中剩余 ${cl.freezeCards.length - fr.claims.length}。
          全部确认后原子同时交换，公开区仅公示数量（本轮公示 ${fr.claims.length} 张，不展示身份）。</div>`;
      } else {
        cert = `<div class="banner bad"><span class="banner-title">✗ 复现竞争事故：同一张 ${cl.target} 被前后两人都取走</span>
          认领记录：${fr.claims.map((c) => c.by + '→' + c.card).join('；')}。朴素可撤销预约缺少原子冲突校验，
          冻结快照上的「看起来空闲」在并发提交时失效。<strong>生产环传采用「锁定后交接」</strong>，由单状态机 + 表锁串行化认领，杜绝此问题。</div>`;
      }
    }

    root.innerHTML = `
      <div class="panel-card">
        <h3>传牌边界 · 最后两席同时改选 <span class="tag">${cl.lastTwo[0]} 与 ${cl.lastTwo[1]} 针对冻结边界牌堆中的同一张 ${cl.target}</span></h3>
        <p class="muted" style="margin:4px 0">为每席冻结当轮牌堆快照 → 两席同时提交改选 → 全部确认后同时交换。
        下方先用确定性交错枚举比较三种协议（两个席位微操作的全部交错次序），再提供可逐步演练的实时脚本。</p>
        <div class="proto-grid">${protoCards}</div>
      </div>

      <div class="grid-2-narrow">
        <div>
          <div class="panel-card">
            <h3>实时演练：最后两席同时改选</h3>
            <div class="toolbar">
              <div class="view-switch">
                <button type="button" class="vs-btn ${Concurrent.proto === 'locked-handoff' ? 'active' : ''}" data-act="c-proto" data-proto="locked-handoff">锁定后交接</button>
                <button type="button" class="vs-btn ${Concurrent.proto === 'revocable-safe' ? 'active' : ''}" data-act="c-proto" data-proto="revocable-safe">安全可撤销预约</button>
                <button type="button" class="vs-btn ${Concurrent.proto === 'revocable-naive' ? 'active' : ''}" data-act="c-proto" data-proto="revocable-naive">朴素预约（反面）</button>
              </div>
              <span class="spacer"></span>
              <button type="button" class="btn btn-sm btn-dark" data-act="c-step" ${Concurrent.index >= Concurrent.script.length ? 'disabled' : ''}>▶ 下一步</button>
              <button type="button" class="btn btn-sm" data-act="c-play">${Concurrent.playing ? '⏸ 暂停' : '⏩ 自动演完'}</button>
              <button type="button" class="btn btn-sm btn-ghost" data-act="c-reset">↺ 重置实验</button>
            </div>
            <div class="freeze-row">
              ${App.input.seats.map((st) => `<span class="freeze-seat">❄ ${st.name} 当轮牌堆已冻结（快照 v1 · ${cl.freezeCards.length} 张）</span>`).join('')}
            </div>
            <div class="lab-pool" data-context="lab">${poolHTML}</div>
            <div class="exchange-zone" style="margin-top:12px">
              <div class="small muted">公开区（同时交换时全桌可见）</div>
              <div style="font-size:26px;font-weight:900;color:var(--gold-bright);font-family:var(--mono)">${finalized ? Concurrent.lastResult.claims.length : 0} 张</div>
              <div class="small">仅公示数量，不展示牌张身份</div>
            </div>
            ${cert}
            <div class="log-box" style="margin-top:10px;max-height:260px">${stepLog || '<div class="log-line info"><span class="log-msg">点击「下一步」开始演练。</span></div>'}</div>
          </div>
        </div>
        <div>
          <div class="panel-card">
            <h3>交错比对矩阵 <span class="tag">确定性枚举，可被断言复核</span></h3>
            <div class="table-wrap" style="max-height:560px">
              <table class="data">
                <thead><tr><th class="num">#</th><th>交错次序（A=S2，B=S3）</th><th>结果</th><th>认领</th></tr></thead>
                <tbody>${scheduleRows('locked', cmp.examples['locked-handoff'])}</tbody>
              </table>
            </div>
            <details style="margin-top:10px" open><summary class="small muted" style="cursor:pointer">安全可撤销预约 · 6 种交错（全部安全）</summary>
              <div class="table-wrap" style="max-height:300px;margin-top:6px"><table class="data"><thead><tr><th class="num">#</th><th>交错次序</th><th>结果</th><th>认领</th></tr></thead>
                <tbody>${scheduleRows('safe', cmp.examples['revocable-safe'])}</tbody></table></div>
            </details>
            <details style="margin-top:10px" open><summary class="small" style="cursor:pointer;color:#ffb3ae">朴素预约 · 6 种交错全部双取（事故复现）</summary>
              <div class="table-wrap" style="max-height:300px;margin-top:6px"><table class="data"><thead><tr><th class="num">#</th><th>交错次序</th><th>结果</th><th>认领</th></tr></thead>
                <tbody>${scheduleRows('naive', cmp.examples['revocable-naive'])}</tbody></table></div>
            </details>
            <details style="margin-top:10px"><summary class="small muted" style="cursor:pointer">撤销预约路径（S2 预约后撤销，S3 认领）· 6 种交错</summary>
              <div class="table-wrap" style="max-height:260px;margin-top:6px"><table class="data"><thead><tr><th class="num">#</th><th>交错次序</th><th>结果</th><th>认领</th></tr></thead>
                <tbody>${scheduleRows('revoke', cmp.examples.revoke)}</tbody></table></div>
            </details>
          </div>
        </div>
      </div>`;
  }

  /* ================================================================== */
  /* ④ 三人练习局                                                        */
  /* ================================================================== */
  const Practice = {
    state: null, actions: [], index: 0, timer: null, playing: false, track: 'T09',
    init() {
      if (!this.state) this.reset();
    },
    reset() {
      this.stopPlay();
      const spec = specFor('practiceThree');
      this.state = DB.createGame(spec);
      this.actions = spec.actions.slice();
      this.index = 0;
      this.track = spec.track.cardId;
      renderPractice();
    },
    stopPlay() { if (this.timer) { clearInterval(this.timer); this.timer = null; } this.playing = false; },
    step() {
      if (this.index >= this.actions.length) return;
      DB.dispatch(this.state, this.actions[this.index]);
      this.index += 1;
      renderPractice();
    },
    togglePlay() {
      if (this.playing) { this.stopPlay(); renderPractice(); return; }
      if (this.index >= this.actions.length) this.reset();
      this.playing = true; renderPractice();
      this.timer = setInterval(() => {
        if (this.index >= this.actions.length) { this.stopPlay(); renderPractice(); return; }
        this.step();
      }, 500);
    },
    setTrack(id) { this.track = id; renderPractice(); }
  };

  function renderPractice() {
    Practice.init();
    const root = $('#tab-practice');
    const spec = specFor('practiceThree');
    const s = Practice.state;
    const view = DB.viewFor(s, App.view === 'REFEREE' ? null : App.view);
    const trace = DB.traceScript(spec, Practice.track);
    const expHT = App.builtin ? App.expected.scenarios.practiceThree.handTable : [];
    const expTrace = App.builtin ? App.expected.scenarios.practiceThree.trace : null;

    const trackOptions = spec.cards.map((c) =>
      `<option value="${c.id}" ${Practice.track === c.id ? 'selected' : ''}>${c.id} · ${esc(c.name)}</option>`).join('');

    const timelineItems = trace.trace.map((t, i) => {
      const isCurrent = i === Practice.index - 1;
      const cls = ['tl-item', t.returnedToOrigin ? 'return' : '', isCurrent ? 'current' : ''].join(' ');
      const loc = t.where.zone === 'private'
        ? `进入 ${t.where.privateSeat} 私牌`
        : `盒在 ${t.where.holder}`;
      return `<li class="${cls}"><span class="tl-seq">${String(t.seq).padStart(2, '0')}</span>${esc(t.op)} · ${esc(t.seat || '')} · ${loc}` +
        (t.returnedToOrigin ? ' <strong style="color:var(--gold-bright)">★ 回到原玩家 ' + trace.originSeat + '</strong>' : '') + '</li>';
    }).join('');

    const handRows = expHT.map((h) => `<tr class="${h.withdrawn ? 'row-withdraw' : ''}">
      <td class="num">#${h.handNo}</td>
      <td class="num">${h.passSeq}</td>
      <td><span class="pill ${h.seat.toLowerCase()}">${h.seat}</span></td>
      <td class="mono">${h.cardId}</td>
      <td class="num"><strong>${h.boxRemaining}</strong></td>
      <td>${esc(h.ownerLabel)}</td>
      <td>${h.publicAt ? esc(h.publicAt.label) : `<span class="muted">${esc(h.publicAtLabel)}</span>`}</td>
      <td><span class="match-yes">✓ 断言</span></td>
    </tr>`).join('');

    const roster = App.input.seats.map((st) => {
      const ids = s.hands[st.id];
      return `<div class="panel-card" style="margin-bottom:0">
        <h3><span class="seat-dot" style="display:inline-block;background:${st.color}"></span> ${esc(st.name)} · 私牌 ${ids.length} 张</h3>
        <div class="private-row">${ids.length ? ids.map((id) => cardHTML(s, id, { size: 'tiny' })).join('') : '<span class="small muted">尚未选牌</span>'}</div>
      </div>`;
    }).join('');

    root.innerHTML = `
      <div class="panel-card">
        <h3>缩小练习局：每人三张（9 张牌 · 三人各 3 选） <span class="tag">沿传牌方向追踪一张牌何时回到原玩家</span></h3>
        <div class="toolbar">
          <button type="button" class="btn btn-sm btn-ghost" data-act="p-reset">↺ 重置练习局</button>
          <button type="button" class="btn btn-sm btn-dark" data-act="p-step" ${Practice.index >= Practice.actions.length ? 'disabled' : ''}>▶ 单步</button>
          <button type="button" class="btn btn-sm" data-act="p-play">${Practice.playing ? '⏸ 暂停' : '⏩ 自动演完'}</button>
          <span class="small muted">进度 ${Practice.index}/${Practice.actions.length}</span>
          <span class="spacer"></span>
          <label class="small muted">追踪牌
            <select class="ui-select" data-change="p-track">${trackOptions}</select>
          </label>
        </div>
        <div class="banner ${trace.firstReturn ? 'ok' : 'info'}">
          <span class="banner-title">追踪 ${Practice.track}（原玩家 ${trace.originSeat}）</span>
          ${trace.firstReturn
            ? `它随余牌沿 ${trace.originSeat}→S2→S3→${trace.originSeat} 环传，在<strong>第 ${trace.firstReturn.afterHand} 手传递后（动作 seq ${trace.firstReturn.seq}）</strong>回到原玩家 ${trace.firstReturn.holder}；
               最终在第 9 手被 S3 选入私牌。${expTrace ? '独立预期计算同样得到 seq ' + expTrace.firstReturn.seq + ' / 第 ' + expTrace.firstReturn.afterHand + ' 手。' : ''}`
            : '脚本结束时该牌尚未完成回归。'}
        </div>
      </div>

      <div class="tracker-layout">
        <div>
          <div class="panel-card">
            <h3>练习牌桌（随步进回放）</h3>
            <div class="board" style="grid-template-columns:1fr;grid-template-areas:'center';min-height:auto" data-context="practice">
              <div class="board-center">
                <div class="box-stage">
                  <div class="box-head"><span class="box-title">小牌盒 · 练习局</span>
                    <span class="pill ${s.box.status === 'open' ? 'ok' : 'warn'}">${s.box.status === 'open' ? '已开包' : '密封'}</span>
                    <span class="pill ${s.box.holder.toLowerCase()}">持盒 ${esc(seatName(s.box.holder))}</span>
                    <span class="pill dim">盒余 ${s.box.cards.length}</span>
                  </div>
                  ${view.box.cards ? `<div class="box-cards">${view.box.cards.map((id) => cardHTML(s, id, { size: 'tiny' })).join('')}</div>`
                    : `<div class="lane-cards">${Array.from({ length: Math.min(s.box.cards.length, 9) }).map(() => backHTML('tiny')).join('')}</div>`}
                </div>
                ${directionStripHTML()}
              </div>
            </div>
            <div class="grid-2" style="margin-top:14px;grid-template-columns:repeat(3,1fr)">${roster}</div>
            <div style="margin-top:14px">${conservationHTML(s)}</div>
          </div>

          <div class="panel-card">
            <h3>每手剩余牌数预期表 <span class="tag">tests/compute-expected.cjs 独立另算 · 引擎实际台账逐行匹配（断言 #16）</span></h3>
            <div class="table-wrap"><table class="data">
              <thead><tr><th class="num">手</th><th class="num">步序</th><th>所属玩家</th><th>选取牌</th><th class="num">传递后盒余</th><th>余牌所属</th><th>公开时点</th><th>核对</th></tr></thead>
              <tbody>${handRows}</tbody>
            </table></div>
          </div>
        </div>

        <div class="panel-card">
          <h3>${Practice.track} 环传轨迹 <span class="tag">金色=回到原玩家</span></h3>
          <ul class="timeline">${timelineItems}</ul>
        </div>
      </div>`;
  }

  /* ================================================================== */
  /* ⑤ 台账与断言                                                        */
  /* ================================================================== */
  const Ledger = { key: 'canonical', checks: null, ran: false };

  function renderLedger() {
    const root = $('#tab-ledger');
    const key = Ledger.key;
    const picker = [
      ['canonical', '主参考局 12 张'],
      ['withdrawBeforeOpen', '撤牌A · 开包前'],
      ['withdrawAfterView', '撤牌B · 查看私牌后'],
      ['practiceThree', '练习局 9 张'],
      ['ringReverse', '环传A · 即时换向'],
      ['ringReverseHold', '环传B · 延后换向'],
      ['concurrentLastTwo', '并发实验']
    ].map(([k, label]) => `<button type="button" class="btn btn-sm ${k === key ? '' : 'btn-ghost'}" data-act="l-key" data-key="${k}">${label}</button>`).join('');

    let body = '';
    if (key === 'concurrentLastTwo') {
      const cmp = DB.Lab.compare(App.input.scenarios.concurrentLastTwo);
      body = `<div class="banner info">并发协议比对请见「③ 并发换选实验」页的矩阵与实时演练；这里给出汇总。</div>
        <div class="table-wrap"><table class="data"><thead><tr><th>协议</th><th class="num">交错数</th><th class="num">安全交错</th><th class="num">双取交错</th><th>结论</th></tr></thead><tbody>
        ${Object.keys(cmp.summary).map((k) => { const x = cmp.summary[k]; return `<tr class="${x.badSchedules ? 'row-reject' : ''}"><td>${esc(k)}</td><td class="num">${x.schedules}</td><td class="num">${x.schedules - x.badSchedules}</td><td class="num">${x.doubleTakeSchedules}</td><td>${x.badSchedules ? '<span class="pill bad">存在同牌双取</span>' : '<span class="pill ok">全程守恒</span>'}</td></tr>`; }).join('')}
        </tbody></table></div>`;
    } else if (key === 'withdrawAfterView') {
      const wv = App.input.scenarios.withdrawAfterView;
      const base = DB.replay(specFor('withdrawAfterView'), wv.actions);
      const be = App.builtin ? App.expected.scenarios.withdrawAfterView.base.ledger : null;
      body = `<h4 style="color:var(--gold-bright);margin:6px 0">基线（含被拒绝的撤牌）</h4>${ledgerTableHTML(base.state.ledger, be, { maxHeight: '260px' })}`;
      Object.keys(wv.branches).forEach((bk) => {
        const g = DB.createGame(specFor('withdrawAfterView'));
        wv.actions.forEach((a) => DB.dispatch(g, a));
        const tail = wv.branches[bk].actions.map((a) => DB.dispatch(g, a));
        const rows = g.ledger.slice(wv.actions.length);
        const ee = App.builtin ? App.expected.scenarios.withdrawAfterView.branches[bk].ledger : null;
        body += `<h4 style="color:var(--gold-bright);margin:14px 0 6px">分支：${esc(wv.branches[bk].title)}</h4>${ledgerTableHTML(rows, ee, { maxHeight: '220px' })}
          <div class="small muted">分支终点守恒：${DB.partition(g).ok ? '✓' : '✗'}；盒 ${g.box.cards.length}；私牌 S1=${g.hands.S1.length} S2=${g.hands.S2.length} S3=${g.hands.S3.length}</div>`;
      });
    } else {
      const isRing = key === 'ringReverse' || key === 'ringReverseHold';
      const sc = App.input.scenarios[key];
      const rep = DB.replay(specFor(key), sc.actions);
      const expRows = App.builtin
        ? (isRing
          ? ((App.expected.ringExtras && App.expected.ringExtras.scenarios[key] && App.expected.ringExtras.scenarios[key].ledger) || null)
          : (App.expected.scenarios[key] && App.expected.scenarios[key].ledger) || null)
        : null;
      body = ledgerTableHTML(rep.state.ledger, expRows, { maxHeight: '520px', ringColumn: isRing });
      const p = DB.partition(rep.state);
      body += `<div style="margin-top:10px">${conservationHTML(rep.state)}</div>`;
      if (isRing) body += `<div class="small muted" style="margin-top:6px">环传台账含「环序 / 收件」列：换向行与弃传行高亮；逐行与独立计算器（tests/compute-expected.cjs → expected.ringExtras）对账，verifyAll 第 7 段共 10 条检查覆盖。</div>`;
    }

    const checksHTML = Ledger.checks ? `
      <div class="banner ${Ledger.checks.ok ? 'ok' : 'bad'}"><span class="banner-title">浏览器内断言内核：${Ledger.checks.passed} 通过 / ${Ledger.checks.failedCount} 失败</span>
      与 <code>node tests/assertions.cjs</code> 使用同一份 <code>DraftBox.verifyAll</code> 和同一份内嵌预期值。</div>
      <div class="check-list">${Ledger.checks.checks.map((c, i) => `<div class="check-item ${c.ok ? 'pass' : 'fail'}">
        <span class="ck">${c.ok ? 'PASS' : 'FAIL'}</span><span>${esc(c.name)}${c.detail ? `<span class="cd">${esc(c.detail)}</span>` : ''}</span></div>`).join('')}</div>`
      : '<div class="banner info">点击右侧按钮在浏览器内运行全部断言（无需 Node）。</div>';

    const actual = window.DRAFT_ACTUAL_OUTPUT || '（未内嵌：请运行 node tests/assertions.cjs > tests/actual-output.txt，再执行 node tests/build.cjs）';

    root.innerHTML = `
      <div class="panel-card">
        <h3>每手剩余牌数 · 全量台账与预期核对</h3>
        <div class="scenario-picker">${picker}</div>
        ${body}
      </div>
      <div class="grid-2-narrow">
        <div class="panel-card">
          <h3>可执行断言 <span class="tag">Node 套件 + 浏览器同一内核</span></h3>
          <div class="toolbar">
            <button type="button" class="btn btn-sm btn-dark" data-act="l-run-checks">▶ 在浏览器内运行断言</button>
            <code>node tests/assertions.cjs</code>
            <code>node tests/compute-expected.cjs</code>
          </div>
          ${checksHTML}
        </div>
        <div class="panel-card">
          <h3>实际输出存档 <span class="tag">tests/actual-output.txt</span></h3>
          <pre class="actual-out">${esc(actual)}</pre>
        </div>
      </div>`;
  }

  function runBrowserChecks() {
    Ledger.checks = DB.verifyAll(App.input, App.expected || { scenarios: {}, concurrent: {} });
    Ledger.ran = true;
    renderLedger();
    toast(Ledger.checks.ok ? '浏览器断言全部通过：' + Ledger.checks.passed + ' 项' : '存在失败断言：' + Ledger.checks.failedCount, Ledger.checks.ok ? 'ok' : 'bad');
  }

  /* ================================================================== */
  /* ⑥ 换向·弃传实验室（RingLab 报告 + 信息边界流向/来源）                 */
  /* ================================================================== */
  const Ring = {
    render() { renderRing(); }
  };

  function ringChecksHTML(report) {
    return `<div class="check-list ring-checks">${report.checks.map((c, i) => `<div class="check-item ${c.ok ? 'pass' : 'fail'}">
      <span class="ck">${c.ok ? 'PASS' : 'FAIL'}</span>
      <span><strong>${i + 1}. ${esc(c.name)}</strong>${c.detail ? `<span class="cd">${esc(c.detail)}</span>` : ''}</span>
    </div>`).join('')}</div>`;
  }

  function ringABHTML(ab) {
    const rows = ab.handCountOff.map((o, i) => {
      const on = ab.handCountOn[i] || {};
      const d = ab.handDiff[i] || {};
      return `<tr>
        <td class="num"><strong>#${o.handNo}</strong></td>
        <td><span class="pill ${o.seat.toLowerCase()}">${o.seat}</span> → <span class="pill ${String(o.to).toLowerCase()}">${o.to}</span>
          <span class="small">${o.outcome === 'discarded' ? '弃' : '留'}</span></td>
        <td class="num">${o.boxRemaining}</td>
        <td><span class="pill ${on.seat ? on.seat.toLowerCase() : 'dim'}">${on.seat || '—'}</span> → <span class="pill ${on.to ? on.to.toLowerCase() : 'dim'}">${on.to || '—'}</span>
          <span class="small">${on.outcome === 'discarded' ? '弃传 R04' : '留'}</span>${on.skip ? ` <b class="ring-skip">跳${on.skip}</b>` : ''}${on.rerouted ? ' <span class="pill warn">改派</span>' : ''}</td>
        <td class="num"><strong>${on.boxRemaining}</strong></td>
        <td>${d.boxSame ? '<span class="match-yes">相同</span>' : '<span class="match-no">不同</span>'}</td>
        <td>${d.flowChanged ? '<span class="pill info">改变</span>' : '<span class="pill dim">一致</span>'}</td>
      </tr>`;
    }).join('');
    const gates = ab.gates.map((g) => `<span class="pill ${!g.ok && g.code === DB.RING_EXTRAS_DISABLED_CODE && g.stateUnchanged ? 'ok' : 'bad'}">
      ${esc(g.op)}：${g.code || 'ok'}${g.stateUnchanged ? ' · 状态不变' : ''}</span>`).join('');
    const finChips = (f) => `S1=${f.private.S1}${f.privateIds ? '[' + f.privateIds.S1.join(',') + ']' : ''}，S2=${f.private.S2}${f.privateIds ? '[' + f.privateIds.S2.join(',') + ']' : ''}，S3=${f.private.S3}${f.privateIds ? '[' + f.privateIds.S3.join(',') + ']' : ''}，公共=${f.public}${f.publicIds && f.publicIds.length ? '[' + f.publicIds.join(',') + ']' : ''}，盒=${f.box}`;
    return `
      <div class="toolbar">${gates}</div>
      <div class="table-wrap"><table class="data">
        <thead><tr><th class="num">手</th><th>关闭新能力：席位 → 收件（结局）</th><th class="num">盒余</th>
        <th>启用新能力：席位 → 收件（结局/跳席/改派）</th><th class="num">盒余</th><th>盒余</th><th>流向</th></tr></thead>
        <tbody>${rows}</tbody></table></div>
      <div class="small muted" style="margin-top:8px">关闭终态：${esc(finChips(ab.offFinal))}</div>
      <div class="small" style="margin-top:4px;color:var(--gold-bright)">启用终态：${esc(finChips(ab.onFinal))}</div>`;
  }

  function ringPoliciesHTML(pol) {
    const b = pol.boundary;
    const boundary = `
      <div class="lane-grid">
        <div class="lane lane-a">
          <h3>策略 A · immediate：按换向后席位重排待传牌</h3>
          <div class="lane-sub">换向动作 seq${b.immediateReverseRow.seq}：持盒后 <strong>${b.immediateReverseRow.holderBefore} → ${b.immediateReverseRow.holderAfter}</strong>，环序立即变为 ${ringShort(b.immediateReverseRow.directionAfter)}。</div>
          <div>在途改派：${b.immediateReroute.length ? b.immediateReroute.map((r) => `<span class="pill warn">第${r.handNo}手 ${r.cardId}：${r.oldTo} → ${r.newTo}</span>`).join(' ') : '<span class="muted">无</span>'}</div>
          <div class="small muted">换向点时第 2 手 R02 的密封包原在 S3（S3 未开包），引擎按新环 D1（S1→S3→S2）从送牌席 S2 重算：S2 在 D1 的下家是 S1，故改派 S1，并保留 originalSentTo/reroute 审计。</div>
        </div>
        <div class="lane lane-b">
          <h3>策略 B · deferred：保留原传递轮次直至交接</h3>
          <div class="lane-sub">换向动作 seq${b.deferredReverseRow.seq}：持盒后仍为 <strong>${b.deferredReverseRow.holderAfter}</strong>，台账 directionAfter 仍为 ${ringShort(b.deferredReverseRow.directionAfter)}，新环仅暂存 stagedRing。</div>
          <div>${b.deferredStaged ? '<span class="pill ok">S3 openPack 完成交接时提交 D1（S1→S3→S2）</span>' : '<span class="pill bad">未捕获开包提交</span>'}</div>
          <div class="small muted">第 7 步 S3 开包（交接完成）才翻转环序；此后第 3 手由 S3 在新环下 skip=1 重算到 S1。两种策略每手盒余序列完全相同（8..0），差异只在收件流向与最终私牌分布。</div>
        </div>
      </div>`;
    const rows = pol.flowDiff.map((f) => `<tr class="${f.flowSame ? '' : 'row-reverse'}">
      <td class="num"><strong>#${f.handNo}</strong></td>
      <td>${f.immediate.seat} 选 ${f.immediate.cardId} · ${f.immediate.seat}→${f.immediate.to}${f.immediate.skip ? ' 跳' + f.immediate.skip : ''}${f.immediate.outcome === 'discarded' ? ' · 弃传' : ''}${f.immediate.rerouted ? ' · <span class="pill warn">改派</span>' : ''}</td>
      <td class="num">${f.immediate.boxRemaining}</td>
      <td>${f.deferred.seat} 选 ${f.deferred.cardId} · ${f.deferred.seat}→${f.deferred.to}${f.deferred.skip ? ' 跳' + f.deferred.skip : ''}${f.deferred.outcome === 'discarded' ? ' · 弃传' : ''}${f.deferred.rerouted ? ' · <span class="pill warn">改派</span>' : ''}</td>
      <td class="num">${f.deferred.boxRemaining}</td>
      <td>${f.boxCountSame ? '<span class="match-yes">✓</span>' : '<span class="match-no">✗</span>'}</td>
      <td>${f.flowSame ? '<span class="pill dim">同流向</span>' : '<span class="pill info">不同流向</span>'}</td>
    </tr>`).join('');
    return boundary + `<div class="table-wrap" style="margin-top:12px"><table class="data">
      <thead><tr><th class="num">手</th><th>策略 A（immediate）取牌与流向</th><th class="num">盒余</th>
      <th>策略 B（deferred）取牌与流向</th><th class="num">盒余</th><th>盒余同</th><th>流向</th></tr></thead>
      <tbody>${rows}</tbody></table></div>`;
  }

  function ringMatrixHTML(matrix) {
    return `<div class="ring-matrix">${matrix.map((r) => `<div class="ring-cell-card ${r.recipient ? '' : 'bad'}">
      <div class="rm-ring">${esc(r.ring)}</div>
      <div class="rm-order mono">${r.order.join(' → ')}</div>
      <div class="rm-q">${r.seat} · skip=${r.skip}（前进 ${r.steps} 步）${r.skipped ? ' · 跳过 ' + r.skipped : ''}</div>
      <div class="rm-to">→ ${r.recipient}</div>
    </div>`).join('')}</div>`;
  }

  function ringSwapHTML(swaps) {
    return swaps.map((s, i) => `<div class="panel-card" style="margin-bottom:12px;background:rgba(0,0,0,.22)">
      <h4 style="color:var(--gold-bright);font-size:14px;margin-bottom:4px">配对 ${i + 1}：${esc(s.name)}
        <span class="pill ${s.ok ? 'ok' : 'bad'}">${s.ok ? '终点/盒余/权追溯全闭合' : '存在差异'}</span></h4>
      <div class="small muted" style="margin-bottom:8px">${esc(s.description)}</div>
      <div class="lane-grid">
        ${[['A', s.a], ['B', s.b]].map(([tag, side]) => `<div class="lane ${tag === 'A' ? 'lane-a' : 'lane-b'}">
          <h4>方案 ${tag}：${esc(side.label)}</h4>
          <div class="small">权追溯（每个提交行动者=持盒权方）：${side.rightsTraceOk ? '<span class="match-yes">✓ 全部成立</span>' : '<span class="match-no">✗</span>'}；逐动作守恒：${side.everyStepConserved ? '✓' : '✗'}</div>
          <div class="small mono" style="margin-top:4px">S1=[${side.final.privateIds.S1.join(',') || '—'}] S2=[${side.final.privateIds.S2.join(',') || '—'}] S3=[${side.final.privateIds.S3.join(',') || '—'}]</div>
          <div class="small mono">盒余 ${side.final.box} 张：[${side.final.boxIds.join(',')}]，持盒 ${side.final.holder}</div>
          <div class="small">每手盒余序列：${side.perHand.map((h) => h.boxRemaining).join(' → ')}</div>
          ${side.perHand.some((h) => h.rerouted) ? `<div class="small" style="color:var(--warn)">改派审计：${side.perHand.filter((h) => h.rerouted).map((h) => '#' + h.handNo + ' ' + h.originalSentTo + '→' + h.to).join('；')}</div>` : ''}
        </div>`).join('')}
      </div>
      <div class="toolbar" style="margin-bottom:0">
        <span class="pill ${s.endStatesEqual ? 'ok' : 'bad'}">终点身份分区相等：${s.endStatesEqual}</span>
        <span class="pill ${s.handCountSequencesEqual ? 'ok' : 'bad'}">每手盒余序列相等：${s.handCountSequencesEqual}</span>
        <span class="pill ${s.traceabilityOk ? 'ok' : 'bad'}">剩余牌数可追溯至取得行动权的一方：${s.traceabilityOk}</span>
      </div>
    </div>`).join('');
  }

  function renderRing() {
    const root = $('#tab-ring');
    let report;
    try {
      report = DB.RingLab.buildReport(App.input);
    } catch (e) {
      root.innerHTML = `<div class="panel-card"><div class="banner bad"><span class="banner-title">当前输入无法构建环传实验室</span>${esc(e && e.message || String(e))}。请点击顶栏「载入参考输入」选择项目自带的 data/reference-input.json（含 ringReverse / ringExtrasLab）。</div></div>`;
      return;
    }
    const archived = window.DRAFT_RING_RESULTS || null;
    const viewer = App.view === 'REFEREE' ? null : App.view;

    let flowHTML = '';
    try {
      const sc = App.input.scenarios.ringReverse;
      const spec = Object.assign({}, App.input, sc, { seats: App.input.seats }, { ringExtras: true, reverseMode: 'immediate' });
      const { state } = DB.replay(spec, sc.actions);
      const flow = DB.publicFlow(state, viewer);
      const flowRows = flow.map((f) => `<tr class="${f.kind === 'reroute' ? 'row-reverse' : f.outcome === 'discarded' ? 'row-discard' : ''}">
        <td class="num">${f.seq}</td>
        <td>${f.kind === 'reroute' ? '<span class="pill warn">改派</span>' : '传递'}</td>
        <td class="num">${f.handNo || '—'}</td>
        <td class="mono">${f.from} → ${f.to}${f.kind === 'reroute' && f.oldTo ? `（原 ${f.oldTo}）` : ''}</td>
        <td class="num">${f.skip || 0}</td>
        <td class="mono small">${ringShort(f.direction)}</td>
        <td>${f.outcome === 'discarded' ? '<span class="pill bad">弃传</span>' : '<span class="pill ok">留私牌</span>'}</td>
        <td class="mono">${f.cardId ? esc(f.cardId) : '<span class="muted">' + (viewer ? '身份按席位视图遮蔽' : '—') + '</span>'}</td>
      </tr>`).join('');
      flowHTML = `<div class="table-wrap" style="max-height:360px"><table class="data">
        <thead><tr><th class="num">步</th><th>类型</th><th class="num">手</th><th>公开流向（不依赖未选手牌身份）</th><th class="num">跳席</th><th>当时环序</th><th>结局</th><th>牌张身份</th></tr></thead>
        <tbody>${flowRows}</tbody></table></div>
        <div class="small muted" style="margin-top:6px">当前视图：${App.view === 'REFEREE' ? '裁判·全桌（最后一列给身份）' : App.view + ' 席位视图（牌张身份列遮蔽，路线/计数/结局照常公开）'}</div>
        <h4 style="color:var(--gold-bright);margin:14px 0 6px">匿名牌堆来源链（同一运行）</h4>
        ${provenanceChainHTML(state, viewer)}`;
    } catch (e) {
      flowHTML = `<div class="banner warn">流向视图构建失败：${esc(e && e.message || String(e))}</div>`;
    }

    const lt = report.lastTwo;
    root.innerHTML = `
      <div class="panel-card">
        <h3>⑥ 轮次换向 · 弃传 · 跳席 对照实验室
          <span class="tag">引擎 RingLab 实时计算；Node 侧 <code>npm run ring</code> 产出 tests/ring-extras-results.json</span>
          <span class="spacer"></span>
          <button type="button" class="btn btn-sm btn-dark" data-act="r-go-table" data-key="ringReverse">在牌桌操作剧本 A</button>
          <button type="button" class="btn btn-sm btn-dark" data-act="r-go-table" data-key="ringReverseHold">在牌桌操作剧本 B</button>
          <button type="button" class="btn btn-sm btn-ghost" data-act="r-refresh">↻ 重新计算</button>
        </h3>
        <div class="banner ${report.summary.ok ? 'ok' : 'bad'}">
          <span class="banner-title">验收汇总：${report.summary.passed} / ${report.summary.total} 项通过${report.summary.ok ? ' —— 全部满足任务验收点' : ' —— 存在失败项'}</span>
          引擎 v${esc(report.engineVersion)}；结果产物 <code>tests/ring-extras-results.json</code>${archived ? `；浏览器内嵌存档 ${archived.summary.passed}/${archived.summary.total}（recordedAt ${esc(archived.recordedAt || '—')}）` : '；未内嵌存档（运行 npm run ring 与 npm run build）'}。
        </div>
        ${ringChecksHTML(report)}
      </div>

      <div class="panel-card">
        <h3>① 反向传牌 + 跳过一席：收件环重算矩阵（12 格）</h3>
        ${ringMatrixHTML(report.skipMatrix)}
      </div>

      <div class="panel-card">
        <h3>② 两种换向语义在换向点的表现：A 即时重排 vs B 保留原轮次至交接</h3>
        ${ringPoliciesHTML(report.policies)}
      </div>

      <div class="panel-card">
        <h3>③ A/B 开关对照：关闭新能力 vs 同一输入启用它（按手号复查每手剩余牌数）</h3>
        ${ringABHTML(report.abToggle)}
      </div>

      <div class="panel-card">
        <h3>④ 逐手公开流向与匿名牌堆来源（信息边界）</h3>
        ${flowHTML}
      </div>

      <div class="panel-card">
        <h3>⑤ 交换行动先后：每手剩余牌数追溯至取得行动权的一方</h3>
        ${ringSwapHTML(report.orderSwap)}
      </div>

      <div class="panel-card">
        <h3>⑥ 最后两席同时改选：牌张身份全桌守恒证书</h3>
        <div class="banner ${lt.productionConservationOk ? 'ok' : 'bad'}"><span class="banner-title">${esc(lt.certificate)}</span></div>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>协议</th><th class="num">交错数</th><th class="num">坏交错</th><th class="num">双取交错</th><th>结论</th></tr></thead>
          <tbody>
            ${[['locked-handoff（锁定交接）', lt.lockedHandoff], ['revocable-safe（安全可撤销预约）', lt.revocableSafe], ['revocable-naive（朴素预约·反面）', lt.revocableNaive]].map(([label, x]) => `<tr class="${x.badSchedules ? 'row-reject' : ''}">
              <td>${label}</td><td class="num">${x.schedules}</td><td class="num">${x.badSchedules}</td><td class="num">${x.doubleTakeSchedules}</td>
              <td>${x.badSchedules ? '<span class="pill bad">复现事故</span>' : '<span class="pill ok">全交错守恒</span>'}</td></tr>`).join('')}
          </tbody></table></div>
        <div class="small muted" style="margin-top:8px">该证书由既有并发实验室 Lab.compare 对 ${esc(lt.scenario)}（目标 ${esc(lt.target)}，最后两席 ${lt.lastTwo.join(' 与 ')}）枚举全部交错得到，并作为第 15 项环传总验收的一部分记入结果 JSON。</div>
      </div>`;
  }

  /* ---------------- 参考输入加载 / 导出 / 存档 ---------------- */
  function exportRoundOrder() {
    Table.init();
    const s = Table.state;
    const p = DB.partition(s);
    const artifact = {
      artifact: 'draft-ring-box/round-order',
      exportedAt: new Date().toISOString(),
      scenarioKey: Table.key,
      direction: App.input.ring || 'S1→S2→S3→S1',
      seats: App.input.seats,
      boxAtExport: { cards: s.box.cards.slice(), holder: s.box.holder, status: s.box.status, round: s.box.round },
      privateLists: { S1: s.hands.S1.slice(), S2: s.hands.S2.slice(), S3: s.hands.S3.slice() },
      handRecords: s.handRecords,
      ledger: s.ledger,
      events: s.events,
      conservation: p
    };
    const blob = new Blob([JSON.stringify(artifact, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'round-order-' + Table.key + '-' + Date.now() + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast('本轮次序已存入下载的 round-order JSON（含台账与守恒）', 'ok');
  }

  function loadReferenceFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (!data.scenarios || !data.seats) throw new Error('缺少 scenarios/seats 字段');
        App.input = data;
        const sameBuiltin = JSON.stringify(data) === JSON.stringify(BUILTIN_INPUT);
        App.builtin = sameBuiltin;
        App.expected = sameBuiltin ? BUILTIN_EXPECTED : null;
        if (!data.scenarios[Table.key]) Table.key = 'canonical';
        Table.state = null; Table.init();
        Withdraw.A = null; Withdraw.B = null; Withdraw.init();
        Concurrent.compare = null; Concurrent.runner = null; Concurrent.init();
        Practice.state = null; Practice.init();
        Ledger.checks = null;
        renderActiveTab();
        toast('已载入参考输入：' + (data.name || file.name) + (sameBuiltin ? '（与内置一致）' : '（自定义；断言页将运行规则/守恒自检）'), 'ok');
      } catch (e) {
        toast('参考输入解析失败：' + e.message, 'bad');
      }
    };
    reader.readAsText(file);
  }

  function showSaveBannerIfAny() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch (e) { saved = null; }
    const banner = $('#save-banner');
    if (!saved || !saved.state || !(saved.ledgerRows > 0)) { banner.classList.add('hidden'); return; }
    banner.classList.remove('hidden');
    banner.innerHTML = `<span>📦 本地小牌盒中存有上一轮次序（${esc(saved.key || 'canonical')}，${saved.ledgerRows || saved.state.ledger.length} 条台账，保存于 ${esc(saved.savedAt || '未知时间')}）。</span>
      <button type="button" class="btn btn-sm btn-dark" data-act="save-continue">继续该轮</button>
      <button type="button" class="btn btn-sm btn-ghost" data-act="save-discard">丢弃存档</button>`;
  }
  function continueSave() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch (e) { return; }
    if (!saved || !saved.state) return;
    const spec = specFor(saved.key) || specFor('canonical');
    const s = DB.createGame(spec);
    const plain = Object.assign({}, saved.state);
    delete plain.cardIndex;
    Object.assign(s, plain);
    s.cardIndex = new Map((spec.cards || []).map((c) => [c.id, c]));
    Table.state = s;
    Table.replay = { actions: spec.actions.slice(), index: Math.min(saved.replayIndex || 0, spec.actions.length), timer: null, playing: false };
    $('#save-banner').classList.add('hidden');
    switchTab('table');
    renderTable();
    toast('已恢复本地存下的本轮次序', 'ok');
  }

  /* ---------------- 标签页与全局事件 ---------------- */
  function renderActiveTab() {
    if (App.tab === 'table') renderTable();
    else if (App.tab === 'withdraw') renderWithdraw();
    else if (App.tab === 'concurrent') renderConcurrent();
    else if (App.tab === 'practice') renderPractice();
    else if (App.tab === 'ledger') renderLedger();
    else if (App.tab === 'ring') renderRing();
  }
  function switchTab(key) {
    App.tab = key;
    $$('.tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === key));
    ['table', 'withdraw', 'concurrent', 'practice', 'ledger', 'ring'].forEach((k) => {
      const panel = $('#tab-' + k);
      panel.classList.toggle('active', k === key);
      panel.hidden = k !== key;
    });
    renderActiveTab();
    if (key === 'ledger' && !Ledger.ran) runBrowserChecks();
  }

  document.addEventListener('click', (e) => {
    const cardBtn = e.target.closest('[data-card]');
    if (cardBtn) {
      const ctx = cardBtn.closest('[data-context]');
      const context = ctx ? ctx.dataset.context : '';
      const id = cardBtn.dataset.card;
      if (context === 'table') Table.onCard(id);
      return;
    }
    const actEl = e.target.closest('[data-act]');
    if (!actEl) return;
    const act = actEl.dataset.act;
    if (act === 'save-continue') { continueSave(); return; }
    if (act === 'save-discard') { try { localStorage.removeItem(SAVE_KEY); } catch (err) {} $('#save-banner').classList.add('hidden'); toast('已丢弃本地存档'); return; }
    if (act === 'l-key') { Ledger.key = actEl.dataset.key; renderLedger(); return; }
    if (act === 'l-run-checks') { runBrowserChecks(); return; }
    if (act === 'c-proto') { Concurrent.setProto(actEl.dataset.proto); return; }
    if (act === 'c-step') { Concurrent.step(); return; }
    if (act === 'c-play') { Concurrent.togglePlay(); return; }
    if (act === 'c-reset') { Concurrent.resetLive(); return; }
    if (act === 'p-reset') { Practice.reset(); return; }
    if (act === 'p-step') { Practice.step(); return; }
    if (act === 'p-play') { Practice.togglePlay(); return; }
    if (act === 'wa-checkpoint') { Withdraw.runACheckpoint(); return; }
    if (act === 'wa-withdraw') { Withdraw.withdrawA(); return; }
    if (act === 'wa-reset') { Withdraw.resetA(); return; }
    if (act === 'wa-quick-pick') { Withdraw.quickPickA(); return; }
    if (act === 'wb-checkpoint') { Withdraw.runBCheckpoint(); return; }
    if (act === 'wb-withdraw') { Withdraw.withdrawB(); return; }
    if (act === 'wb-lock-only') { Withdraw.lockB(); return; }
    if (act === 'wb-branch-lock') { Withdraw.branchBLock(); return; }
    if (act === 'wb-branch-redeal') { Withdraw.branchBRedeal(); return; }
    if (act === 'r-refresh') { renderRing(); toast('环传实验室已按当前输入重新计算', 'ok'); return; }
    if (act === 'r-go-table') { Table.setScenario(actEl.dataset.key || 'ringReverse'); switchTab('table'); return; }
    Table.act(act, actEl);
  });

  document.addEventListener('change', (e) => {
    const sel = e.target.closest('[data-change]');
    if (!sel) return;
    const dc = sel.dataset.change;
    if (dc === 't-scenario') { Table.setScenario(sel.value); return; }
    if (dc === 't-extras') { Table.applyExtrasToggle(sel.checked); return; }
    if (dc === 't-reverse-mode') {
      Table.reverseMode = sel.value === 'deferred' ? 'deferred' : 'immediate';
      if (Table.state && Table.state.options) Table.state.options.reverseMode = Table.reverseMode;
      renderTable(); return;
    }
    if (dc === 't-skip') { Table.skip = Number(sel.value) === 1 ? 1 : 0; renderTable(); return; }
    if (dc === 't-withdraw-seat') Table.withdrawSeat = sel.value;
    if (dc === 'p-track') Practice.setTrack(sel.value);
  });

  $$('.tab').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));
  $$('.vs-btn[data-view]').forEach((b) => b.addEventListener('click', () => {
    App.view = b.dataset.view;
    $$('.vs-btn[data-view]').forEach((x) => x.classList.toggle('active', x === b));
    renderActiveTab();
  }));
  $('#btn-load-input').addEventListener('click', () => $('#file-input').click());
  $('#file-input').addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) loadReferenceFile(f);
    e.target.value = '';
  });
  $('#btn-export-order').addEventListener('click', exportRoundOrder);
  $('#btn-clear-save').addEventListener('click', () => {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
    $('#save-banner').classList.add('hidden');
    toast('已清除本地小牌盒存档');
  });

  /* ---------------- 启动 ---------------- */
  Table.init();
  renderTable();
  showSaveBannerIfAny();
  // 首次进入断言页时自动跑一次（switchTab 内处理）；此处预生成并发比对
  Concurrent.init();
})();
