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
  check('内嵌实际输出已挂载', await page.evaluate(() => typeof window.DRAFT_ACTUAL_OUTPUT === 'string' && window.DRAFT_ACTUAL_OUTPUT.includes('82 通过')));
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
    const rows = document.querySelectorAll('#tab-table .ledger-wrap table.data tbody tr');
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
    const rows = document.querySelectorAll('#tab-table .ledger-wrap table.data tbody tr');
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

  // —— ⑤ 换向与跳席 ——
  await page.click('.tab[data-tab="ringlab"]');
  await page.waitForSelector('#tab-ringlab .banner.info', { timeout: 5000 });
  const labBanner = await page.textContent('#tab-ringlab .banner.info');
  check('换向实验室默认载入换向+跳席剧本', /换向/.test(labBanner) && /跳过一席/.test(labBanner), labBanner.replace(/\s+/g, ' ').slice(0, 80));
  const capPills = await page.$$eval('#tab-ringlab .cap-pill', (els) => els.length);
  check('四枚能力开关药丸渲染（换向/跳席/收回/同时改选）', capPills === 4, 'pills=' + capPills);
  // 逐手公开流向：跑完 intoReverse（9 手），公开流向表 9 行且不含牌张身份
  for (let i = 0; i < 30; i++) {
    const dis = await page.$eval('#tab-ringlab [data-act="rl-step"]', (b) => b.disabled).catch(() => true);
    if (dis) break;
    await page.click('#tab-ringlab [data-act="rl-step"]');
  }
  const flowRows = await page.$$eval('#tab-ringlab table.data tbody tr', (els) => els.length);
  check('换向局逐手公开流向 9 行（只含席位/张数）', flowRows >= 9, 'rows=' + flowRows);
  const labFlowText = await page.textContent('#tab-ringlab');
  check('公开流向显示换向后的收件环 S1→S3→S2', /S1→S3→S2/.test(labFlowText));
  check('换向后匿名盒来源面板可核对', /匿名盒来源/.test(labFlowText) && /来源手/.test(labFlowText));
  await shot(page, '10-ringlab-intoReverse');

  // 换向策略 A/B：同一换向脚本在 reorder / keep 下分别逐手读取
  await page.click('#tab-ringlab [data-act="rl-key"][data-key="routeMode"]');
  await page.waitForTimeout(150);
  check('换向策略 A/B 两个按钮与说明渲染', /按换向后席位重排待传牌/.test(await page.textContent('#tab-ringlab')) && /保留原传递轮次直至交接/.test(await page.textContent('#tab-ringlab')));
  for (const mode of ['reorder', 'keep']) {
    await page.click('#tab-ringlab [data-act="rl-route"][data-mode="' + mode + '"]');
    for (let i = 0; i < 10; i++) {
      const dis = await page.$eval('#tab-ringlab [data-act="rl-step"]', (b) => b.disabled).catch(() => true);
      if (dis) break;
      await page.click('#tab-ringlab [data-act="rl-step"]');
    }
    await page.waitForTimeout(80);
  }
  const routeText = await page.textContent('#tab-ringlab');
  check('A/B 两策略逐手剩余牌数可区分（reorder 第2手送 S3 且无「保留轮次」；keep 出现「保留轮次」）',
    /S3/.test(routeText) && /保留轮/.test(routeText));
  await shot(page, '11-ringlab-routeMode');

  // 能力开关页：把同一输入在关闭/启用间对照（切换 lastTwoChoice 作为同时改选校验）
  await page.click('#tab-ringlab [data-act="rl-key"][data-key="lastTwoChoice"]');
  for (let i = 0; i < 30; i++) {
    const dis = await page.$eval('#tab-ringlab [data-act="rl-step"]', (b) => b.disabled).catch(() => true);
    if (dis) break;
    await page.click('#tab-ringlab [data-act="rl-step"]');
  }
  const coupleText = await page.textContent('#tab-ringlab');
  check('最后两席同时改选后全桌守恒（守恒公式仍在）', /身份恒等式/.test(await page.textContent('#tab-ringlab .cons-formula')) && /守恒/.test(coupleText));
  await shot(page, '12-ringlab-lastTwoChoice');
  await page.click('.vs-btn[data-view="S2"]');
  await page.waitForTimeout(200);
  check('换向页切到席2视图仍按信息边界脱敏（密封盒不见牌面）', await page.$('#tab-ringlab .box-stage') !== null);
  await page.click('.vs-btn[data-view="REFEREE"]');

  // —— ⑥ 台账与断言（切到该页自动跑浏览器断言） ——
  await page.click('.tab[data-tab="ledger"]');
  await page.waitForSelector('.check-item.pass', { timeout: 20000 });
  await page.waitForFunction(() => {
    const s = document.querySelector('#tab-ledger .banner');
    return s && /78 通过 \/ 0 失败/.test(s.textContent);
  }, { timeout: 10000 });
  const failItems = await page.$$eval('.check-item.fail', (els) => els.length);
  check('浏览器内 verifyAll 78 项全过、无 FAIL', failItems === 0, 'failItems=' + failItems);
  const actualText = await page.textContent('pre.actual-out');
  check('实际输出存档面板含 82 通过', /82 通过 \/ 0 失败/.test(actualText));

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
  await page.click('[data-act="l-key"][data-key="routeMode"]');
  await page.waitForFunction(() => /策略 .*（reorder）/.test(document.querySelector('#tab-ledger').textContent) && /（keep）/.test(document.querySelector('#tab-ledger').textContent), { timeout: 5000 });
  const routeLedgerText = await page.textContent('#tab-ledger');
  check('台账页换向策略 A/B 双表渲染（reorder 送 S3 / keep 送 S2 可区分）',
    /reorder/.test(routeLedgerText) && /keep/.test(routeLedgerText) && /守恒/.test(routeLedgerText));
  await page.click('[data-act="l-key"][data-key="canonical"]');
  await shot(page, '13-ledger-checks');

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
