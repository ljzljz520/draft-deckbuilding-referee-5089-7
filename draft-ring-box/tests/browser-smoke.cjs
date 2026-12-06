#!/usr/bin/env node
/*
 * browser-smoke.cjs —— 用 Playwright/Chromium 对纯静态应用做真实浏览器冒烟。
 * 用法：
 *   NODE_PATH=/path/to/node_modules node tests/browser-smoke.cjs [url] [shot-prefix]
 * 默认 URL 为 file:///workspace/draft-ring-box/index.html
 * Playwright 需自行安装：npm i -D playwright && npx playwright install chromium
 */
'use strict';
const path = require('path');
const fs = require('fs');

const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const URL = process.argv[2] || ('file://' + path.join(ROOT, 'index.html'));
const PREFIX = process.argv[3] || 'file';
const SHOT_DIR = path.join(ROOT, 'tests', 'screenshots');
fs.mkdirSync(SHOT_DIR, { recursive: true });

const results = [];
function check(name, cond, detail) {
  results.push({ name, ok: !!cond, detail: detail || '' });
  console.log((cond ? '  BROWSER PASS  ' : '  BROWSER FAIL  ') + name + (detail ? ' — ' + detail : ''));
}

async function shot(page, name) {
  const p = path.join(SHOT_DIR, PREFIX + '-' + name + '.png');
  await page.screenshot({ path: p, fullPage: true }).catch((e) => console.log('screenshot failed', e.message));
}

(async () => {
  const launchEnv = Object.assign({}, process.env);
  if (process.env.CHROME_LD_LIBRARY_PATH) {
    launchEnv.LD_LIBRARY_PATH = process.env.CHROME_LD_LIBRARY_PATH +
      (process.env.LD_LIBRARY_PATH ? ':' + process.env.LD_LIBRARY_PATH : '');
  }
  const browser = await chromium.launch({ headless: true, env: launchEnv });
  const page = await browser.newPage({ viewport: { width: 1440, height: 950 } });
  const consoleErrors = [];
  const pageErrors = [];
  page.on('console', (m) => {
    if (m.type() === 'error') {
      const t = m.text();
      if (/favicon/i.test(t)) return;
      consoleErrors.push(t);
    }
  });
  page.on('pageerror', (e) => pageErrors.push(String(e && e.message || e)));

  await page.goto(URL, { waitUntil: 'load', timeout: 30000 });
  await page.waitForSelector('#tab-table .board', { timeout: 10000 });
  check('页面加载且牌桌渲染', await page.$('#tab-table .board') !== null);
  check('全局 DraftBox 引擎已挂载', await page.evaluate(() => !!window.DraftBox && typeof window.DraftBox.verifyAll === 'function'));
  check('内嵌参考输入已挂载', await page.evaluate(() => !!window.DRAFT_REFERENCE_INPUT && window.DRAFT_REFERENCE_INPUT.scenarios.canonical));
  check('内嵌环传剧本 ringReverse/ringReverseHold 与 lab 配置已挂载', await page.evaluate(() => {
    const inp = window.DRAFT_REFERENCE_INPUT;
    return !!(inp && inp.scenarios.ringReverse && inp.scenarios.ringReverseHold && inp.ringExtrasLab && inp.ringExtrasLab.ab);
  }));
  check('内嵌实际输出已挂载且为 59 项全过存档', await page.evaluate(() =>
    typeof window.DRAFT_ACTUAL_OUTPUT === 'string' && /59 通过 \/ 0 失败/.test(window.DRAFT_ACTUAL_OUTPUT) && /verifyAll 54 通过/.test(window.DRAFT_ACTUAL_OUTPUT)));
  check('内嵌环传验收结果 DRAFT_RING_RESULTS 为 15/15 全过', await page.evaluate(() =>
    !!(window.DRAFT_RING_RESULTS && window.DRAFT_RING_RESULTS.summary &&
      window.DRAFT_RING_RESULTS.summary.ok === true && window.DRAFT_RING_RESULTS.summary.total === 15 &&
      window.DRAFT_RING_RESULTS.summary.passed === 15)));
  await shot(page, '01-table-referee-initial');

  // —— ① 牌桌：先选 K03，再传递 ——
  await page.click('#tab-table .box-cards [data-card="K03"]');
  await page.waitForFunction(() => {
    const b = document.querySelector('#tab-table [data-act="t-pass"]');
    return b && !b.disabled;
  }, { timeout: 5000 });
  check('点选 K03 后传递按钮可用（先选取）', true);
  await shot(page, '02-table-selected');
  await page.click('#tab-table [data-act="t-pass"]');
  await page.waitForFunction(() => {
    const rows = document.querySelectorAll('#tab-table table.ledger-ring tbody tr');
    const last = rows[rows.length - 1];
    return last && last.querySelector('td:nth-child(7) strong') && last.querySelector('td:nth-child(7) strong').textContent.trim() === '11';
  }, { timeout: 5000 });
  check('传递后最新台账行盒余=11（输入后果可见）', true);
  check('S1 面板私牌计数=1（选取已入账）', /1 张/.test(await page.textContent('#tab-table .seat-s1 .seat-zone-label')));
  await shot(page, '03-table-after-pass');

  // 切换到 S2 视图：密封盒只见数量与牌背
  await page.click('.vs-btn[data-view="S2"]');
  await page.waitForSelector('#tab-table .box-stack .box-count-big', { timeout: 5000 });
  const boxCount = await page.textContent('#tab-table .box-stack .box-count-big');
  const hiddenCards = await page.$$eval('#tab-table .board-center [data-card]', (els) => els.length);
  check('S2 视图密封盒只见数量 11', boxCount.trim() === '11', 'count=' + boxCount.trim());
  check('S2 视图看不到盒面身份牌', hiddenCards === 0, 'cardButtons=' + hiddenCards);
  await shot(page, '04-table-view-S2-sealed');
  await page.click('.vs-btn[data-view="REFEREE"]');

  // —— 本地小牌盒持久化：刷新后出现存档横幅，「继续该轮」恢复台账 ——
  await page.reload({ waitUntil: 'load', timeout: 30000 });
  await page.waitForSelector('#tab-table .board', { timeout: 10000 });
  await page.waitForSelector('#save-banner:not(.hidden) [data-act="save-continue"]', { timeout: 5000 });
  check('刷新后出现本地本轮次序存档横幅', true);
  await page.click('#save-banner [data-act="save-continue"]');
  await page.waitForFunction(() => {
    const rows = document.querySelectorAll('#tab-table table.ledger-ring tbody tr');
    const last = rows[rows.length - 1];
    return rows.length === 2 && last && last.querySelector('td:nth-child(7) strong') &&
      last.querySelector('td:nth-child(7) strong').textContent.trim() === '11';
  }, { timeout: 5000 });
  check('「继续该轮」恢复存档：2 条台账且盒余 11', true);

  // —— ② 撤牌对照 ——
  await page.click('.tab[data-tab="withdraw"]');
  await page.waitForSelector('.lane-a .lane-board', { timeout: 5000 });
  await page.click('[data-act="wa-checkpoint"]');
  await page.click('[data-act="wa-withdraw"]');
  await page.waitForSelector('.lane-a .banner.ok', { timeout: 5000 });
  const aBanner = await page.textContent('.lane-a .banner');
  check('场景A 开包前撤牌成功且说明盲复原', /撤牌成功/.test(aBanner) && /K03/.test(aBanner), aBanner.slice(0, 80));
  await page.click('[data-act="wa-quick-pick"]');
  await page.waitForFunction(() => {
    const rows = document.querySelectorAll('.lane-a table.data tbody tr');
    return rows.length >= 5;
  }, { timeout: 5000 });
  check('场景A 撤牌后可换选 K07 并传递', /K07/.test(await page.textContent('.lane-a')));
  await shot(page, '05-withdraw-laneA');

  await page.click('[data-act="wb-checkpoint"]');
  await page.click('[data-act="wb-withdraw"]');
  await page.waitForSelector('.lane-b .banner.bad', { timeout: 5000 });
  const bBanner = await page.textContent('.lane-b .banner');
  check('场景B 查看私牌后撤牌被拒（相同按钮不同结果）', /WITHDRAW_CONTENT_VIEWED/.test(bBanner), bBanner.slice(0, 100));
  await page.click('[data-act="wb-branch-lock"]');
  await page.waitForFunction(() => /分支①完成/.test(document.querySelector('.lane-b .banner') && document.querySelector('.lane-b .banner').textContent || ''), { timeout: 5000 });
  check('场景B 分支①锁手并继续环传', true);
  await shot(page, '06-withdraw-laneB');

  // —— ③ 并发实验 ——
  await page.click('.tab[data-tab="concurrent"]');
  await page.waitForSelector('.proto-card', { timeout: 5000 });
  const protoSummary = await page.$$eval('.proto-card', (els) => els.map((e) => e.textContent.replace(/\s+/g, ' ').slice(0, 60)));
  check('三张协议卡渲染（锁定/安全预约/朴素）', protoSummary.length === 3, protoSummary.join(' | '));
  for (let i = 0; i < 5; i++) { await page.click('[data-act="c-step"]'); await page.waitForTimeout(120); }
  await page.waitForSelector('#tab-concurrent .banner.ok', { timeout: 5000 });
  const lockCert = await page.textContent('#tab-concurrent .banner.ok');
  check('锁定后交接实时演练守恒证书', /守恒/.test(lockCert) && /B02/.test(lockCert));
  await shot(page, '07-concurrent-locked');
  await page.click('[data-act="c-proto"][data-proto="revocable-naive"]');
  for (let i = 0; i < 6; i++) { await page.click('[data-act="c-step"]'); await page.waitForTimeout(120); }
  await page.waitForSelector('#tab-concurrent .banner.bad', { timeout: 5000 });
  const naiveCert = await page.textContent('#tab-concurrent .banner.bad');
  check('朴素预约复现 B02 同牌双取事故', /复现竞争事故/.test(naiveCert) && /S2→B02/.test(naiveCert) && /S3→B02/.test(naiveCert), naiveCert.slice(0, 120));
  await shot(page, '08-concurrent-naive');
  const matrixRows = await page.$$eval('#tab-concurrent table.data tbody tr', (els) => els.length);
  check('交错矩阵行齐全（2+6+6+6=20）', matrixRows === 20, 'rows=' + matrixRows);

  // —— ④ 练习局 ——
  await page.click('.tab[data-tab="practice"]');
  await page.waitForSelector('.timeline li.return', { timeout: 5000 });
  const pBanner = await page.textContent('#tab-practice .banner');
  check('T09 第3手后 seq=8 回到 S1 的标准答案渲染', /第 3 手/.test(pBanner) && /seq 8/.test(pBanner) && /S1/.test(pBanner), pBanner.slice(0, 120));
  const handRows = await page.$$eval('#tab-practice table.data tbody tr', (els) => els.length);
  check('练习局每手剩余牌数表共 9 行且含所属玩家/公开时点', handRows === 9, 'rows=' + handRows);
  const tlCount = await page.$$eval('.timeline li', (els) => els.length);
  check('T09 轨迹 26 个动作节点', tlCount === 26, 'nodes=' + tlCount);
  for (let i = 0; i < 6; i++) { await page.click('[data-act="p-step"]'); await page.waitForTimeout(60); }
  await shot(page, '09-practice');
  await page.selectOption('#tab-practice [data-change="p-track"]', 'T01');
  await page.waitForFunction(() => /追踪 T01/.test(document.querySelector('#tab-practice .banner').textContent), { timeout: 5000 });
  check('练习页切换追踪牌 T01 后横幅与轨迹更新', true);
  await page.click('.vs-btn[data-view="S2"]');
  await page.waitForTimeout(200);
  check('练习页切换 S2 视图后仍正常渲染（信息脱敏）', await page.$('#tab-practice .box-stage') !== null);
  await page.click('.vs-btn[data-view="REFEREE"]');

  // —— ⑤ 台账与断言（切到该页自动跑浏览器断言） ——
  await page.click('.tab[data-tab="ledger"]');
  await page.waitForSelector('.check-item.pass', { timeout: 20000 });
  await page.waitForFunction(() => {
    const s = document.querySelector('#tab-ledger .banner');
    return s && /54 通过 \/ 0 失败/.test(s.textContent);
  }, { timeout: 10000 });
  const failItems = await page.$$eval('#tab-ledger .check-item.fail', (els) => els.length);
  check('浏览器内 verifyAll 54 项全过、无 FAIL', failItems === 0, 'failItems=' + failItems);
  const actualText = await page.textContent('pre.actual-out');
  check('实际输出存档面板含 59 通过（verifyAll 54）', /59 通过 \/ 0 失败/.test(actualText) && /verifyAll 54 通过/.test(actualText));

  // 台账页场景切换：W2 基线+双分支、练习 26 行、并发汇总
  await page.click('[data-act="l-key"][data-key="withdrawAfterView"]');
  await page.waitForSelector('#tab-ledger h4', { timeout: 5000 });
  const w2Text = await page.textContent('#tab-ledger');
  check('台账页 W2 基线与锁手/重发双分支表渲染', /分支：/.test(w2Text) && /WITHDRAW_CONTENT_VIEWED/.test(w2Text));
  await page.click('[data-act="l-key"][data-key="practiceThree"]');
  await page.waitForFunction(() => document.querySelectorAll('#tab-ledger table.data tbody tr').length === 26, { timeout: 5000 });
  check('台账页练习局全量 26 行台账', true);
  await page.click('[data-act="l-key"][data-key="concurrentLastTwo"]');
  await page.waitForFunction(() => /revocable-naive/.test(document.querySelector('#tab-ledger').textContent), { timeout: 5000 });
  check('台账页并发协议汇总表渲染', true);
  await page.click('[data-act="l-key"][data-key="withdrawBeforeOpen"]');
  await page.waitForFunction(() => document.querySelectorAll('#tab-ledger table.data tbody tr').length === 5, { timeout: 5000 });
  check('台账页撤牌A 5 行台账与预期匹配列', true);
  await page.click('[data-act="l-key"][data-key="canonical"]');
  await shot(page, '10-ledger-checks');

  // —— ⑤b 台账页环剧本：环列与独立预期对账渲染 ——
  await page.click('[data-act="l-key"][data-key="ringReverse"]');
  await page.waitForFunction(() => document.querySelectorAll('#tab-ledger table.ledger-ring tbody tr').length === 28, { timeout: 8000 });
  const ringLedgerMatch = await page.$$eval('#tab-ledger table.ledger-ring tbody tr td:last-child .match-yes', (els) => els.length);
  check('台账页 ringReverse 28 行且预期匹配列全部 ✓（独立计算器对账）', ringLedgerMatch === 28, 'matchYes=' + ringLedgerMatch);
  await page.click('[data-act="l-key"][data-key="ringReverseHold"]');
  await page.waitForFunction(() => document.querySelectorAll('#tab-ledger table.ledger-ring tbody tr').length === 28, { timeout: 8000 });
  check('台账页 ringReverseHold（B 延后换向）28 行台账渲染', true);
  await page.click('[data-act="l-key"][data-key="canonical"]');

  // —— ⑥ 换向·弃传实验室 ——
  await page.click('.tab[data-tab="ring"]');
  await page.waitForSelector('#tab-ring .ring-matrix .ring-cell-card', { timeout: 10000 });
  await page.waitForFunction(() => {
    const items = document.querySelectorAll('#tab-ring .ring-checks .check-item');
    return items.length === 15 && document.querySelectorAll('#tab-ring .ring-checks .check-item.fail').length === 0;
  }, { timeout: 10000 });
  const ringPass = await page.$$eval('#tab-ring .ring-checks .check-item.pass', (els) => els.length);
  check('⑥ RingLab 15 项验收在浏览器内全部 PASS', ringPass === 15, 'pass=' + ringPass);
  const matrixN = await page.$$eval('#tab-ring .ring-matrix .ring-cell-card', (els) => els.length);
  check('⑥ 反向+跳席收件环重算矩阵渲染 12 格', matrixN === 12, 'cells=' + matrixN);
  const ringText = await page.textContent('#tab-ring');
  check('⑥ 两策略 A/B 边界与逐手对照含 R04 弃传', /immediate/.test(ringText) && /deferred/.test(ringText) && /R04/.test(ringText) && /改派/.test(ringText));
  check('⑥ A/B 开关对照、行动先后交换、最后两席守恒证书齐备',
    /A\/B 开关对照/.test(ringText) && /交换行动先后/.test(ringText) && /最后两席同时改选/.test(ringText) && /朴素预约 6\/6 复现双取/.test(ringText));
  const flowInfo = await page.evaluate(() => {
    const panels = Array.from(document.querySelectorAll('#tab-ring .panel-card'));
    const p4 = panels.find((p) => /逐手公开流向/.test((p.querySelector('h3') || {}).textContent || ''));
    if (!p4) return { rows: 0, reroutes: 0 };
    const tables = Array.from(p4.querySelectorAll('table.data'));
    const flowTable = tables.find((t) => /公开流向/.test(t.querySelector('thead') && t.querySelector('thead').textContent || '')) || tables[0];
    const rows = flowTable.querySelectorAll('tbody tr');
    return {
      rows: rows.length,
      reroutes: flowTable.querySelectorAll('tbody tr .pill.warn').length
    };
  });
  check('⑥ 信息边界流向表：10 条公开流向（9 传递 + 1 改派）', flowInfo.rows === 10 && flowInfo.reroutes === 1, JSON.stringify(flowInfo));
  await page.click('.vs-btn[data-view="S2"]');
  await page.waitForTimeout(250);
  const maskedInfo = await page.evaluate(() => {
    const panels = Array.from(document.querySelectorAll('#tab-ring .panel-card'));
    const p4 = panels.find((p) => /逐手公开流向/.test((p.querySelector('h3') || {}).textContent || ''));
    if (!p4) return { ok: false, reason: 'panel4 missing' };
    const ids = Array.from(p4.querySelectorAll('.card-id, td.mono')).map((e) => e.textContent.trim()).filter((t) => /^R0\d$/.test(t));
    return { ok: /身份保密/.test(p4.textContent) && /席位视图（牌张身份列遮蔽/.test(p4.textContent), leakedIds: ids };
  });
  check('⑥ 切 S2 席位视图：公开流向仍在但 R 卡身份不泄露', maskedInfo.ok && maskedInfo.leakedIds.length === 0, JSON.stringify(maskedInfo).slice(0, 200));
  await shot(page, '11b-ring-lab-S2-masked');
  await page.click('.vs-btn[data-view="REFEREE"]');
  await page.waitForTimeout(250);
  await shot(page, '11-ring-lab');

  // 从⑥一键跳到主桌环剧本 A，用「单步重放」走完 28 个动作做端到端复查
  await page.click('#tab-ring [data-act="r-go-table"][data-key="ringReverse"]');
  await page.waitForFunction(() => document.querySelector('#t-scenario-select') && document.querySelector('#t-scenario-select').value === 'ringReverse', { timeout: 5000 });
  check('⑥ 跳转后主桌场景选择器为 ringReverse', true);
  for (let i = 0; i < 28; i++) {
    await page.click('#tab-table [data-act="t-step"]');
  }
  await page.waitForFunction(() => document.querySelector('#t-progress') && /28\/28/.test(document.querySelector('#t-progress').textContent), { timeout: 8000 });
  const endState = await page.evaluate(() => {
    const rows = Array.from(document.querySelectorAll('#tab-table table.ledger-ring tbody tr'));
    const last = rows[rows.length - 1];
    const q = (sel) => document.querySelector(sel);
    return {
      lastBoxAfter: last && last.querySelector('td:nth-child(7) strong') ? last.querySelector('td:nth-child(7) strong').textContent.trim() : null,
      conserved: !!q('#t-conservation .pill.ok'),
      consText: q('#t-conservation').textContent.replace(/\s+/g, ' '),
      pubCount: q('#tab-table .exchange-zone > div:first-child') ? q('#tab-table .exchange-zone > div:first-child').textContent.trim() : null,
      pubIds: Array.from(document.querySelectorAll('#tab-table .exchange-zone .card-id')).map((e) => e.textContent.trim()),
      counts: ['S1', 'S2', 'S3'].map((sid) => {
        const pill = q('#tab-table .seat-' + sid.toLowerCase() + ' .seat-zone-label .pill');
        return pill ? pill.textContent.trim() : null;
      }),
      headerRing: q('#header-ring-label') ? q('#header-ring-label').textContent.trim() : null,
      discardRows: document.querySelectorAll('#tab-table table.ledger-ring tr.row-discard').length,
      reverseRows: document.querySelectorAll('#tab-table table.ledger-ring tr.row-reverse').length,
      ringHead: Array.from(document.querySelectorAll('#tab-table table.ledger-ring thead th')).map((th) => th.textContent.trim()),
      provenanceRows: document.querySelectorAll('#tab-table .panel-card table.data tbody tr').length
    };
  });
  check('环剧本 A 走完 28 步：末行盒后=0（每手剩余牌数复查）', endState.lastBoxAfter === '0', 'lastBoxAfter=' + endState.lastBoxAfter);
  check('环剧本 A 终点牌张身份全桌守恒', endState.conserved && /9 = 私牌\(4\+2\+2\) \+ 在盒 0 \+ 暂存 0 \+ 公开 1/.test(endState.consText), endState.consText.slice(0, 160));
  check('具体情形：反向后再启一轮，公共弃牌堆恰为 R04 一张', endState.pubCount === '1' && endState.pubIds.join(',') === 'R04', 'pub=' + endState.pubCount + ' [' + endState.pubIds.join(',') + ']');
  check('环剧本 A 终点新手牌计数 S1=4 S2=2 S3=2（R01/R03/R05/R08 等）',
    endState.counts.join('|') === '4 张|2 张|2 张', endState.counts.join('|'));
  check('顶部方向条随即时换向变为 D1（S1→S3→S2→S1）', endState.headerRing === 'S1→S3→S2→S1', endState.headerRing);
  check('台账环列存在且高亮弃传/换向行（弃传≥1、换向≥1）',
    endState.ringHead.indexOf('环序 / 收件') === 8 && endState.discardRows >= 1 && endState.reverseRows >= 1,
    'ringHeadIdx=' + endState.ringHead.indexOf('环序 / 收件') + ' discard=' + endState.discardRows + ' reverse=' + endState.reverseRows);
  await shot(page, '12-table-ring-end');

  // A/B 开关在主桌上的闸门：关闭新能力后换向/语义/跳席控件禁用
  await page.uncheck('#tab-table [data-change="t-extras"]');
  await page.waitForFunction(() => {
    const cb = document.querySelector('#tab-table [data-change="t-extras"]');
    return cb && cb.checked === false;
  }, { timeout: 5000 });
  const gateDisabled = await page.evaluate(() => ({
    reverse: document.querySelector('#tab-table [data-act="t-reverse"]').disabled,
    mode: document.querySelector('#tab-table [data-change="t-reverse-mode"]').disabled,
    skip: document.querySelector('#tab-table [data-change="t-skip"]').disabled,
    discard: document.querySelector('#tab-table [data-act="t-discard"]').disabled,
    ringPillOff: /新能力关 · 固定原环/.test(document.querySelector('#tab-table .dir-strip').textContent)
  }));
  check('关闭新能力：换向/语义/跳席控件禁用且方向条显示固定原环',
    gateDisabled.reverse && gateDisabled.mode && gateDisabled.skip && gateDisabled.discard && gateDisabled.ringPillOff,
    JSON.stringify(gateDisabled));
  await shot(page, '13-table-extras-off');
  await page.check('#tab-table [data-change="t-extras"]');
  await page.waitForFunction(() => {
    const cb = document.querySelector('#tab-table [data-change="t-extras"]');
    return cb && cb.checked === true && !document.querySelector('#tab-table [data-act="t-reverse"]').disabled;
  }, { timeout: 5000 });
  await page.selectOption('#tab-table [data-change="t-reverse-mode"]', 'deferred');
  await page.waitForFunction(() => /B 保留原轮次至交接/.test(document.querySelector('#tab-table .dir-strip').textContent), { timeout: 5000 });
  check('重新启用并切换语义 B：方向条即时显示 deferred 策略 pill', true);
  await shot(page, '14-table-ring-deferred-mode');

  // 语义 B（deferred）剧本 ringReverseHold：从⑥一键跳转主桌并走完 28 步，
  // 复查「保留原轮次至交接」走完后的每手剩余牌数（应与 A 的 4/2/2 不同：2/3/3）
  await page.click('[data-tab="ring"]');
  await page.waitForSelector('#tab-ring .ring-cell-card', { timeout: 5000 });
  await page.click('#tab-ring [data-act="r-go-table"][data-key="ringReverseHold"]');
  await page.waitForFunction(() => document.querySelector('#t-scenario-select') &&
    document.querySelector('#t-scenario-select').value === 'ringReverseHold', { timeout: 5000 });
  check('⑥ 跳转后主桌场景选择器为 ringReverseHold（语义 B 剧本）', true);
  for (let i = 0; i < 28; i++) {
    await page.click('#tab-table [data-act="t-step"]');
  }
  await page.waitForFunction(() => document.querySelector('#t-progress') &&
    /28\/28/.test(document.querySelector('#t-progress').textContent), { timeout: 8000 });
  const holdState = await page.evaluate(() => {
    const rows = Array.from(document.querySelectorAll('#tab-table table.ledger-ring tbody tr'));
    const last = rows[rows.length - 1];
    const q = (sel) => document.querySelector(sel);
    return {
      ledgerRows: rows.length,
      lastBoxAfter: last && last.querySelector('td:nth-child(7) strong') ? last.querySelector('td:nth-child(7) strong').textContent.trim() : null,
      conserved: !!q('#t-conservation .pill.ok'),
      consText: q('#t-conservation').textContent.replace(/\s+/g, ' '),
      pubIds: Array.from(document.querySelectorAll('#tab-table .exchange-zone .card-id')).map((e) => e.textContent.trim()),
      counts: ['S1', 'S2', 'S3'].map((sid) => {
        const pill = q('#tab-table .seat-' + sid.toLowerCase() + ' .seat-zone-label .pill');
        return pill ? pill.textContent.trim() : null;
      }),
      headerRing: q('#header-ring-label') ? q('#header-ring-label').textContent.trim() : null,
      dirStrip: q('#tab-table .dir-strip') ? q('#tab-table .dir-strip').textContent.replace(/\s+/g, ' ') : '',
      reverseRows: document.querySelectorAll('#tab-table table.ledger-ring tr.row-reverse').length,
      discardRows: document.querySelectorAll('#tab-table table.ledger-ring tr.row-discard').length
    };
  });
  check('环剧本 B 走完 28 步：台账 28 行且末行盒后=0', holdState.ledgerRows === 28 && holdState.lastBoxAfter === '0',
    'rows=' + holdState.ledgerRows + ' lastBox=' + holdState.lastBoxAfter);
  check('环剧本 B 终点牌张身份全桌守恒：9 = 私牌(2+3+3) + 在盒 0 + 暂存 0 + 公开 1',
    holdState.conserved && /9 = 私牌\(2\+3\+3\) \+ 在盒 0 \+ 暂存 0 \+ 公开 1/.test(holdState.consText), holdState.consText.slice(0, 160));
  check('环剧本 B 公共弃牌堆恰为 R04 一张', holdState.pubIds.join(',') === 'R04', 'pub=[' + holdState.pubIds.join(',') + ']');
  check('A/B 语义对照：B 终点新手牌计数 S1=2 S2=3 S3=3（A 为 4/2/2，差异来自换向语义）',
    holdState.counts.join('|') === '2 张|3 张|3 张', holdState.counts.join('|'));
  check('环剧本 B 交接走完后顶环落为 D1 且方向条保留「B 保留原轮次至交接」标记',
    holdState.headerRing === 'S1→S3→S2→S1' && /B 保留原轮次至交接/.test(holdState.dirStrip) &&
    holdState.reverseRows === 1 && holdState.discardRows === 1,
    holdState.headerRing + ' | ' + holdState.dirStrip.slice(0, 120));
  await shot(page, '15-table-ring-hold-end');

  // 手动环控接线：切回 canonical 干净开局，用「跳席」下拉 + 换向按钮真实点击，
  // 覆盖下拉框 → Table.skip → 手动 t-pass 的路径（剧本 t-step 的 skip 由动作对象携带，不走此接线），
  // 验证「反向传牌与跳过一席同时发生」时收件环按新环重算，并经过下家密封需开包的边界
  await page.selectOption('#t-scenario-select', 'canonical');
  await page.waitForFunction(() => document.querySelector('#t-scenario-select').value === 'canonical', { timeout: 5000 });
  await page.selectOption('#tab-table [data-change="t-skip"]', '1');
  await page.waitForFunction(() => /席1 跳 1 席 → 席3/.test(document.querySelector('#tab-table .ring-options .small.muted').textContent), { timeout: 5000 });
  check('手动跳席控件：D0 下 skip=1 预测 S1 越过紧邻下家 S2 → 席3', true);
  await page.click('#tab-table .box-cards [data-card="K01"]');
  await page.waitForFunction(() => {
    const b = document.querySelector('#tab-table [data-act="t-pass"]');
    return b && !b.disabled && /→ 席3（跳1）/.test(b.textContent);
  }, { timeout: 5000 });
  await page.click('#tab-table [data-act="t-reverse"]');
  await page.waitForFunction(() => /席1 跳 1 席 → 席2/.test(document.querySelector('#tab-table .ring-options .small.muted').textContent), { timeout: 5000 });
  await page.waitForFunction(() => {
    const b = document.querySelector('#tab-table [data-act="t-pass"]');
    return b && !b.disabled && /→ 席2（跳1）/.test(b.textContent);
  }, { timeout: 5000 });
  await page.click('#tab-table [data-act="t-pass"]');
  await page.waitForFunction(() => {
    const rows = document.querySelectorAll('#tab-table table.ledger-ring tbody tr');
    const last = rows[rows.length - 1];
    return rows.length === 3 && last && /pass/.test(last.querySelectorAll('td')[1].textContent) &&
      last.querySelector('.ring-cell') && /席1→席3→席2 → 席2/.test(last.querySelector('.ring-cell').textContent) &&
      last.querySelectorAll('.ring-skip').length === 1;
  }, { timeout: 8000 });
  const skipLeg1 = await page.evaluate(() => {
    const last = document.querySelector('#tab-table table.ledger-ring tbody tr:last-child');
    return {
      box: last.querySelector('td:nth-child(7) strong').textContent.trim(),
      holder: last.querySelectorAll('td')[7].textContent.replace(/\s+/g, ' ').trim(),
      ring: last.querySelector('.ring-cell').textContent.replace(/\s+/g, ' ').trim(),
      cons: document.querySelector('#t-conservation').textContent.replace(/\s+/g, ' ')
    };
  });
  check('手动组合①：D1+skip1 传递行重算 S1→席2（跳过新环紧邻席3），盒余 11、持盒 S2 密封且守恒',
    skipLeg1.box === '11' && /^S2/.test(skipLeg1.holder) && /跳1/.test(skipLeg1.ring) &&
    /12 = 私牌\(1\+0\+0\) \+ 在盒 11/.test(skipLeg1.cons), JSON.stringify(skipLeg1));
  await page.click('#tab-table [data-act="t-open"]');
  await page.waitForFunction(() => {
    const rows = document.querySelectorAll('#tab-table table.ledger-ring tbody tr');
    return rows.length === 4 && /openPack/.test(rows[rows.length - 1].querySelectorAll('td')[1].textContent);
  }, { timeout: 8000 });
  await page.click('#tab-table .box-cards [data-card="K02"]');
  await page.waitForFunction(() => {
    const b = document.querySelector('#tab-table [data-act="t-pass"]');
    return b && !b.disabled && /→ 席3（跳1）/.test(b.textContent);
  }, { timeout: 5000 });
  await page.click('#tab-table [data-act="t-pass"]');
  await page.waitForFunction(() => {
    const rows = document.querySelectorAll('#tab-table table.ledger-ring tbody tr');
    const last = rows[rows.length - 1];
    return rows.length === 6 && last && /pass/.test(last.querySelectorAll('td')[1].textContent) &&
      /席1→席3→席2 → 席3/.test(last.querySelector('.ring-cell').textContent) &&
      last.querySelectorAll('.ring-skip').length === 1;
  }, { timeout: 8000 });
  const skipLeg2 = await page.evaluate(() => {
    const last = document.querySelector('#tab-table table.ledger-ring tbody tr:last-child');
    return {
      box: last.querySelector('td:nth-child(7) strong').textContent.trim(),
      holder: last.querySelectorAll('td')[7].textContent.replace(/\s+/g, ' ').trim(),
      ring: last.querySelector('.ring-cell').textContent.replace(/\s+/g, ' ').trim(),
      cons: document.querySelector('#t-conservation').textContent.replace(/\s+/g, ' ')
    };
  });
  check('手动组合②：S2 开包后 D1+skip1 重算 S2→席3（跳过 S1），盒余 10 且 12=私(1+1+0)+盒10 守恒',
    skipLeg2.box === '10' && /^S3/.test(skipLeg2.holder) && /跳1/.test(skipLeg2.ring) &&
    /12 = 私牌\(1\+1\+0\) \+ 在盒 10/.test(skipLeg2.cons), JSON.stringify(skipLeg2));
  await shot(page, '16-table-skip-reverse-manual');

  // 自定义/内置参考输入载入（直接对 hidden input 设文件）
  await page.setInputFiles('#file-input', path.join(ROOT, 'data', 'reference-input.json'));
  await page.waitForTimeout(600);
  const toast = await page.textContent('#toast');
  check('载入参考输入文件成功提示', /已载入参考输入/.test(toast), toast);

  // 导出 round-order（会触发下载；只验证不报错）
  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 8000 }).catch(() => null),
    page.click('#btn-export-order')
  ]);
  check('「存下本轮次序」触发 JSON 下载', !!download, download ? download.suggestedFilename() : 'no download');

  check('浏览器无未捕获 pageerror', pageErrors.length === 0, pageErrors.join(' | ').slice(0, 300));
  const realConsoleErrors = consoleErrors.filter((t) => !/Failed to load resource.*favicon/i.test(t));
  check('浏览器控制台无错误', realConsoleErrors.length === 0, realConsoleErrors.join(' | ').slice(0, 300));

  await browser.close();

  const failed = results.filter((r) => !r.ok);
  console.log('\n============================================================');
  console.log(' 浏览器冒烟：' + (results.length - failed.length) + ' 通过 / ' + failed.length + ' 失败（URL: ' + URL + '）');
  console.log(' 截图目录：' + SHOT_DIR + '（前缀 ' + PREFIX + '）');
  console.log('============================================================');
  process.exit(failed.length === 0 ? 0 : 1);
})().catch((e) => { console.error('SMOKE HARNESS ERROR', e); process.exit(2); });
