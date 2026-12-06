#!/usr/bin/env node
/*
 * build.cjs —— 生成浏览器直开所需的内嵌数据与本轮次序存档示例。
 * 单一事实源是 data/reference-input.json 与 data/reference-expected.json；
 * 浏览器以 file:// 直接打开 index.html 时无法 fetch JSON，故生成经典脚本挂载全局。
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

function writeEmbedded(globalName, jsonPath, outPath) {
  const raw = fs.readFileSync(path.join(ROOT, jsonPath), 'utf8');
  JSON.parse(raw); // 校验合法
  const content = '/* 本文件由 tests/build.cjs 从 ' + jsonPath + ' 生成，请勿手改 */\n' +
    '(function (g) { g.' + globalName + ' = ' + raw.replace(/\s*$/, '') + ';\n' +
    '})(typeof globalThis !== "undefined" ? globalThis : this);\n';
  fs.writeFileSync(path.join(ROOT, outPath), content, 'utf8');
  console.log('生成 ' + outPath + ' (' + Buffer.byteLength(content) + ' bytes)');
}

writeEmbedded('DRAFT_REFERENCE_INPUT', 'data/reference-input.json', 'assets/reference-data.js');
writeEmbedded('DRAFT_REFERENCE_EXPECTED', 'data/reference-expected.json', 'assets/reference-expected-data.js');

// 环传换向/弃传验收结果（tests/ring-extras-check.cjs 产出的「这项结果」）内嵌为浏览器全局
const ringResultsJsonPath = path.join(ROOT, 'tests', 'ring-extras-results.json');
if (fs.existsSync(ringResultsJsonPath)) {
  writeEmbedded('DRAFT_RING_RESULTS', 'tests/ring-extras-results.json', 'assets/ring-results-data.js');
} else {
  console.warn('跳过 assets/ring-results-data.js：tests/ring-extras-results.json 不存在，请先运行 npm run ring');
}

// 导出 canonical 参考局的「本轮次序」存档（小牌盒内存的本轮次序）
const canonical = input.scenarios.canonical;
const { state } = DraftBox.replay(
  Object.assign({}, input, canonical, { seats: input.seats }),
  canonical.actions
);
const roundOrder = {
  artifact: 'draft-ring-box/round-order',
  savedBy: 'tests/build.cjs',
  scenarioId: 'canonical',
  title: canonical.title,
  direction: input.ring,
  seats: input.seats.map((s) => ({ id: s.id, name: s.name, title: s.title })),
  cardOrderInBoxAtStart: canonical.initialBox,
  boxOrderAtEnd: state.box.cards.slice(),
  holderAtEnd: state.box.holder,
  boxStatusAtEnd: state.box.status,
  privateLists: { S1: state.hands.S1.slice(), S2: state.hands.S2.slice(), S3: state.hands.S3.slice() },
  handRecords: state.handRecords.map((r) => ({
    no: r.no, seat: r.seat, cardId: r.cardId, sentTo: r.sentTo,
    status: r.status, withdrawn: r.withdrawn, locked: r.locked,
    openedByNext: r.openedByNext, privateSeen: r.privateSeen
  })),
  ledger: state.ledger.map((r) => ({
    seq: r.seq, op: r.op, seat: r.seat, handNo: r.handNo, cardId: r.cardId,
    boxAfter: r.boxAfter, holderAfter: r.holderAfter, ok: r.ok, code: r.code
  })),
  conservation: DraftBox.partition(state)
};
fs.writeFileSync(path.join(ROOT, 'data', 'round-order.example.json'), JSON.stringify(roundOrder, null, 2) + '\n', 'utf8');
console.log('生成 data/round-order.example.json（守恒 ok=' + roundOrder.conservation.ok + '）');

// 校验内嵌脚本与 JSON 一致（供 assertions 复用同样方式）
function loadEmbedded(rel, globalName) {
  const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(code, ctx, { filename: rel });
  return ctx[globalName];
}
const embInput = loadEmbedded('assets/reference-data.js', 'DRAFT_REFERENCE_INPUT');
const embExpected = loadEmbedded('assets/reference-expected-data.js', 'DRAFT_REFERENCE_EXPECTED');
if (JSON.stringify(embInput) !== JSON.stringify(input)) throw new Error('内嵌参考输入与 JSON 不一致');
if (JSON.stringify(embExpected) !== JSON.stringify(expected)) throw new Error('内嵌预期值与 JSON 不一致');
console.log('内嵌数据与 data/*.json 一致性校验通过');

const ringResultsRel = 'tests/ring-extras-results.json';
const ringEmbeddedPath = path.join(ROOT, 'assets', 'ring-results-data.js');
if (fs.existsSync(ringEmbeddedPath)) {
  const embRing = loadEmbedded('assets/ring-results-data.js', 'DRAFT_RING_RESULTS');
  const ringJson = readJson(ringResultsRel);
  if (JSON.stringify(embRing) !== JSON.stringify(ringJson)) throw new Error('内嵌环传结果与 tests/ring-extras-results.json 不一致');
  if (!embRing.summary || !embRing.summary.ok) throw new Error('环传验收结果存在失败项，不应内嵌为通过报告');
  console.log('内嵌环传验收结果与 ' + ringResultsRel + ' 一致性校验通过（' + embRing.summary.passed + '/' + embRing.summary.total + '）');
}

// 实际断言输出存档内嵌为字符串全局（浏览器⑤标签直接展示，file:// 无需 fetch）
const actualTxtPath = path.join(ROOT, 'tests', 'actual-output.txt');
const actualOutPath = path.join(ROOT, 'assets', 'actual-output-data.js');
if (fs.existsSync(actualTxtPath)) {
  const actual = fs.readFileSync(actualTxtPath, 'utf8');
  const actualContent = '/* 本文件由 tests/build.cjs 从 tests/actual-output.txt 生成，请勿手改 */\n' +
    '(function (g) { g.DRAFT_ACTUAL_OUTPUT = ' + JSON.stringify(actual) + ';\n' +
    '})(typeof globalThis !== "undefined" ? globalThis : this);\n';
  fs.writeFileSync(actualOutPath, actualContent, 'utf8');
  const embActual = loadEmbedded('assets/actual-output-data.js', 'DRAFT_ACTUAL_OUTPUT');
  if (embActual !== actual) throw new Error('内嵌实际输出与 tests/actual-output.txt 不一致');
  console.log('生成 assets/actual-output-data.js (' + Buffer.byteLength(actualContent) + ' bytes)，与存档一致');
} else {
  console.warn('跳过 assets/actual-output-data.js：tests/actual-output.txt 不存在；请先运行 node tests/assertions.cjs > tests/actual-output.txt 2>&1');
}
