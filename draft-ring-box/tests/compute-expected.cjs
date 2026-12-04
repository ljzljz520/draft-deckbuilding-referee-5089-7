#!/usr/bin/env node
/*
 * compute-expected.cjs —— 三人环传小牌盒「每手剩余牌数预期值」独立计算
 *
 * 本脚本刻意不加载 assets/engine.js：它只读取 data/reference-input.json，
 * 用一份最小的计数台账（盒内张数 / 三席私牌张数 / 公开区张数 / 持盒席）
 * 逐动作算术推导，并自带一份并发交错枚举器。
 * 产物 data/reference-expected.json 供 tests/assertions.cjs 与引擎实际输出比对。
 *
 * 运行：node tests/compute-expected.cjs
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const INPUT_PATH = path.join(ROOT, 'data', 'reference-input.json');
const OUTPUT_PATH = path.join(ROOT, 'data', 'reference-expected.json');

const input = JSON.parse(fs.readFileSync(INPUT_PATH, 'utf8'));
const NEXT = { S1: 'S2', S2: 'S3', S3: 'S1' };
const SEATS = ['S1', 'S2', 'S3'];
const REJECT_CODE = 'WITHDRAW_CONTENT_VIEWED';

/* ---------------- 最小计数状态机（独立实现） ---------------- */

function newCountState(sc) {
  return {
    box: (sc.initialBox || []).slice(),
    holder: sc.holder || 'S1',
    status: 'open',
    round: 1,
    priv: { S1: [], S2: [], S3: [] },
    viewed: { S1: false, S2: false, S3: false },
    records: [],
    pending: null
  };
}

function countsSnap(s) {
  return {
    private: { S1: s.priv.S1.length, S2: s.priv.S2.length, S3: s.priv.S3.length },
    public: 0,
    pendingCount: s.pending ? 1 : 0
  };
}

/** 对单个动作做计数推导，返回与引擎台账同构的一行。 */
function applyCount(s, act, seq) {
  const op = act.op || act.type;
  const seat = act.seat || null;
  const card = act.card || act.cardId || null;
  const boxBefore = s.box.length;
  const holderBefore = s.holder;
  const statusBefore = s.status;
  let handNo = act.handNo != null ? act.handNo : null;
  let rowCard = card;
  let ok = true;
  let code = null;

  if (op === 'select') {
    const i = s.box.indexOf(card);
    if (i >= 0) s.box.splice(i, 1);
    s.pending = { seat, card, boxIndex: i };
  } else if (op === 'cancelSelect') {
    if (s.pending) { s.box.push(s.pending.card); s.pending = null; }
  } else if (op === 'pass') {
    const p = s.pending;
    const no = s.records.length + 1;
    handNo = no;
    rowCard = p.card;
    s.priv[p.seat].push(p.card);
    s.records.push({
      no, seat: p.seat, card: p.card, sentTo: NEXT[p.seat],
      openedByNext: false, privateSeen: !!s.viewed[p.seat],
      withdrawn: false, locked: false, round: s.round
    });
    s.pending = null;
    s.holder = NEXT[p.seat];
    s.status = 'sealed';
  } else if (op === 'openPack') {
    s.status = 'open';
    const rec = s.records.filter((r) => r.sentTo === seat && !r.withdrawn).pop();
    if (rec) rec.openedByNext = true;
  } else if (op === 'viewPrivate') {
    s.viewed[seat] = true;
    s.records.forEach((r) => { if (r.seat === seat && !r.withdrawn) r.privateSeen = true; });
  } else if (op === 'withdraw') {
    const rec = s.records.filter((r) => r.seat === seat && !r.withdrawn).pop();
    if (!rec) { ok = false; code = 'NO_SENT_PACK'; }
    else if (rec.locked) { ok = false; code = 'HAND_LOCKED'; handNo = rec.no; rowCard = rec.card; }
    else if (s.holder !== rec.sentTo || s.status !== 'sealed' || s.round !== rec.round) {
      ok = false; code = 'BOUNDARY_MOVED'; handNo = rec.no; rowCard = rec.card;
    } else if (rec.openedByNext || rec.privateSeen) {
      ok = false; code = REJECT_CODE; handNo = rec.no; rowCard = rec.card;
    } else {
      const arr = s.priv[seat];
      const hi = arr.indexOf(rec.card);
      if (hi >= 0) arr.splice(hi, 1);
      s.box.push(rec.card); // 计数推导不关心复原位置
      rec.withdrawn = true;
      s.holder = seat;
      s.status = 'open';
      handNo = rec.no;
      rowCard = rec.card;
    }
  } else if (op === 'lockHand') {
    const rec = s.records.find((r) => r.no === act.handNo);
    if (rec) rec.locked = true;
  } else if (op === 'redeal') {
    s.round += 1;
    s.status = 'sealed'; // 余牌重排为新一包，张数不变
  }

  const snap = countsSnap(s);
  return {
    seq, op, seat, handNo, cardId: rowCard, ok, code,
    boxBefore, boxAfter: s.box.length,
    holderBefore, holderAfter: s.holder,
    boxStatusBefore: statusBefore, boxStatusAfter: s.status,
    private: snap.private, public: snap.public, pendingCount: snap.pendingCount
  };
}

function walk(sc, actions, seqBase) {
  const s = newCountState(sc);
  const rows = [];
  (actions || []).forEach((act, i) => {
    rows.push(applyCount(s, act, (seqBase || 0) + i + 1));
  });
  return { state: s, rows };
}

function finalSnapshot(s) {
  return {
    box: s.box.length,
    holder: s.holder,
    status: s.status,
    round: s.round,
    private: { S1: s.priv.S1.length, S2: s.priv.S2.length, S3: s.priv.S3.length },
    privateIds: { S1: s.priv.S1.slice(), S2: s.priv.S2.slice(), S3: s.priv.S3.slice() }
  };
}

/** 每手剩余牌数表：只取 pass 行，标注所属持盒玩家与公开时点。 */
function buildHandTable(sc, actions) {
  const s = newCountState(sc);
  const passEvents = [];
  actions.forEach((act, i) => {
    const seq = i + 1;
    const row = applyCount(s, act, seq);
    if ((act.op || act.type) === 'pass') {
      passEvents.push({
        handNo: row.handNo, passSeq: row.seq, seat: act.seat,
        cardId: row.cardId, boxRemaining: row.boxAfter, ownerAfter: row.holderAfter
      });
    }
  });
  return passEvents.map((pe) => {
    const rec = s.records.find((r) => r.no === pe.handNo);
    let publicAt = null;
    for (let j = pe.passSeq; j < actions.length; j++) {
      const a2 = actions[j];
      if ((a2.op || a2.type) === 'openPack' && a2.seat === pe.ownerAfter) {
        publicAt = { seq: j + 1, op: 'openPack', seat: a2.seat, label: '第 ' + (j + 1) + ' 步 ' + a2.seat + ' 开包' };
        break;
      }
    }
    const withdrawn = !!(rec && rec.withdrawn);
    return {
      handNo: pe.handNo,
      passSeq: pe.passSeq,
      seat: pe.seat,
      cardId: pe.cardId,
      boxRemaining: pe.boxRemaining,
      ownerAfter: pe.ownerAfter,
      ownerLabel: pe.ownerAfter + '（下家持盒）',
      sealedStatus: 'sealed',
      withdrawn,
      publicAt: withdrawn ? null : publicAt,
      publicAtLabel: withdrawn
        ? '该手已撤回，不产生公开'
        : (publicAt ? publicAt.label : '剧本结束时仍密封，尚未公开')
    };
  });
}

/* ---------------- 追踪牌独立轨迹 ---------------- */

function traceCard(sc, cardId) {
  const s = newCountState(sc);
  const origin = (sc.track && sc.track.originSeat) || sc.holder || 'S1';
  const path = [];
  let zone = 'box'; let holder = s.holder; let privateSeat = null;
  let firstReturn = null;
  let prevAtOrigin = true; // 开局盒在原玩家处
  (sc.actions || []).forEach((act, i) => {
    const seq = i + 1;
    const op = act.op || act.type;
    const card = act.card || act.cardId || null;
    applyCount(s, act, seq);
    if (op === 'select' && card === cardId) { zone = 'private'; privateSeat = act.seat; holder = null; }
    else if (op === 'pass' && zone === 'box') { holder = s.holder; }
    else if (op === 'withdraw') {
      const inPriv = SEATS.some((x) => s.priv[x].includes(cardId));
      zone = inPriv ? 'private' : 'box';
      if (zone === 'box') holder = s.holder;
      privateSeat = null;
    }
    else if (op === 'openPack' || op === 'redeal') { if (zone === 'box') holder = s.holder; }
    const atOrigin = zone === 'box' && holder === origin;
    const returned = atOrigin && !prevAtOrigin; // 从别处回到原玩家的跃迁
    if (returned && !firstReturn) {
      const handCount = sc.actions.slice(0, i + 1).filter((a) => (a.op || a.type) === 'pass').length;
      firstReturn = { seq, afterHand: handCount, holder: origin };
    }
    path.push({ seq, op, zone, holder: holder || null, privateSeat, atOrigin, returnedToOrigin: returned });
    prevAtOrigin = atOrigin;
  });
  return { cardId, originSeat: origin, firstReturn, path, finalPrivateSeat: privateSeat };
}

/* ---------------- 并发交错枚举（独立实现） ---------------- */

function mergeInterleavings(progA, progB) {
  const out = [];
  (function rec(i, j, acc) {
    if (i === progA.length && j === progB.length) { out.push(acc); return; }
    if (i < progA.length) rec(i + 1, j, acc.concat([progA[i]]));
    if (j < progB.length) rec(i, j + 1, acc.concat([progB[j]]));
  })(0, 0, []);
  return out;
}

function independentLabRun(schedule, protocol, cards, target) {
  const mode = protocol === 'revocable-naive' || protocol === 'naive' ? 'naive'
    : protocol === 'locked-handoff' || protocol === 'locked' ? 'locked' : 'safe';
  const owner = {}; const reservation = {}; const claims = [];
  let doubleTake = false;
  cards.forEach((c) => { owner[c] = null; reservation[c] = null; });
  for (const op of schedule) {
    const { kind, seat, card } = op;
    if (kind === 'reserve') {
      if (mode === 'naive') reservation[card] = seat;
      else if (!owner[card] && !reservation[card]) reservation[card] = seat;
    } else if (kind === 'revoke') {
      if (reservation[card] === seat) reservation[card] = null;
    } else if (kind === 'confirm') {
      if (mode === 'naive') {
        if (owner[card] && owner[card] !== seat) doubleTake = true;
        owner[card] = seat; reservation[card] = null;
        claims.push({ card, by: seat });
        if (claims.filter((c) => c.card === card).length > 1) doubleTake = true;
      } else if (reservation[card] === seat && !owner[card]) {
        owner[card] = seat; reservation[card] = null; claims.push({ card, by: seat });
      }
    } else if (kind === 'claim') {
      if (!owner[card] && !reservation[card]) { owner[card] = seat; claims.push({ card, by: seat }); }
    }
  }
  const claimCards = claims.map((c) => c.card);
  const dup = claimCards.filter((id, i) => claimCards.indexOf(id) !== i);
  const bad = doubleTake || dup.length > 0 || claims.length !== Object.keys(owner).filter((c) => owner[c]).length;
  const winners = {};
  if (owner[target]) winners[owner[target]] = (winners[owner[target]] || 0) + 1;
  return { bad, doubleTake, winners, claims };
}

function computeLab(cl) {
  const target = cl.target;
  const cards = cl.freezeCards;
  const S2 = cl.lastTwo[0], S3 = cl.lastTwo[1];
  const programs = {
    'locked-handoff': [
      [{ kind: 'claim', seat: S2, card: target }],
      [{ kind: 'claim', seat: S3, card: target }]
    ],
    'revocable-safe': [
      [{ kind: 'reserve', seat: S2, card: target }, { kind: 'confirm', seat: S2, card: target }],
      [{ kind: 'reserve', seat: S3, card: target }, { kind: 'confirm', seat: S3, card: target }]
    ],
    'revocable-naive': [
      [{ kind: 'reserve', seat: S2, card: target }, { kind: 'confirm', seat: S2, card: target }],
      [{ kind: 'reserve', seat: S3, card: target }, { kind: 'confirm', seat: S3, card: target }]
    ]
  };
  const lab = {};
  Object.keys(programs).forEach((proto) => {
    const scheds = mergeInterleavings(programs[proto][0], programs[proto][1]);
    const runs = scheds.map((s) => independentLabRun(s, proto, cards, target));
    const winners = { S2: 0, S3: 0, none: 0 };
    runs.forEach((r) => { Object.keys(r.winners).forEach((w) => { winners[w] = (winners[w] || 0) + 1; }); });
    lab[proto] = {
      schedules: scheds.length,
      badSchedules: runs.filter((r) => r.bad).length,
      doubleTakeSchedules: runs.filter((r) => r.doubleTake).length,
      winners
    };
  });
  const revokeProgs = [
    [{ kind: 'reserve', seat: S2, card: target }, { kind: 'revoke', seat: S2, card: target }],
    [{ kind: 'reserve', seat: S3, card: target }, { kind: 'confirm', seat: S3, card: target }]
  ];
  const revokeRuns = mergeInterleavings(revokeProgs[0], revokeProgs[1])
    .map((s) => independentLabRun(s, 'revocable-safe', cards, target));
  lab.revoke = {
    schedules: revokeRuns.length,
    badSchedules: revokeRuns.filter((r) => r.bad).length,
    doubleTakeSchedules: revokeRuns.filter((r) => r.doubleTake).length
  };
  return lab;
}

/* ---------------- 主流程：生成预期 ---------------- */

const sc = input.scenarios;
const expected = {
  meta: {
    generator: 'tests/compute-expected.cjs',
    method: '独立计数台账（不加载 assets/engine.js）：逐动作算术推导盒内剩余、三席私牌张数、持盒席与公开时点；并发部分为独立交错枚举。',
    input: 'data/reference-input.json',
    rowContract: 'ledger 每行对应一次动作（含被拒撤牌）；boxAfter 为动作后盒内张数；private 为三席私牌张数；seq 为该运行内从 1 开始的动作序号（分支续接基线序号）。'
  },
  scenarios: {},
  concurrent: { lab: computeLab(sc.concurrentLastTwo) }
};

const linearKeys = ['canonical', 'withdrawBeforeOpen', 'practiceThree'];
for (const key of linearKeys) {
  const scenario = sc[key];
  const { rows } = walk(scenario, scenario.actions, 0);
  expected.scenarios[key] = {
    ledger: rows,
    handTable: key === 'practiceThree' || key === 'canonical' || key === 'withdrawBeforeOpen'
      ? buildHandTable(scenario, scenario.actions) : [],
    final: finalSnapshot(walk(scenario, scenario.actions, 0).state)
  };
}

// W2 基线 + 两分支
const wv = sc.withdrawAfterView;
const baseWalk = walk(wv, wv.actions, 0);
const wve = { base: { ledger: baseWalk.rows, final: finalSnapshot(baseWalk.state) }, branches: {} };
Object.keys(wv.branches).forEach((bk) => {
  const branch = wv.branches[bk];
  const cont = walk(wv, wv.actions, 0); // 重新建基线状态
  const branchRows = [];
  branch.actions.forEach((act, i) => {
    branchRows.push(applyCount(cont.state, act, wv.actions.length + i + 1));
  });
  wve.branches[bk] = { ledger: branchRows, final: finalSnapshot(cont.state) };
});
expected.scenarios.withdrawAfterView = wve;

// 练习局追踪预期
expected.scenarios.practiceThree.trace = traceCard(sc.practiceThree, sc.practiceThree.track.cardId);

fs.writeFileSync(OUTPUT_PATH, JSON.stringify(expected, null, 2) + '\n', 'utf8');

/* ---------------- 人类可读输出 ---------------- */

function printHandTable(key) {
  const ht = expected.scenarios[key].handTable || [];
  console.log('\n== ' + key + ' · 每手剩余牌数预期（独立计算）==');
  console.log('手序  步序  席位   选取牌   传递后盒余  余牌所属玩家   公开时点');
  ht.forEach((r) => {
    console.log(
      '#' + String(r.handNo).padEnd(2) +
      '  ' + String(r.passSeq).padStart(2) + '   ' + r.seat +
      '   ' + String(r.cardId).padEnd(5) +
      '   ' + String(r.boxRemaining).padStart(2) +
      '       ' + r.ownerAfter +
      '        ' + r.publicAtLabel + (r.withdrawn ? ' [已撤回]' : '')
    );
  });
  const f = expected.scenarios[key].final;
  console.log('终点：盒内 ' + f.box + '；私牌 S1=' + f.private.S1 + ' S2=' + f.private.S2 + ' S3=' + f.private.S3);
}

console.log('已写出 ' + path.relative(ROOT, OUTPUT_PATH));
linearKeys.forEach(printHandTable);
console.log('\n== withdrawAfterView 基线 ==');
wve.base.ledger.forEach((r) => console.log(
  'seq' + r.seq + ' ' + r.op.padEnd(12) + ' ' + r.seat + ' box ' + r.boxBefore + '→' + r.boxAfter +
  ' holder ' + r.holderBefore + '→' + r.holderAfter + ' ok=' + r.ok + (r.code ? ' code=' + r.code : '')
));
Object.keys(wve.branches).forEach((bk) => {
  const b = wve.branches[bk];
  console.log('-- 分支 ' + bk + ' --');
  b.ledger.forEach((r) => console.log(
    'seq' + r.seq + ' ' + r.op.padEnd(12) + ' ' + r.seat + ' box ' + r.boxBefore + '→' + r.boxAfter +
    ' holder ' + r.holderBefore + '→' + r.holderAfter + ' ok=' + r.ok
  ));
  console.log('终点：' + JSON.stringify(b.final.private) + ' box=' + b.final.box + ' round=' + b.final.round);
});
const tr = expected.scenarios.practiceThree.trace;
console.log('\n== 追踪 ' + tr.cardId + ' ==');
console.log('首次回到原玩家 ' + tr.originSeat + '：', JSON.stringify(tr.firstReturn));
console.log('轨迹（关键边界）：');
tr.path.filter((p) => p.op === 'pass' || p.seq === 1 || p.returnedToOrigin).forEach((p) => {
  console.log('  seq' + p.seq + ' ' + p.op.padEnd(10) + ' zone=' + p.zone + ' holder=' + (p.holder || '-') +
    ' private=' + (p.privateSeat || '-') + (p.returnedToOrigin ? '  ★回到原玩家' : ''));
});
console.log('\n== 并发协议交错预期 ==');
console.log(JSON.stringify(expected.concurrent.lab, null, 2));
