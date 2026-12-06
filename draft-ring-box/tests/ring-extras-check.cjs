#!/usr/bin/env node
/*
 * ring-extras-check.cjs —— 「轮次换向 + 弃传 + 跳席」验收结果记录器
 *
 * 调用 assets/engine.js 的 RingLab.buildReport（浏览器⑥标签共用同一内核），
 * 对 data/reference-input.json 中的 ringReverse / ringReverseHold /
 * ringExtrasLab 剧本执行 15 项验收：
 *   跳席重算矩阵、A/B 两种换向语义边界、逐手盒余、来源链、
 *   关闸、开关 A/B 计数归因、两对行动顺序交换、最后两席同时改选守恒。
 *
 * 产物（即任务要求的「这项结果」记录）：
 *   tests/ring-extras-results.json  结构化结果（供 build.cjs 内嵌为浏览器全局）
 *   tests/ring-extras-output.txt    人类可读存档
 *
 * 运行：node tests/ring-extras-check.cjs   （package.json 的 npm run ring）
 * 退出码 0 = 15 项全过；非 0 = 有失败。
 */
'use strict';
const fs = require('fs');
const path = require('path');
const DraftBox = require('../assets/engine.js');

const ROOT = path.resolve(__dirname, '..');
const INPUT_PATH = path.join(ROOT, 'data', 'reference-input.json');
const RESULTS_PATH = path.join(ROOT, 'tests', 'ring-extras-results.json');
const OUTPUT_TXT_PATH = path.join(ROOT, 'tests', 'ring-extras-output.txt');

const input = JSON.parse(fs.readFileSync(INPUT_PATH, 'utf8'));
const report = DraftBox.RingLab.buildReport(input);

const lines = [];
const out = (s) => { lines.push(s); console.log(s); };

out('============================================================');
out(' 三人环传 · 小牌盒 —— 轮次换向 / 弃传 / 跳席 验收结果');
out(' engine v' + DraftBox.VERSION + ' · node ' + process.version);
out(' 输入: data/reference-input.json（scenarios.ringReverse / ringReverseHold / ringExtrasLab）');
out(' 内核: assets/engine.js RingLab.buildReport（与浏览器⑥标签共用）');
out('============================================================');

report.checks.forEach((c, i) => {
  out(String(i + 1).padStart(2) + '  ' + (c.ok ? 'PASS' : 'FAIL') + '  ' + c.id);
  out('      ' + c.name);
  if (c.detail) out('      └ ' + String(c.detail).slice(0, 600));
});

out('------------------------------------------------------------');
out(' 汇总：' + report.summary.passed + ' / ' + report.summary.total + ' 通过，' + report.summary.failed + ' 失败');

const m = report.abToggle;
out('');
out('A/B 每手剩余牌数对照（同一 R01-R09 牌盒、同选牌次序）：');
out('  手  关闭新能力(旧环)        启用新能力(换向+弃传)        盒余相同  流向改变');
m.handCountOff.forEach((o, i) => {
  const on = m.handCountOn[i] || {};
  const d = m.handDiff[i] || {};
  out('  #' + String(o.handNo).padEnd(2) +
    '  ' + o.seat + '→' + String(o.to).padEnd(3) + ' ' + String(o.outcome).padEnd(8) + ' 余' + String(o.boxRemaining).padStart(2) +
    '   ' + on.seat + '→' + String(on.to).padEnd(3) + ' ' + String(on.outcome).padEnd(8) + ' 余' + String(on.boxRemaining).padStart(2) +
    (on.rerouted ? ' [改派]' : '      ') +
    '   ' + (d.boxSame ? '是' : '否') + '       ' + (d.flowChanged ? '是' : '否'));
});
out('  关闭终态：' + JSON.stringify(m.offFinal.privateIds) + ' 公共=' + m.offFinal.public);
out('  启用终态：' + JSON.stringify(m.onFinal.privateIds) + ' 公共=' + JSON.stringify(m.onFinal.publicIds));

out('');
out('两策略换向边界：');
const pol = report.policies;
out('  immediate 换向行 holder ' + pol.boundary.immediateReverseRow.holderBefore +
  '→' + pol.boundary.immediateReverseRow.holderAfter + '，改派 ' +
  pol.boundary.immediateReroute.map((r) => '#' + r.handNo + ' ' + r.oldTo + '→' + r.newTo).join(',') + '）');
out('  deferred  换向行 holder ' + pol.boundary.deferredReverseRow.holderBefore +
  '→' + pol.boundary.deferredReverseRow.holderAfter + '，开包后提交 D1=' + pol.boundary.deferredStaged);

out('');
out('顺序交换：');
report.orderSwap.forEach((s) => {
  out('  · ' + s.name + '：ok=' + s.ok + ' 终点相等=' + s.endStatesEqual +
    ' 盒余序列相等=' + s.handCountSequencesEqual + ' 行动权追溯=' + s.traceabilityOk);
});

out('');
out('最后两席同时改选守恒证书：');
out('  ' + report.lastTwo.certificate);

const artifact = Object.assign({}, report, {
  recordedAt: new Date().toISOString(),
  recorder: 'tests/ring-extras-check.cjs'
});
fs.writeFileSync(RESULTS_PATH, JSON.stringify(artifact, null, 2) + '\n', 'utf8');
fs.writeFileSync(OUTPUT_TXT_PATH, lines.join('\n') + '\n', 'utf8');
out('');
out('已写入 ' + path.relative(ROOT, RESULTS_PATH));
out('已写入 ' + path.relative(ROOT, OUTPUT_TXT_PATH));
out('============================================================');

process.exit(report.summary.ok ? 0 : 1);
