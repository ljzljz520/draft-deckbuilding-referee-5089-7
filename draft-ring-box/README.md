# 三人环传 · 轮抽小牌盒（draft-ring-box）

一个**零依赖、纯静态**的图形应用：三人围坐，一只小牌盒沿 `S1 → S2 → S3 → S1` 环传；
两次外观完全相同的撤牌分别发生在「下家开包之前」与「查看私牌之后」，信息状态不同、规则后果不同；
v1.1 新增**轮次换向（A 即时重排 / B 延后至交接两种语义）、弃传入公共堆、跳过一席重算收件环**，
并提供第⑥标签「换向·弃传实验室」的 15 项 RingLab 验收、A/B 开关对照、行动先后交换与最后两席守恒证书；
附带参考输入、独立计算的每手剩余牌数预期、可执行断言与实际输出，以及真实浏览器冒烟。

## 打开方式（虚拟桌面直接可用）

- **最简单**：文件管理器进入本目录，双击 `index.html`（`file://` 即可，数据已内嵌，无需安装依赖、无需联网、无需构建）。
- **本地服务器**（需 Node ≥ 18）：

  ```bash
  node serve.js        # 或 npm start，然后浏览器开 http://127.0.0.1:8080
  ```

详细加载步骤、六个标签页导览、**如何查看每手剩余牌数**、换向/弃传玩法与复现命令见
**[`docs/使用指南.md`](docs/使用指南.md)**。

## 六个标签页

1. **环传牌桌**：先选一张 → 再传递/弃传余牌；顶部可选 4 个演示剧本（含两个环传剧本），环控栏提供新能力开关、A/B 换向语义、跳席选择；实时方向条、每手剩余牌数台账（环序/收件列）、匿名牌堆来源链、公开弃牌堆、守恒仪表、事件日志；可单步/自动回放剧本。
2. **撤牌对照**：两个同款撤牌按钮 —— A（开包前）撤牌成功并可换 K07；B（查看私牌后）被拒 `WITHDRAW_CONTENT_VIEWED`，可锁手或按种子桌规重新发包，两分支均守恒。
3. **并发换选实验**：最后两席同时改选 B02；锁定交接（2 交错全安全）、安全可撤销预约（6 交错全安全）、朴素预约（6/6 双取事故复现）+ 20 个交错矩阵与逐步演练。
4. **三人练习局**：每人 3 张共 9 张；9 手剩余牌数预期表（含所属玩家与公开时点）；追踪牌 **T09 在第 3 次传牌后 seq=8 回到 S1**。
5. **台账与断言**：引擎台账与独立预期逐行 ✓/✗（含两个 28 行环传剧本，环序列对账）；浏览器内运行 54 项 verifyAll 断言；展示 Node 实际输出存档（59 项）。
6. **换向·弃传实验室**：RingLab 实时报告 15 项验收 —— 12 格跳席收件矩阵、A/B 换向边界与 9 手逐手对照、同一输入开关新能力的每手盒余 A/B、逐手公开流向与来源链（席位视图遮蔽身份）、两对行动先后交换、最后两席改选守恒证书；可一键跳到主桌操作对应剧本。

## 验证

```bash
npm run expected  # 独立计算器重算 data/reference-expected.json（含 expected.ringExtras 独立环计算器）
npm run ring      # RingLab 15 项环传验收，写 tests/ring-extras-results.json 与 ring-extras-output.txt
npm run build     # 生成浏览器内嵌数据（含环传结果）与 round-order 示例（含 parity 校验）
npm test          # node tests/assertions.cjs —— 59 通过 / 0 失败（verifyAll 54 通过 / 0 失败）
npm run check     # 全部 JS 语法检查
npm run refresh   # 预期 → 环验收 → 构建 → 断言存档 → 再构建 一条龙
```

- 断言实际输出：[`tests/actual-output.txt`](tests/actual-output.txt)（**59/0**，verifyAll 54/0）。
- 环传验收结果（「这项结果」产物）：[`tests/ring-extras-results.json`](tests/ring-extras-results.json)（**15/15**）与 [`tests/ring-extras-output.txt`](tests/ring-extras-output.txt)。
- 真实 Chromium 冒烟：[`tests/browser-smoke.cjs`](tests/browser-smoke.cjs)，最新环传版 **62/62** 全过（含⑥实验室 15 项、A/B 两个环剧本各 28 步真实点击端到端、手动「换向+跳席」组合两段重算、开关闸门、S2 身份遮蔽），存档 [`tests/browser-smoke-ring-output.txt`](tests/browser-smoke-ring-output.txt)，截图 `tests/screenshots/ring-*.png`（17 张，含 `ring-15-table-ring-hold-end.png` 的 B 语义终点 2/3/3、`ring-16-table-skip-reverse-manual.png` 的 D1+skip1 收件重算）；早期 file:// 与 http:// 各 34/34 存档见 `tests/browser-smoke-output.txt`、`tests/browser-smoke-http-output.txt`。

## 目录要点

```
index.html              应用入口（经典脚本顺序加载，file:// 可用；含⑥标签与 ring-results-data.js）
serve.js                零依赖静态服务器
assets/engine.js        规则引擎 UMD（状态机/守恒/视图/轨迹/并发实验室/环传内核/RingLab/verifyAll）
assets/app.js           六标签 UI 控制器（含 Ring 实验室渲染与环控接线）
assets/styles.css       样式（撤牌按钮、环控栏、环列高亮、跳席矩阵等）
assets/*-data.js        build 生成的内嵌参考输入/预期/环传结果/实际输出
data/reference-input.json      参考输入（单一事实源，7 剧本 + ringExtrasLab A/B 与顺序交换配置）
data/reference-expected.json   独立预期值（含 ringExtras 独立环计算器结果）
data/round-order.example.json  本轮次序存档示例
tests/compute-expected.cjs      独立预期计算器（含不依赖引擎的环状态机）
tests/ring-extras-check.cjs     RingLab 15 项验收与结果产物写入
tests/ring-extras-results.json  环传验收结果（内嵌为 DRAFT_RING_RESULTS）
tests/                  独立预期计算、断言、构建、浏览器冒烟与输出存档
docs/使用指南.md         完整使用与验证文档
```

应用运行不依赖任何 npm 包；`tests/browser-smoke.cjs` 仅在可选的浏览器验证时需要 Playwright。
