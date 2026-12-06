#!/usr/bin/env node
/*
 * assertions.cjs —— 三人环传小牌盒 可执行断言
 *
 * 运行：node tests/assertions.cjs
 * 退出码 0 = 全部断言通过；非 0 = 有失败。
 * 断言内核 DraftBox.verifyAll 位于 assets/engine.js，浏览器「台账与断言」
 * 页的「在浏览器内运行断言」按钮调用同一份内核与同一份内嵌预期。
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const DraftBox = require('../assets/engine.js');

const ROOT = path.resolve(__dirname, '..');
const readJson = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));

const input = readJson('data/reference-input.json');
const expected = readJson('data/reference-expected.json');

const lines = [];
const out = (s) => { lines.push(s); console.log(s); };

out('============================================================');
out(' 三人环传 · 轮抽小牌盒 —— 可执行断言');
out(' engine v' + DraftBox.VERSION + ' · node ' + process.version);
out(' 参考输入: data/reference-input.json');
out(' 预期值:   data/reference-expected.json (tests/compute-expected.cjs 另算)');
out('============================================================');

const result = DraftBox.verifyAll(input, expected);

let passN = 0, failN = 0;
result.checks.forEach((c, i) => {
  if (c.ok) {
    passN++;
    out(String(i + 1).padStart(3) + '  PASS  ' + c.name);
    if (c.detail) out('        └ ' + c.detail);
  } else {
    failN++;
    out(String(i + 1).padStart(3) + '  FAIL  ' + c.name);
    if (c.detail) out('        └ ' + c.detail);
  }
});

// Node 侧附加检查：浏览器内嵌数据必须与 JSON 单一事实源一致
out('------------------------------------------------------------');
function loadEmbedded(rel, globalName) {
  const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(code, ctx, { filename: rel });
  return ctx[globalName];
}
const parityChecks = [
  ['assets/reference-data.js 内嵌参考输入 == data/reference-input.json',
    JSON.stringify(loadEmbedded('assets/reference-data.js', 'DRAFT_REFERENCE_INPUT')) === JSON.stringify(input)],
  ['assets/reference-expected-data.js 内嵌预期 == data/reference-expected.json',
    JSON.stringify(loadEmbedded('assets/reference-expected-data.js', 'DRAFT_REFERENCE_EXPECTED')) === JSON.stringify(expected)],
  ['assets/ring-results-data.js 内嵌环传验收结果 == tests/ring-extras-results.json 且 15 项全过',
    (() => {
      const ringPath = path.join(ROOT, 'assets', 'ring-results-data.js');
      if (!fs.existsSync(ringPath)) return false;
      const embRing = loadEmbedded('assets/ring-results-data.js', 'DRAFT_RING_RESULTS');
      const diskRing = readJson('tests/ring-extras-results.json');
      return JSON.stringify(embRing) === JSON.stringify(diskRing) &&
        embRing.summary && embRing.summary.ok === true && embRing.summary.total === 15;
    })()],
  ['data/round-order.example.json 为本轮次序存档且守恒',
    (() => {
      const ro = readJson('data/round-order.example.json');
      return ro.artifact === 'draft-ring-box/round-order' && ro.conservation.ok === true &&
        ro.ledger.length === input.scenarios.canonical.actions.length;
    })()]
];
parityChecks.forEach(([name, ok]) => {
  if (ok) { passN++; out('EXTRA PASS  ' + name); }
  else { failN++; out('EXTRA FAIL  ' + name); }
});

// 语法检查由 package 脚本或人工 node --check 覆盖；这里再做一次引擎加载冒烟
out('------------------------------------------------------------');
const smoke = DraftBox.createGame({ cards: [{ id: 'X1', name: 'x' }], initialBox: ['X1'], holder: 'S1' });
DraftBox.dispatch(smoke, { op: 'select', seat: 'S1', card: 'X1' });
DraftBox.dispatch(smoke, { op: 'pass', seat: 'S1' });
const smokePart = DraftBox.partition(smoke);
const smokeOk = smokePart.ok && smoke.hands.S1[0] === 'X1' && smoke.box.cards.length === 0;
if (smokeOk) { passN++; out('SMOKE PASS  引擎最小选牌→传递→守恒冒烟'); }
else { failN++; out('SMOKE FAIL  ' + JSON.stringify(smokePart)); }

out('============================================================');
out(' 结果：' + passN + ' 通过 / ' + failN + ' 失败（verifyAll ' + result.passed + ' 通过 / ' + result.failedCount + ' 失败）');
out('============================================================');

process.exit(failN === 0 && result.ok ? 0 : 1);
