# 三人环传 · 轮抽小牌盒（draft-ring-box）

一个**零依赖、纯静态**的图形应用：三人围坐，一只小牌盒沿 `S1 → S2 → S3 → S1` 环传；
两次外观完全相同的撤牌分别发生在「下家开包之前」与「查看私牌之后」，信息状态不同、规则后果不同；
附带参考输入、独立计算的每手剩余牌数预期、可执行断言与实际输出，以及真实浏览器冒烟。

## 打开方式（虚拟桌面直接可用）

- **最简单**：文件管理器进入本目录，双击 `index.html`（`file://` 即可，数据已内嵌，无需安装依赖、无需联网、无需构建）。
- **本地服务器**（需 Node ≥ 18）：

  ```bash
  node serve.js        # 或 npm start，然后浏览器开 http://127.0.0.1:8080
  ```

详细加载步骤、六个标签页导览、**如何查看每手剩余牌数**、规则口径与复现命令见
**[`docs/使用指南.md`](docs/使用指南.md)**。

## 六个标签页

1. **环传牌桌**：先选一张 → 再传递余牌；可选直传 / 换向 / 跳过一席 / 换向并跳席 / 收回本席，并可在「按新席重排待传牌」与「保留原轮次直至交接」两套换向策略间切换；席位视图按信息边界脱敏；匿名盒来源（换向后仍可核对）、实时每手剩余牌数台账、公开流向、守恒仪表、事件日志；可单步/自动回放 12 张参考剧本。
2. **撤牌对照**：两个同款撤牌按钮 —— A（开包前）撤牌成功并可换 K07；B（查看私牌后）被拒 `WITHDRAW_CONTENT_VIEWED`，可锁手或按种子桌规重新发包，两分支均守恒。
3. **并发换选实验**：最后两席同时改选 B02；锁定交接（2 交错全安全）、安全可撤销预约（6 交错全安全）、朴素预约（6/6 双取事故复现）+ 20 个交错矩阵与逐步演练。
4. **三人练习局**：每人 3 张共 9 张；9 手剩余牌数预期表（含所属玩家与公开时点）；追踪牌 **T09 在第 3 次传牌后 seq=8 回到 S1**。
5. **换向与跳席**：五人小牌盒剧本 —— 跳席重算收件环、换向+跳席同时发生、**换向策略 A/B（重排待传牌 vs 保留原轮次，可切换逐手对比）**、能力开关（同一输入关闭/启用）、最后两席同时改选；逐手公开流向（只登记席位与张数，不泄露未选手牌身份），每手剩余牌数引擎实际 vs 独立预期并排，匿名盒来源核对。
6. **台账与断言**：引擎台账与独立预期逐行 ✓/✗；浏览器内运行 78 项断言；展示 Node 实际输出存档。

## 验证

```bash
npm test          # node tests/assertions.cjs —— 82 通过 / 0 失败（verifyAll 78）
npm run expected  # 独立计算器重算 data/reference-expected.json
npm run build     # 生成浏览器内嵌数据与 data/round-order.example.json（含 parity 校验）
npm run check     # 全部 JS 语法检查
npm run refresh   # 预期 → 构建 → 断言存档 → 再构建 一条龙
```

- 断言实际输出：[`tests/actual-output.txt`](tests/actual-output.txt)（82/0）。
- 真实 Chromium 冒烟：[`tests/browser-smoke.cjs`](tests/browser-smoke.cjs)，`file://` 与 `http://` 均 **44/44**，存档 `tests/browser-smoke-output.txt`、`tests/browser-smoke-http-output.txt`，截图在 `tests/screenshots/`。

## 目录要点

```
index.html              应用入口（经典脚本顺序加载，file:// 可用）
serve.js                零依赖静态服务器
assets/engine.js        规则引擎 UMD（状态机/守恒/视图/轨迹/并发实验室/verifyAll）
assets/app.js           六标签 UI 控制器
assets/styles.css      样式（两个撤牌按钮同款 .btn-withdraw）
assets/*-data.js        build 生成的内嵌参考输入/预期/实际输出
data/reference-input.json      参考输入（单一事实源，12 剧本）
data/reference-expected.json   独立预期值
data/round-order.example.json  本轮次序存档示例
tests/                  独立预期计算、断言、构建、浏览器冒烟与输出存档
docs/使用指南.md         完整使用与验证文档
```

应用不依赖任何 npm 包即可运行；`tests/browser-smoke.cjs` 仅在可选的浏览器验证时需要 Playwright。
