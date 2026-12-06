/* 本文件由 tests/build.cjs 从 tests/ring-extras-results.json 生成，请勿手改 */
(function (g) { g.DRAFT_RING_RESULTS = {
  "artifact": "draft-ring-box/ring-extras-results",
  "engineVersion": "1.1.0",
  "generatedBy": "assets/engine.js RingLab.buildReport（Node tests/ring-extras-check.cjs 与浏览器⑥标签共用）",
  "checks": [
    {
      "id": "skip-ring-recompute",
      "name": "反向传牌 + 跳过一席同时发生：收件环按换向后环序重算（D1 S1 skip1→S2；D1 S2 skip1→S3）",
      "ok": true,
      "detail": "{\"ring\":\"换向 D1\",\"order\":[\"S1\",\"S3\",\"S2\"],\"seat\":\"S1\",\"skip\":1,\"steps\":2,\"recipient\":\"S2\",\"skipped\":\"S3\"} / {\"ring\":\"换向 D1\",\"order\":[\"S1\",\"S3\",\"S2\"],\"seat\":\"S2\",\"skip\":1,\"steps\":2,\"recipient\":\"S3\",\"skipped\":\"S1\"}"
    },
    {
      "id": "skip-matrix-complete",
      "name": "跳席矩阵覆盖 2 环序 × 3 席 × 2 跳席 = 12 个收件结果",
      "ok": true,
      "detail": "rows=12"
    },
    {
      "id": "policy-immediate-reroutes",
      "name": "策略A『按换向后席位重排待传牌』：换向行持盒后由 S3 重算为 S1，手#2 留 rerouted 审计",
      "ok": true,
      "detail": "immediateReverseRow={\"holderBefore\":\"S3\",\"holderAfter\":\"S1\",\"directionAfter\":[\"S1\",\"S3\",\"S2\"]} reroute=[{\"handNo\":2,\"seat\":\"S2\",\"cardId\":\"R02\",\"from\":\"S2\",\"oldTo\":\"S3\",\"newTo\":\"S1\",\"skip\":0}]"
    },
    {
      "id": "policy-deferred-keeps-leg",
      "name": "策略B『保留原传递轮次直至交接』：换向行持盒后仍为 S3、环序不变，S3 开包后才提交 D1",
      "ok": true,
      "detail": "deferredReverseRow={\"holderBefore\":\"S3\",\"holderAfter\":\"S3\",\"directionAfter\":[\"S1\",\"S2\",\"S3\"]} committedAfterOpen=true"
    },
    {
      "id": "policy-both-conserved",
      "name": "两策略全程每动作牌张身份守恒，终点计数各自闭合",
      "ok": true,
      "detail": "immediate={\"private\":{\"S1\":4,\"S2\":2,\"S3\":2},\"box\":0,\"pending\":0,\"public\":1} deferred={\"private\":{\"S1\":2,\"S2\":3,\"S3\":3},\"box\":0,\"pending\":0,\"public\":1}"
    },
    {
      "id": "policy-per-hand-counts",
      "name": "两策略每手传递后盒余同为 8..0（差异只在收件流向与取牌席位），可逐手复查",
      "ok": true,
      "detail": "#1 盒余8/8 流向 S1→S2 vs S1→S2；#2 盒余7/7 流向 S2→S1 vs S2→S3；#3 盒余6/6 流向 S1→S2 vs S3→S1；#4 盒余5/5 流向 S2→S1 vs S1→S3；#5 盒余4/4 流向 S1→S3 vs S3→S2；#6 盒余3/3 流向 S3→S2 vs S2→S1；#7 盒余2/2 流向 S2→S1 vs S1→S3；#8 盒余1/1 流向 S1→S3 vs S3→S2；#9 盒余0/0 流向 S3→S2 vs S2→S1"
    },
    {
      "id": "provenance-after-reversal",
      "name": "换向后仍可核对匿名牌堆来源：链含 9 手、换向审计与改派记录",
      "ok": true,
      "detail": "chain=9 reversals=1 routes=10"
    },
    {
      "id": "ab-gates-when-off",
      "name": "关闭新能力时换向/弃传/跳席三个新动作均被 RING_EXTRAS_DISABLED 拒绝且状态不变",
      "ok": true,
      "detail": "[{\"op\":\"reverseDirection\",\"ok\":false,\"code\":\"RING_EXTRAS_DISABLED\",\"stateUnchanged\":true},{\"op\":\"discardPass\",\"ok\":false,\"code\":\"RING_EXTRAS_DISABLED\",\"stateUnchanged\":true},{\"op\":\"pass\",\"ok\":false,\"code\":\"RING_EXTRAS_DISABLED\",\"stateUnchanged\":true}]"
    },
    {
      "id": "ab-off-legacy-counts",
      "name": "同输入关闭新能力：旧环序 9 手盒余 8..0，终态私牌 3/3/3、公共弃牌 0",
      "ok": true,
      "detail": "{\"perHand\":[{\"handNo\":1,\"boxRemaining\":8,\"seat\":\"S1\",\"to\":\"S2\",\"outcome\":\"kept\"},{\"handNo\":2,\"boxRemaining\":7,\"seat\":\"S2\",\"to\":\"S3\",\"outcome\":\"kept\"},{\"handNo\":3,\"boxRemaining\":6,\"seat\":\"S3\",\"to\":\"S1\",\"outcome\":\"kept\"},{\"handNo\":4,\"boxRemaining\":5,\"seat\":\"S1\",\"to\":\"S2\",\"outcome\":\"kept\"},{\"handNo\":5,\"boxRemaining\":4,\"seat\":\"S2\",\"to\":\"S3\",\"outcome\":\"kept\"},{\"handNo\":6,\"boxRemaining\":3,\"seat\":\"S3\",\"to\":\"S1\",\"outcome\":\"kept\"},{\"handNo\":7,\"boxRemaining\":2,\"seat\":\"S1\",\"to\":\"S2\",\"outcome\":\"kept\"},{\"handNo\":8,\"boxRemaining\":1,\"seat\":\"S2\",\"to\":\"S3\",\"outcome\":\"kept\"},{\"handNo\":9,\"boxRemaining\":0,\"seat\":\"S3\",\"to\":\"S1\",\"outcome\":\"kept\"}],\"final\":{\"box\":0,\"holder\":\"S1\",\"status\":\"sealed\",\"round\":1,\"boxIds\":[],\"private\":{\"S1\":3,\"S2\":3,\"S3\":3},\"privateIds\":{\"S1\":[\"R01\",\"R04\",\"R07\"],\"S2\":[\"R02\",\"R05\",\"R08\"],\"S3\":[\"R03\",\"R06\",\"R09\"]},\"public\":0,\"publicIds\":[],\"pending\":0}}"
    },
    {
      "id": "ab-on-new-counts",
      "name": "同一输入启用新能力：9 手盒余仍 8..0，但 R04 弃传入公共堆、收件环随换向/跳席改变",
      "ok": true,
      "detail": "{\"perHand\":[{\"handNo\":1,\"boxRemaining\":8,\"seat\":\"S1\",\"to\":\"S2\",\"outcome\":\"kept\",\"skip\":0,\"rerouted\":false},{\"handNo\":2,\"boxRemaining\":7,\"seat\":\"S2\",\"to\":\"S1\",\"outcome\":\"kept\",\"skip\":0,\"rerouted\":true},{\"handNo\":3,\"boxRemaining\":6,\"seat\":\"S1\",\"to\":\"S2\",\"outcome\":\"kept\",\"skip\":1,\"rerouted\":false},{\"handNo\":4,\"boxRemaining\":5,\"seat\":\"S2\",\"to\":\"S1\",\"outcome\":\"discarded\",\"skip\":0,\"rerouted\":false},{\"handNo\":5,\"boxRemaining\":4,\"seat\":\"S1\",\"to\":\"S3\",\"outcome\":\"kept\",\"skip\":0,\"rerouted\":false},{\"handNo\":6,\"boxRemaining\":3,\"seat\":\"S3\",\"to\":\"S2\",\"outcome\":\"kept\",\"skip\":0,\"rerouted\":false},{\"handNo\":7,\"boxRemaining\":2,\"seat\":\"S2\",\"to\":\"S1\",\"outcome\":\"kept\",\"skip\":0,\"rerouted\":false},{\"handNo\":8,\"boxRemaining\":1,\"seat\":\"S1\",\"to\":\"S3\",\"outcome\":\"kept\",\"skip\":0,\"rerouted\":false},{\"handNo\":9,\"boxRemaining\":0,\"seat\":\"S3\",\"to\":\"S2\",\"outcome\":\"kept\",\"skip\":0,\"rerouted\":false}],\"final\":{\"private\":{\"S1\":4,\"S2\":2,\"S3\":2},\"privateIds\":{\"S1\":[\"R01\",\"R03\",\"R05\",\"R08\"],\"S2\":[\"R02\",\"R07\"],\"S3\":[\"R06\",\"R09\"]},\"publicIds\":[\"R04\"]}}"
    },
    {
      "id": "ab-difference-attributable",
      "name": "开/关两次按手号读取每手剩余牌数：盒余序列完全相同（8..0），但 #2、#3、#4、#5、#6、#7、#8、#9 的取牌席/流向/结局不同，差异可归因于本次能力选择（同牌盒、同选牌次序 R01..R09）",
      "ok": true,
      "detail": "盒余逐手相同；流向改变的手：#2,#3,#4,#5,#6,#7,#8,#9"
    },
    {
      "id": "order-swap:换向↔选牌先后（暂存边界）",
      "name": "交换行动先后后每手剩余牌数仍可追溯至取得行动权的一方（换向↔选牌先后（暂存边界））",
      "ok": true,
      "detail": "A 先换向再选 R01 并传递；B 先选 R01 暂存、再换向、再传递。传递时才按当前环序计算收件席，两版终点身份与每手盒余一致。；A 权追溯=true 终点相等=true 盒余序列相等=true"
    },
    {
      "id": "order-swap:换向↔传递先后（密封在途边界）",
      "name": "交换行动先后后每手剩余牌数仍可追溯至取得行动权的一方（换向↔传递先后（密封在途边界））",
      "ok": true,
      "detail": "A 换向发生在首次传递之前，pass 直接走新环 S1→S3；B 先按旧环传给 S2，再即时换向把在途包改派到 S3（留 rerouted 审计）。两版终点一致，B 多一条改派记录。；A 权追溯=true 终点相等=true 盒余序列相等=true"
    },
    {
      "id": "last-two-conservation-recorded",
      "name": "最后两席同时改选：锁定交接/安全预约全部交错全桌身份守恒，朴素反面 6/6 复现双取",
      "ok": true,
      "detail": "最后两席 S2 与 S3 同时改选 B02：锁定后交接 2 个交错全部守恒（0 双取）；安全可撤销预约 6 交错全部守恒；朴素预约 6/6 复现双取（反面）。"
    },
    {
      "id": "all-ring-runs-conservation",
      "name": "本次全部环传运行（两策略/A-B/顺序交换）每个动作后牌张身份全桌守恒",
      "ok": true,
      "detail": "ringReverse:ok ringReverseHold:ok ringReverse:ok ringReverse:ok swap:ok swap:ok swap:ok swap:ok"
    }
  ],
  "summary": {
    "total": 15,
    "passed": 15,
    "failed": 0,
    "ok": true
  },
  "skipMatrix": [
    {
      "ring": "原方向 D0",
      "order": [
        "S1",
        "S2",
        "S3"
      ],
      "seat": "S1",
      "skip": 0,
      "steps": 1,
      "recipient": "S2",
      "skipped": null
    },
    {
      "ring": "原方向 D0",
      "order": [
        "S1",
        "S2",
        "S3"
      ],
      "seat": "S1",
      "skip": 1,
      "steps": 2,
      "recipient": "S3",
      "skipped": "S2"
    },
    {
      "ring": "原方向 D0",
      "order": [
        "S1",
        "S2",
        "S3"
      ],
      "seat": "S2",
      "skip": 0,
      "steps": 1,
      "recipient": "S3",
      "skipped": null
    },
    {
      "ring": "原方向 D0",
      "order": [
        "S1",
        "S2",
        "S3"
      ],
      "seat": "S2",
      "skip": 1,
      "steps": 2,
      "recipient": "S1",
      "skipped": "S3"
    },
    {
      "ring": "原方向 D0",
      "order": [
        "S1",
        "S2",
        "S3"
      ],
      "seat": "S3",
      "skip": 0,
      "steps": 1,
      "recipient": "S1",
      "skipped": null
    },
    {
      "ring": "原方向 D0",
      "order": [
        "S1",
        "S2",
        "S3"
      ],
      "seat": "S3",
      "skip": 1,
      "steps": 2,
      "recipient": "S2",
      "skipped": "S1"
    },
    {
      "ring": "换向 D1",
      "order": [
        "S1",
        "S3",
        "S2"
      ],
      "seat": "S1",
      "skip": 0,
      "steps": 1,
      "recipient": "S3",
      "skipped": null
    },
    {
      "ring": "换向 D1",
      "order": [
        "S1",
        "S3",
        "S2"
      ],
      "seat": "S1",
      "skip": 1,
      "steps": 2,
      "recipient": "S2",
      "skipped": "S3"
    },
    {
      "ring": "换向 D1",
      "order": [
        "S1",
        "S3",
        "S2"
      ],
      "seat": "S2",
      "skip": 0,
      "steps": 1,
      "recipient": "S1",
      "skipped": null
    },
    {
      "ring": "换向 D1",
      "order": [
        "S1",
        "S3",
        "S2"
      ],
      "seat": "S2",
      "skip": 1,
      "steps": 2,
      "recipient": "S3",
      "skipped": "S1"
    },
    {
      "ring": "换向 D1",
      "order": [
        "S1",
        "S3",
        "S2"
      ],
      "seat": "S3",
      "skip": 0,
      "steps": 1,
      "recipient": "S2",
      "skipped": null
    },
    {
      "ring": "换向 D1",
      "order": [
        "S1",
        "S3",
        "S2"
      ],
      "seat": "S3",
      "skip": 1,
      "steps": 2,
      "recipient": "S1",
      "skipped": "S2"
    }
  ],
  "policies": {
    "immediate": {
      "scenarioKey": "ringReverse",
      "specOptions": {
        "ringExtras": true,
        "reverseMode": "immediate"
      },
      "ok": true,
      "failedActions": [],
      "ledger": [
        {
          "seq": 1,
          "op": "select",
          "seat": "S1",
          "handNo": null,
          "cardId": "R01",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 9,
          "boxAfter": 8,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S2",
            "S3"
          ],
          "private": {
            "S1": 0,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 1,
          "note": ""
        },
        {
          "seq": 2,
          "op": "pass",
          "seat": "S1",
          "handNo": 1,
          "cardId": "R01",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 8,
          "boxAfter": 8,
          "holderBefore": "S1",
          "holderAfter": "S2",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S2",
            "S3"
          ],
          "private": {
            "S1": 1,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 3,
          "op": "openPack",
          "seat": "S2",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 8,
          "boxAfter": 8,
          "holderBefore": "S2",
          "holderAfter": "S2",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S2",
            "S3"
          ],
          "private": {
            "S1": 1,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 4,
          "op": "select",
          "seat": "S2",
          "handNo": null,
          "cardId": "R02",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 8,
          "boxAfter": 7,
          "holderBefore": "S2",
          "holderAfter": "S2",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S2",
            "S3"
          ],
          "private": {
            "S1": 1,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 1,
          "note": ""
        },
        {
          "seq": 5,
          "op": "pass",
          "seat": "S2",
          "handNo": 2,
          "cardId": "R02",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 7,
          "boxAfter": 7,
          "holderBefore": "S2",
          "holderAfter": "S3",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S2",
            "S3"
          ],
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 6,
          "op": "reverseDirection",
          "seat": null,
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": "immediate",
          "boxBefore": 7,
          "boxAfter": 7,
          "holderBefore": "S3",
          "holderAfter": "S1",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 7,
          "op": "openPack",
          "seat": "S1",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 7,
          "boxAfter": 7,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 8,
          "op": "select",
          "seat": "S1",
          "handNo": null,
          "cardId": "R03",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 7,
          "boxAfter": 6,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 1,
          "note": ""
        },
        {
          "seq": 9,
          "op": "pass",
          "seat": "S1",
          "handNo": 3,
          "cardId": "R03",
          "ok": true,
          "code": null,
          "skip": 1,
          "mode": null,
          "boxBefore": 6,
          "boxAfter": 6,
          "holderBefore": "S1",
          "holderAfter": "S2",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 2,
            "S2": 1,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 10,
          "op": "openPack",
          "seat": "S2",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 6,
          "boxAfter": 6,
          "holderBefore": "S2",
          "holderAfter": "S2",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 2,
            "S2": 1,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 11,
          "op": "select",
          "seat": "S2",
          "handNo": null,
          "cardId": "R04",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 6,
          "boxAfter": 5,
          "holderBefore": "S2",
          "holderAfter": "S2",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 2,
            "S2": 1,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 1,
          "note": ""
        },
        {
          "seq": 12,
          "op": "discardPass",
          "seat": "S2",
          "handNo": 4,
          "cardId": "R04",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 5,
          "boxAfter": 5,
          "holderBefore": "S2",
          "holderAfter": "S1",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 2,
            "S2": 1,
            "S3": 0
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 13,
          "op": "beginRound",
          "seat": null,
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 5,
          "boxAfter": 5,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 2,
            "S2": 1,
            "S3": 0
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 14,
          "op": "openPack",
          "seat": "S1",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 5,
          "boxAfter": 5,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 2,
            "S2": 1,
            "S3": 0
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 15,
          "op": "select",
          "seat": "S1",
          "handNo": null,
          "cardId": "R05",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 5,
          "boxAfter": 4,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 2,
            "S2": 1,
            "S3": 0
          },
          "public": 1,
          "pendingCount": 1,
          "note": ""
        },
        {
          "seq": 16,
          "op": "pass",
          "seat": "S1",
          "handNo": 5,
          "cardId": "R05",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 4,
          "boxAfter": 4,
          "holderBefore": "S1",
          "holderAfter": "S3",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 3,
            "S2": 1,
            "S3": 0
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 17,
          "op": "openPack",
          "seat": "S3",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 4,
          "boxAfter": 4,
          "holderBefore": "S3",
          "holderAfter": "S3",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 3,
            "S2": 1,
            "S3": 0
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 18,
          "op": "select",
          "seat": "S3",
          "handNo": null,
          "cardId": "R06",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 4,
          "boxAfter": 3,
          "holderBefore": "S3",
          "holderAfter": "S3",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 3,
            "S2": 1,
            "S3": 0
          },
          "public": 1,
          "pendingCount": 1,
          "note": ""
        },
        {
          "seq": 19,
          "op": "pass",
          "seat": "S3",
          "handNo": 6,
          "cardId": "R06",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 3,
          "boxAfter": 3,
          "holderBefore": "S3",
          "holderAfter": "S2",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 3,
            "S2": 1,
            "S3": 1
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 20,
          "op": "openPack",
          "seat": "S2",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 3,
          "boxAfter": 3,
          "holderBefore": "S2",
          "holderAfter": "S2",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 3,
            "S2": 1,
            "S3": 1
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 21,
          "op": "select",
          "seat": "S2",
          "handNo": null,
          "cardId": "R07",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 3,
          "boxAfter": 2,
          "holderBefore": "S2",
          "holderAfter": "S2",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 3,
            "S2": 1,
            "S3": 1
          },
          "public": 1,
          "pendingCount": 1,
          "note": ""
        },
        {
          "seq": 22,
          "op": "pass",
          "seat": "S2",
          "handNo": 7,
          "cardId": "R07",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 2,
          "boxAfter": 2,
          "holderBefore": "S2",
          "holderAfter": "S1",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 3,
            "S2": 2,
            "S3": 1
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 23,
          "op": "openPack",
          "seat": "S1",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 2,
          "boxAfter": 2,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 3,
            "S2": 2,
            "S3": 1
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 24,
          "op": "select",
          "seat": "S1",
          "handNo": null,
          "cardId": "R08",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 2,
          "boxAfter": 1,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 3,
            "S2": 2,
            "S3": 1
          },
          "public": 1,
          "pendingCount": 1,
          "note": ""
        },
        {
          "seq": 25,
          "op": "pass",
          "seat": "S1",
          "handNo": 8,
          "cardId": "R08",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 1,
          "boxAfter": 1,
          "holderBefore": "S1",
          "holderAfter": "S3",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 4,
            "S2": 2,
            "S3": 1
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 26,
          "op": "openPack",
          "seat": "S3",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 1,
          "boxAfter": 1,
          "holderBefore": "S3",
          "holderAfter": "S3",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 4,
            "S2": 2,
            "S3": 1
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 27,
          "op": "select",
          "seat": "S3",
          "handNo": null,
          "cardId": "R09",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 1,
          "boxAfter": 0,
          "holderBefore": "S3",
          "holderAfter": "S3",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 4,
            "S2": 2,
            "S3": 1
          },
          "public": 1,
          "pendingCount": 1,
          "note": ""
        },
        {
          "seq": 28,
          "op": "pass",
          "seat": "S3",
          "handNo": 9,
          "cardId": "R09",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 0,
          "boxAfter": 0,
          "holderBefore": "S3",
          "holderAfter": "S2",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 4,
            "S2": 2,
            "S3": 2
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        }
      ],
      "perHand": [
        {
          "handNo": 1,
          "passSeq": 2,
          "seat": "S1",
          "cardId": "R01",
          "outcome": "kept",
          "round": 1,
          "boxRemaining": 8,
          "from": "S1",
          "to": "S2",
          "skip": 0,
          "direction": [
            "S1",
            "S2",
            "S3"
          ],
          "rerouted": false,
          "originalSentTo": null,
          "withdrawn": false,
          "locked": false
        },
        {
          "handNo": 2,
          "passSeq": 5,
          "seat": "S2",
          "cardId": "R02",
          "outcome": "kept",
          "round": 1,
          "boxRemaining": 7,
          "from": "S2",
          "to": "S1",
          "skip": 0,
          "direction": [
            "S1",
            "S2",
            "S3"
          ],
          "rerouted": true,
          "originalSentTo": "S3",
          "withdrawn": false,
          "locked": false
        },
        {
          "handNo": 3,
          "passSeq": 9,
          "seat": "S1",
          "cardId": "R03",
          "outcome": "kept",
          "round": 1,
          "boxRemaining": 6,
          "from": "S1",
          "to": "S2",
          "skip": 1,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "rerouted": false,
          "originalSentTo": null,
          "withdrawn": false,
          "locked": false
        },
        {
          "handNo": 4,
          "passSeq": 12,
          "seat": "S2",
          "cardId": "R04",
          "outcome": "discarded",
          "round": 1,
          "boxRemaining": 5,
          "from": "S2",
          "to": "S1",
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "rerouted": false,
          "originalSentTo": null,
          "withdrawn": false,
          "locked": false
        },
        {
          "handNo": 5,
          "passSeq": 16,
          "seat": "S1",
          "cardId": "R05",
          "outcome": "kept",
          "round": 2,
          "boxRemaining": 4,
          "from": "S1",
          "to": "S3",
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "rerouted": false,
          "originalSentTo": null,
          "withdrawn": false,
          "locked": false
        },
        {
          "handNo": 6,
          "passSeq": 19,
          "seat": "S3",
          "cardId": "R06",
          "outcome": "kept",
          "round": 2,
          "boxRemaining": 3,
          "from": "S3",
          "to": "S2",
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "rerouted": false,
          "originalSentTo": null,
          "withdrawn": false,
          "locked": false
        },
        {
          "handNo": 7,
          "passSeq": 22,
          "seat": "S2",
          "cardId": "R07",
          "outcome": "kept",
          "round": 2,
          "boxRemaining": 2,
          "from": "S2",
          "to": "S1",
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "rerouted": false,
          "originalSentTo": null,
          "withdrawn": false,
          "locked": false
        },
        {
          "handNo": 8,
          "passSeq": 25,
          "seat": "S1",
          "cardId": "R08",
          "outcome": "kept",
          "round": 2,
          "boxRemaining": 1,
          "from": "S1",
          "to": "S3",
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "rerouted": false,
          "originalSentTo": null,
          "withdrawn": false,
          "locked": false
        },
        {
          "handNo": 9,
          "passSeq": 28,
          "seat": "S3",
          "cardId": "R09",
          "outcome": "kept",
          "round": 2,
          "boxRemaining": 0,
          "from": "S3",
          "to": "S2",
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "rerouted": false,
          "originalSentTo": null,
          "withdrawn": false,
          "locked": false
        }
      ],
      "flow": [
        {
          "seq": 2,
          "kind": "pass",
          "handNo": 1,
          "from": "S1",
          "to": "S2",
          "oldTo": null,
          "skip": 0,
          "direction": [
            "S1",
            "S2",
            "S3"
          ],
          "outcome": "kept",
          "round": 1,
          "cardId": "R01"
        },
        {
          "seq": 5,
          "kind": "pass",
          "handNo": 2,
          "from": "S2",
          "to": "S3",
          "oldTo": null,
          "skip": 0,
          "direction": [
            "S1",
            "S2",
            "S3"
          ],
          "outcome": "kept",
          "round": 1,
          "cardId": "R02"
        },
        {
          "seq": 6,
          "kind": "reroute",
          "handNo": 2,
          "from": "S2",
          "to": "S1",
          "oldTo": "S3",
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "outcome": "kept",
          "round": 1,
          "cardId": "R02"
        },
        {
          "seq": 9,
          "kind": "pass",
          "handNo": 3,
          "from": "S1",
          "to": "S2",
          "oldTo": null,
          "skip": 1,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "outcome": "kept",
          "round": 1,
          "cardId": "R03"
        },
        {
          "seq": 12,
          "kind": "pass",
          "handNo": 4,
          "from": "S2",
          "to": "S1",
          "oldTo": null,
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "outcome": "discarded",
          "round": 1,
          "cardId": "R04"
        },
        {
          "seq": 16,
          "kind": "pass",
          "handNo": 5,
          "from": "S1",
          "to": "S3",
          "oldTo": null,
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "outcome": "kept",
          "round": 2,
          "cardId": "R05"
        },
        {
          "seq": 19,
          "kind": "pass",
          "handNo": 6,
          "from": "S3",
          "to": "S2",
          "oldTo": null,
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "outcome": "kept",
          "round": 2,
          "cardId": "R06"
        },
        {
          "seq": 22,
          "kind": "pass",
          "handNo": 7,
          "from": "S2",
          "to": "S1",
          "oldTo": null,
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "outcome": "kept",
          "round": 2,
          "cardId": "R07"
        },
        {
          "seq": 25,
          "kind": "pass",
          "handNo": 8,
          "from": "S1",
          "to": "S3",
          "oldTo": null,
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "outcome": "kept",
          "round": 2,
          "cardId": "R08"
        },
        {
          "seq": 28,
          "kind": "pass",
          "handNo": 9,
          "from": "S3",
          "to": "S2",
          "oldTo": null,
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "outcome": "kept",
          "round": 2,
          "cardId": "R09"
        }
      ],
      "provenance": {
        "ok": true,
        "total": 9,
        "pile": {
          "holder": "S2",
          "status": "sealed",
          "round": 2,
          "count": 0,
          "identities": []
        },
        "ring": {
          "effective": [
            "S1",
            "S3",
            "S2"
          ],
          "label": "S1→S3→S2→S1",
          "staged": null,
          "reversals": [
            {
              "seq": 6,
              "mode": "immediate",
              "seat": null,
              "fromOrder": [
                "S1",
                "S2",
                "S3"
              ],
              "toOrder": [
                "S1",
                "S3",
                "S2"
              ],
              "atBoundary": "sealed",
              "holderBefore": "S3",
              "rerouted": [
                {
                  "handNo": 2,
                  "seat": "S2",
                  "cardId": "R02",
                  "from": "S2",
                  "oldTo": "S3",
                  "newTo": "S1",
                  "skip": 0
                }
              ],
              "committedAt": 6
            }
          ]
        },
        "chain": [
          {
            "handNo": 1,
            "passSeq": 2,
            "seat": "S1",
            "cardId": "R01",
            "outcome": "kept",
            "round": 1,
            "withdrawn": false,
            "locked": false,
            "route": {
              "from": "S1",
              "to": "S2"
            },
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "openedByNext": true
          },
          {
            "handNo": 2,
            "passSeq": 5,
            "seat": "S2",
            "cardId": "R02",
            "outcome": "kept",
            "round": 1,
            "withdrawn": false,
            "locked": false,
            "route": {
              "from": "S2",
              "to": "S1"
            },
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "rerouted": true,
            "originalSentTo": "S3",
            "openedByNext": true
          },
          {
            "handNo": 3,
            "passSeq": 9,
            "seat": "S1",
            "cardId": "R03",
            "outcome": "kept",
            "round": 1,
            "withdrawn": false,
            "locked": false,
            "route": {
              "from": "S1",
              "to": "S2"
            },
            "skip": 1,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "openedByNext": true
          },
          {
            "handNo": 4,
            "passSeq": 12,
            "seat": "S2",
            "cardId": "R04",
            "outcome": "discarded",
            "round": 1,
            "withdrawn": false,
            "locked": false,
            "route": {
              "from": "S2",
              "to": "S1"
            },
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "openedByNext": true
          },
          {
            "handNo": 5,
            "passSeq": 16,
            "seat": "S1",
            "cardId": "R05",
            "outcome": "kept",
            "round": 2,
            "withdrawn": false,
            "locked": false,
            "route": {
              "from": "S1",
              "to": "S3"
            },
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "openedByNext": true
          },
          {
            "handNo": 6,
            "passSeq": 19,
            "seat": "S3",
            "cardId": "R06",
            "outcome": "kept",
            "round": 2,
            "withdrawn": false,
            "locked": false,
            "route": {
              "from": "S3",
              "to": "S2"
            },
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "openedByNext": true
          },
          {
            "handNo": 7,
            "passSeq": 22,
            "seat": "S2",
            "cardId": "R07",
            "outcome": "kept",
            "round": 2,
            "withdrawn": false,
            "locked": false,
            "route": {
              "from": "S2",
              "to": "S1"
            },
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "openedByNext": true
          },
          {
            "handNo": 8,
            "passSeq": 25,
            "seat": "S1",
            "cardId": "R08",
            "outcome": "kept",
            "round": 2,
            "withdrawn": false,
            "locked": false,
            "route": {
              "from": "S1",
              "to": "S3"
            },
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "openedByNext": true
          },
          {
            "handNo": 9,
            "passSeq": 28,
            "seat": "S3",
            "cardId": "R09",
            "outcome": "kept",
            "round": 2,
            "withdrawn": false,
            "locked": false,
            "route": {
              "from": "S3",
              "to": "S2"
            },
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "openedByNext": false
          }
        ],
        "routes": [
          {
            "seq": 2,
            "kind": "pass",
            "handNo": 1,
            "from": "S1",
            "to": "S2",
            "oldTo": null,
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "outcome": "kept",
            "round": 1,
            "cardId": "R01"
          },
          {
            "seq": 5,
            "kind": "pass",
            "handNo": 2,
            "from": "S2",
            "to": "S3",
            "oldTo": null,
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "outcome": "kept",
            "round": 1,
            "cardId": "R02"
          },
          {
            "seq": 6,
            "kind": "reroute",
            "handNo": 2,
            "from": "S2",
            "to": "S1",
            "oldTo": "S3",
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 1,
            "cardId": "R02"
          },
          {
            "seq": 9,
            "kind": "pass",
            "handNo": 3,
            "from": "S1",
            "to": "S2",
            "oldTo": null,
            "skip": 1,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 1,
            "cardId": "R03"
          },
          {
            "seq": 12,
            "kind": "pass",
            "handNo": 4,
            "from": "S2",
            "to": "S1",
            "oldTo": null,
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "discarded",
            "round": 1,
            "cardId": "R04"
          },
          {
            "seq": 16,
            "kind": "pass",
            "handNo": 5,
            "from": "S1",
            "to": "S3",
            "oldTo": null,
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 2,
            "cardId": "R05"
          },
          {
            "seq": 19,
            "kind": "pass",
            "handNo": 6,
            "from": "S3",
            "to": "S2",
            "oldTo": null,
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 2,
            "cardId": "R06"
          },
          {
            "seq": 22,
            "kind": "pass",
            "handNo": 7,
            "from": "S2",
            "to": "S1",
            "oldTo": null,
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 2,
            "cardId": "R07"
          },
          {
            "seq": 25,
            "kind": "pass",
            "handNo": 8,
            "from": "S1",
            "to": "S3",
            "oldTo": null,
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 2,
            "cardId": "R08"
          },
          {
            "seq": 28,
            "kind": "pass",
            "handNo": 9,
            "from": "S3",
            "to": "S2",
            "oldTo": null,
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 2,
            "cardId": "R09"
          }
        ],
        "discards": [
          {
            "seq": 12,
            "handNo": 4,
            "seat": "S2",
            "round": 1,
            "cardId": "R04",
            "toSeat": "S1",
            "skip": 0
          }
        ],
        "counts": {
          "private": {
            "S1": 4,
            "S2": 2,
            "S3": 2
          },
          "box": 0,
          "pending": 0,
          "public": 1
        },
        "identityEquation": true
      },
      "final": {
        "box": 0,
        "holder": "S2",
        "status": "sealed",
        "round": 2,
        "boxIds": [],
        "private": {
          "S1": 4,
          "S2": 2,
          "S3": 2
        },
        "privateIds": {
          "S1": [
            "R01",
            "R03",
            "R05",
            "R08"
          ],
          "S2": [
            "R02",
            "R07"
          ],
          "S3": [
            "R06",
            "R09"
          ]
        },
        "public": 1,
        "publicIds": [
          "R04"
        ],
        "pending": 0
      },
      "conservation": {
        "ok": true,
        "total": 9,
        "counts": {
          "private": {
            "S1": 4,
            "S2": 2,
            "S3": 2
          },
          "box": 0,
          "pending": 0,
          "public": 1
        },
        "duplicates": [],
        "missing": [],
        "extra": []
      },
      "everyStepConserved": true,
      "actionRightsTrace": [
        {
          "seq": 2,
          "op": "pass",
          "actor": "S1",
          "holderBefore": "S1",
          "actorHeldRights": true,
          "recipientAfter": "S2",
          "boxAfter": 8
        },
        {
          "seq": 5,
          "op": "pass",
          "actor": "S2",
          "holderBefore": "S2",
          "actorHeldRights": true,
          "recipientAfter": "S3",
          "boxAfter": 7
        },
        {
          "seq": 9,
          "op": "pass",
          "actor": "S1",
          "holderBefore": "S1",
          "actorHeldRights": true,
          "recipientAfter": "S2",
          "boxAfter": 6
        },
        {
          "seq": 12,
          "op": "discardPass",
          "actor": "S2",
          "holderBefore": "S2",
          "actorHeldRights": true,
          "recipientAfter": "S1",
          "boxAfter": 5
        },
        {
          "seq": 16,
          "op": "pass",
          "actor": "S1",
          "holderBefore": "S1",
          "actorHeldRights": true,
          "recipientAfter": "S3",
          "boxAfter": 4
        },
        {
          "seq": 19,
          "op": "pass",
          "actor": "S3",
          "holderBefore": "S3",
          "actorHeldRights": true,
          "recipientAfter": "S2",
          "boxAfter": 3
        },
        {
          "seq": 22,
          "op": "pass",
          "actor": "S2",
          "holderBefore": "S2",
          "actorHeldRights": true,
          "recipientAfter": "S1",
          "boxAfter": 2
        },
        {
          "seq": 25,
          "op": "pass",
          "actor": "S1",
          "holderBefore": "S1",
          "actorHeldRights": true,
          "recipientAfter": "S3",
          "boxAfter": 1
        },
        {
          "seq": 28,
          "op": "pass",
          "actor": "S3",
          "holderBefore": "S3",
          "actorHeldRights": true,
          "recipientAfter": "S2",
          "boxAfter": 0
        }
      ],
      "ringLog": [
        {
          "seq": 6,
          "mode": "immediate",
          "fromOrder": [
            "S1",
            "S2",
            "S3"
          ],
          "toOrder": [
            "S1",
            "S3",
            "S2"
          ],
          "holderBefore": "S3",
          "rerouted": [
            {
              "handNo": 2,
              "seat": "S2",
              "cardId": "R02",
              "from": "S2",
              "oldTo": "S3",
              "newTo": "S1",
              "skip": 0
            }
          ],
          "committedAt": 6
        }
      ]
    },
    "deferred": {
      "scenarioKey": "ringReverseHold",
      "specOptions": {
        "ringExtras": true,
        "reverseMode": "deferred"
      },
      "ok": true,
      "failedActions": [],
      "ledger": [
        {
          "seq": 1,
          "op": "select",
          "seat": "S1",
          "handNo": null,
          "cardId": "R01",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 9,
          "boxAfter": 8,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S2",
            "S3"
          ],
          "private": {
            "S1": 0,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 1,
          "note": ""
        },
        {
          "seq": 2,
          "op": "pass",
          "seat": "S1",
          "handNo": 1,
          "cardId": "R01",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 8,
          "boxAfter": 8,
          "holderBefore": "S1",
          "holderAfter": "S2",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S2",
            "S3"
          ],
          "private": {
            "S1": 1,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 3,
          "op": "openPack",
          "seat": "S2",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 8,
          "boxAfter": 8,
          "holderBefore": "S2",
          "holderAfter": "S2",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S2",
            "S3"
          ],
          "private": {
            "S1": 1,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 4,
          "op": "select",
          "seat": "S2",
          "handNo": null,
          "cardId": "R02",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 8,
          "boxAfter": 7,
          "holderBefore": "S2",
          "holderAfter": "S2",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S2",
            "S3"
          ],
          "private": {
            "S1": 1,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 1,
          "note": ""
        },
        {
          "seq": 5,
          "op": "pass",
          "seat": "S2",
          "handNo": 2,
          "cardId": "R02",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 7,
          "boxAfter": 7,
          "holderBefore": "S2",
          "holderAfter": "S3",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S2",
            "S3"
          ],
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 6,
          "op": "reverseDirection",
          "seat": null,
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": "deferred",
          "boxBefore": 7,
          "boxAfter": 7,
          "holderBefore": "S3",
          "holderAfter": "S3",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S2",
            "S3"
          ],
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 7,
          "op": "openPack",
          "seat": "S3",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 7,
          "boxAfter": 7,
          "holderBefore": "S3",
          "holderAfter": "S3",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 8,
          "op": "select",
          "seat": "S3",
          "handNo": null,
          "cardId": "R03",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 7,
          "boxAfter": 6,
          "holderBefore": "S3",
          "holderAfter": "S3",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 1,
          "note": ""
        },
        {
          "seq": 9,
          "op": "pass",
          "seat": "S3",
          "handNo": 3,
          "cardId": "R03",
          "ok": true,
          "code": null,
          "skip": 1,
          "mode": null,
          "boxBefore": 6,
          "boxAfter": 6,
          "holderBefore": "S3",
          "holderAfter": "S1",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 1
          },
          "public": 0,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 10,
          "op": "openPack",
          "seat": "S1",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 6,
          "boxAfter": 6,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 1
          },
          "public": 0,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 11,
          "op": "select",
          "seat": "S1",
          "handNo": null,
          "cardId": "R04",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 6,
          "boxAfter": 5,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 1
          },
          "public": 0,
          "pendingCount": 1,
          "note": ""
        },
        {
          "seq": 12,
          "op": "discardPass",
          "seat": "S1",
          "handNo": 4,
          "cardId": "R04",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 5,
          "boxAfter": 5,
          "holderBefore": "S1",
          "holderAfter": "S3",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 1
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 13,
          "op": "beginRound",
          "seat": null,
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 5,
          "boxAfter": 5,
          "holderBefore": "S3",
          "holderAfter": "S3",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 1
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 14,
          "op": "openPack",
          "seat": "S3",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 5,
          "boxAfter": 5,
          "holderBefore": "S3",
          "holderAfter": "S3",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 1
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 15,
          "op": "select",
          "seat": "S3",
          "handNo": null,
          "cardId": "R05",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 5,
          "boxAfter": 4,
          "holderBefore": "S3",
          "holderAfter": "S3",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 1
          },
          "public": 1,
          "pendingCount": 1,
          "note": ""
        },
        {
          "seq": 16,
          "op": "pass",
          "seat": "S3",
          "handNo": 5,
          "cardId": "R05",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 4,
          "boxAfter": 4,
          "holderBefore": "S3",
          "holderAfter": "S2",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 2
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 17,
          "op": "openPack",
          "seat": "S2",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 4,
          "boxAfter": 4,
          "holderBefore": "S2",
          "holderAfter": "S2",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 2
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 18,
          "op": "select",
          "seat": "S2",
          "handNo": null,
          "cardId": "R06",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 4,
          "boxAfter": 3,
          "holderBefore": "S2",
          "holderAfter": "S2",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 2
          },
          "public": 1,
          "pendingCount": 1,
          "note": ""
        },
        {
          "seq": 19,
          "op": "pass",
          "seat": "S2",
          "handNo": 6,
          "cardId": "R06",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 3,
          "boxAfter": 3,
          "holderBefore": "S2",
          "holderAfter": "S1",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 1,
            "S2": 2,
            "S3": 2
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 20,
          "op": "openPack",
          "seat": "S1",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 3,
          "boxAfter": 3,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 1,
            "S2": 2,
            "S3": 2
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 21,
          "op": "select",
          "seat": "S1",
          "handNo": null,
          "cardId": "R07",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 3,
          "boxAfter": 2,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 1,
            "S2": 2,
            "S3": 2
          },
          "public": 1,
          "pendingCount": 1,
          "note": ""
        },
        {
          "seq": 22,
          "op": "pass",
          "seat": "S1",
          "handNo": 7,
          "cardId": "R07",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 2,
          "boxAfter": 2,
          "holderBefore": "S1",
          "holderAfter": "S3",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 2,
            "S2": 2,
            "S3": 2
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 23,
          "op": "openPack",
          "seat": "S3",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 2,
          "boxAfter": 2,
          "holderBefore": "S3",
          "holderAfter": "S3",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 2,
            "S2": 2,
            "S3": 2
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 24,
          "op": "select",
          "seat": "S3",
          "handNo": null,
          "cardId": "R08",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 2,
          "boxAfter": 1,
          "holderBefore": "S3",
          "holderAfter": "S3",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 2,
            "S2": 2,
            "S3": 2
          },
          "public": 1,
          "pendingCount": 1,
          "note": ""
        },
        {
          "seq": 25,
          "op": "pass",
          "seat": "S3",
          "handNo": 8,
          "cardId": "R08",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 1,
          "boxAfter": 1,
          "holderBefore": "S3",
          "holderAfter": "S2",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 2,
            "S2": 2,
            "S3": 3
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 26,
          "op": "openPack",
          "seat": "S2",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 1,
          "boxAfter": 1,
          "holderBefore": "S2",
          "holderAfter": "S2",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 2,
            "S2": 2,
            "S3": 3
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        },
        {
          "seq": 27,
          "op": "select",
          "seat": "S2",
          "handNo": null,
          "cardId": "R09",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 1,
          "boxAfter": 0,
          "holderBefore": "S2",
          "holderAfter": "S2",
          "boxStatusAfter": "open",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 2,
            "S2": 2,
            "S3": 3
          },
          "public": 1,
          "pendingCount": 1,
          "note": ""
        },
        {
          "seq": 28,
          "op": "pass",
          "seat": "S2",
          "handNo": 9,
          "cardId": "R09",
          "ok": true,
          "code": null,
          "skip": 0,
          "mode": null,
          "boxBefore": 0,
          "boxAfter": 0,
          "holderBefore": "S2",
          "holderAfter": "S1",
          "boxStatusAfter": "sealed",
          "directionAfter": [
            "S1",
            "S3",
            "S2"
          ],
          "private": {
            "S1": 2,
            "S2": 3,
            "S3": 3
          },
          "public": 1,
          "pendingCount": 0,
          "note": ""
        }
      ],
      "perHand": [
        {
          "handNo": 1,
          "passSeq": 2,
          "seat": "S1",
          "cardId": "R01",
          "outcome": "kept",
          "round": 1,
          "boxRemaining": 8,
          "from": "S1",
          "to": "S2",
          "skip": 0,
          "direction": [
            "S1",
            "S2",
            "S3"
          ],
          "rerouted": false,
          "originalSentTo": null,
          "withdrawn": false,
          "locked": false
        },
        {
          "handNo": 2,
          "passSeq": 5,
          "seat": "S2",
          "cardId": "R02",
          "outcome": "kept",
          "round": 1,
          "boxRemaining": 7,
          "from": "S2",
          "to": "S3",
          "skip": 0,
          "direction": [
            "S1",
            "S2",
            "S3"
          ],
          "rerouted": false,
          "originalSentTo": null,
          "withdrawn": false,
          "locked": false
        },
        {
          "handNo": 3,
          "passSeq": 9,
          "seat": "S3",
          "cardId": "R03",
          "outcome": "kept",
          "round": 1,
          "boxRemaining": 6,
          "from": "S3",
          "to": "S1",
          "skip": 1,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "rerouted": false,
          "originalSentTo": null,
          "withdrawn": false,
          "locked": false
        },
        {
          "handNo": 4,
          "passSeq": 12,
          "seat": "S1",
          "cardId": "R04",
          "outcome": "discarded",
          "round": 1,
          "boxRemaining": 5,
          "from": "S1",
          "to": "S3",
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "rerouted": false,
          "originalSentTo": null,
          "withdrawn": false,
          "locked": false
        },
        {
          "handNo": 5,
          "passSeq": 16,
          "seat": "S3",
          "cardId": "R05",
          "outcome": "kept",
          "round": 2,
          "boxRemaining": 4,
          "from": "S3",
          "to": "S2",
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "rerouted": false,
          "originalSentTo": null,
          "withdrawn": false,
          "locked": false
        },
        {
          "handNo": 6,
          "passSeq": 19,
          "seat": "S2",
          "cardId": "R06",
          "outcome": "kept",
          "round": 2,
          "boxRemaining": 3,
          "from": "S2",
          "to": "S1",
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "rerouted": false,
          "originalSentTo": null,
          "withdrawn": false,
          "locked": false
        },
        {
          "handNo": 7,
          "passSeq": 22,
          "seat": "S1",
          "cardId": "R07",
          "outcome": "kept",
          "round": 2,
          "boxRemaining": 2,
          "from": "S1",
          "to": "S3",
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "rerouted": false,
          "originalSentTo": null,
          "withdrawn": false,
          "locked": false
        },
        {
          "handNo": 8,
          "passSeq": 25,
          "seat": "S3",
          "cardId": "R08",
          "outcome": "kept",
          "round": 2,
          "boxRemaining": 1,
          "from": "S3",
          "to": "S2",
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "rerouted": false,
          "originalSentTo": null,
          "withdrawn": false,
          "locked": false
        },
        {
          "handNo": 9,
          "passSeq": 28,
          "seat": "S2",
          "cardId": "R09",
          "outcome": "kept",
          "round": 2,
          "boxRemaining": 0,
          "from": "S2",
          "to": "S1",
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "rerouted": false,
          "originalSentTo": null,
          "withdrawn": false,
          "locked": false
        }
      ],
      "flow": [
        {
          "seq": 2,
          "kind": "pass",
          "handNo": 1,
          "from": "S1",
          "to": "S2",
          "oldTo": null,
          "skip": 0,
          "direction": [
            "S1",
            "S2",
            "S3"
          ],
          "outcome": "kept",
          "round": 1,
          "cardId": "R01"
        },
        {
          "seq": 5,
          "kind": "pass",
          "handNo": 2,
          "from": "S2",
          "to": "S3",
          "oldTo": null,
          "skip": 0,
          "direction": [
            "S1",
            "S2",
            "S3"
          ],
          "outcome": "kept",
          "round": 1,
          "cardId": "R02"
        },
        {
          "seq": 9,
          "kind": "pass",
          "handNo": 3,
          "from": "S3",
          "to": "S1",
          "oldTo": null,
          "skip": 1,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "outcome": "kept",
          "round": 1,
          "cardId": "R03"
        },
        {
          "seq": 12,
          "kind": "pass",
          "handNo": 4,
          "from": "S1",
          "to": "S3",
          "oldTo": null,
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "outcome": "discarded",
          "round": 1,
          "cardId": "R04"
        },
        {
          "seq": 16,
          "kind": "pass",
          "handNo": 5,
          "from": "S3",
          "to": "S2",
          "oldTo": null,
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "outcome": "kept",
          "round": 2,
          "cardId": "R05"
        },
        {
          "seq": 19,
          "kind": "pass",
          "handNo": 6,
          "from": "S2",
          "to": "S1",
          "oldTo": null,
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "outcome": "kept",
          "round": 2,
          "cardId": "R06"
        },
        {
          "seq": 22,
          "kind": "pass",
          "handNo": 7,
          "from": "S1",
          "to": "S3",
          "oldTo": null,
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "outcome": "kept",
          "round": 2,
          "cardId": "R07"
        },
        {
          "seq": 25,
          "kind": "pass",
          "handNo": 8,
          "from": "S3",
          "to": "S2",
          "oldTo": null,
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "outcome": "kept",
          "round": 2,
          "cardId": "R08"
        },
        {
          "seq": 28,
          "kind": "pass",
          "handNo": 9,
          "from": "S2",
          "to": "S1",
          "oldTo": null,
          "skip": 0,
          "direction": [
            "S1",
            "S3",
            "S2"
          ],
          "outcome": "kept",
          "round": 2,
          "cardId": "R09"
        }
      ],
      "provenance": {
        "ok": true,
        "total": 9,
        "pile": {
          "holder": "S1",
          "status": "sealed",
          "round": 2,
          "count": 0,
          "identities": []
        },
        "ring": {
          "effective": [
            "S1",
            "S3",
            "S2"
          ],
          "label": "S1→S3→S2→S1",
          "staged": null,
          "reversals": [
            {
              "seq": 6,
              "mode": "deferred",
              "seat": null,
              "fromOrder": [
                "S1",
                "S2",
                "S3"
              ],
              "toOrder": [
                "S1",
                "S3",
                "S2"
              ],
              "atBoundary": "sealed",
              "holderBefore": "S3",
              "rerouted": [],
              "committedAt": 7
            }
          ]
        },
        "chain": [
          {
            "handNo": 1,
            "passSeq": 2,
            "seat": "S1",
            "cardId": "R01",
            "outcome": "kept",
            "round": 1,
            "withdrawn": false,
            "locked": false,
            "route": {
              "from": "S1",
              "to": "S2"
            },
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "openedByNext": true
          },
          {
            "handNo": 2,
            "passSeq": 5,
            "seat": "S2",
            "cardId": "R02",
            "outcome": "kept",
            "round": 1,
            "withdrawn": false,
            "locked": false,
            "route": {
              "from": "S2",
              "to": "S3"
            },
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "openedByNext": true
          },
          {
            "handNo": 3,
            "passSeq": 9,
            "seat": "S3",
            "cardId": "R03",
            "outcome": "kept",
            "round": 1,
            "withdrawn": false,
            "locked": false,
            "route": {
              "from": "S3",
              "to": "S1"
            },
            "skip": 1,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "openedByNext": true
          },
          {
            "handNo": 4,
            "passSeq": 12,
            "seat": "S1",
            "cardId": "R04",
            "outcome": "discarded",
            "round": 1,
            "withdrawn": false,
            "locked": false,
            "route": {
              "from": "S1",
              "to": "S3"
            },
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "openedByNext": true
          },
          {
            "handNo": 5,
            "passSeq": 16,
            "seat": "S3",
            "cardId": "R05",
            "outcome": "kept",
            "round": 2,
            "withdrawn": false,
            "locked": false,
            "route": {
              "from": "S3",
              "to": "S2"
            },
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "openedByNext": true
          },
          {
            "handNo": 6,
            "passSeq": 19,
            "seat": "S2",
            "cardId": "R06",
            "outcome": "kept",
            "round": 2,
            "withdrawn": false,
            "locked": false,
            "route": {
              "from": "S2",
              "to": "S1"
            },
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "openedByNext": true
          },
          {
            "handNo": 7,
            "passSeq": 22,
            "seat": "S1",
            "cardId": "R07",
            "outcome": "kept",
            "round": 2,
            "withdrawn": false,
            "locked": false,
            "route": {
              "from": "S1",
              "to": "S3"
            },
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "openedByNext": true
          },
          {
            "handNo": 8,
            "passSeq": 25,
            "seat": "S3",
            "cardId": "R08",
            "outcome": "kept",
            "round": 2,
            "withdrawn": false,
            "locked": false,
            "route": {
              "from": "S3",
              "to": "S2"
            },
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "openedByNext": true
          },
          {
            "handNo": 9,
            "passSeq": 28,
            "seat": "S2",
            "cardId": "R09",
            "outcome": "kept",
            "round": 2,
            "withdrawn": false,
            "locked": false,
            "route": {
              "from": "S2",
              "to": "S1"
            },
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "openedByNext": false
          }
        ],
        "routes": [
          {
            "seq": 2,
            "kind": "pass",
            "handNo": 1,
            "from": "S1",
            "to": "S2",
            "oldTo": null,
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "outcome": "kept",
            "round": 1,
            "cardId": "R01"
          },
          {
            "seq": 5,
            "kind": "pass",
            "handNo": 2,
            "from": "S2",
            "to": "S3",
            "oldTo": null,
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "outcome": "kept",
            "round": 1,
            "cardId": "R02"
          },
          {
            "seq": 9,
            "kind": "pass",
            "handNo": 3,
            "from": "S3",
            "to": "S1",
            "oldTo": null,
            "skip": 1,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 1,
            "cardId": "R03"
          },
          {
            "seq": 12,
            "kind": "pass",
            "handNo": 4,
            "from": "S1",
            "to": "S3",
            "oldTo": null,
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "discarded",
            "round": 1,
            "cardId": "R04"
          },
          {
            "seq": 16,
            "kind": "pass",
            "handNo": 5,
            "from": "S3",
            "to": "S2",
            "oldTo": null,
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 2,
            "cardId": "R05"
          },
          {
            "seq": 19,
            "kind": "pass",
            "handNo": 6,
            "from": "S2",
            "to": "S1",
            "oldTo": null,
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 2,
            "cardId": "R06"
          },
          {
            "seq": 22,
            "kind": "pass",
            "handNo": 7,
            "from": "S1",
            "to": "S3",
            "oldTo": null,
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 2,
            "cardId": "R07"
          },
          {
            "seq": 25,
            "kind": "pass",
            "handNo": 8,
            "from": "S3",
            "to": "S2",
            "oldTo": null,
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 2,
            "cardId": "R08"
          },
          {
            "seq": 28,
            "kind": "pass",
            "handNo": 9,
            "from": "S2",
            "to": "S1",
            "oldTo": null,
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 2,
            "cardId": "R09"
          }
        ],
        "discards": [
          {
            "seq": 12,
            "handNo": 4,
            "seat": "S1",
            "round": 1,
            "cardId": "R04",
            "toSeat": "S3",
            "skip": 0
          }
        ],
        "counts": {
          "private": {
            "S1": 2,
            "S2": 3,
            "S3": 3
          },
          "box": 0,
          "pending": 0,
          "public": 1
        },
        "identityEquation": true
      },
      "final": {
        "box": 0,
        "holder": "S1",
        "status": "sealed",
        "round": 2,
        "boxIds": [],
        "private": {
          "S1": 2,
          "S2": 3,
          "S3": 3
        },
        "privateIds": {
          "S1": [
            "R01",
            "R07"
          ],
          "S2": [
            "R02",
            "R06",
            "R09"
          ],
          "S3": [
            "R03",
            "R05",
            "R08"
          ]
        },
        "public": 1,
        "publicIds": [
          "R04"
        ],
        "pending": 0
      },
      "conservation": {
        "ok": true,
        "total": 9,
        "counts": {
          "private": {
            "S1": 2,
            "S2": 3,
            "S3": 3
          },
          "box": 0,
          "pending": 0,
          "public": 1
        },
        "duplicates": [],
        "missing": [],
        "extra": []
      },
      "everyStepConserved": true,
      "actionRightsTrace": [
        {
          "seq": 2,
          "op": "pass",
          "actor": "S1",
          "holderBefore": "S1",
          "actorHeldRights": true,
          "recipientAfter": "S2",
          "boxAfter": 8
        },
        {
          "seq": 5,
          "op": "pass",
          "actor": "S2",
          "holderBefore": "S2",
          "actorHeldRights": true,
          "recipientAfter": "S3",
          "boxAfter": 7
        },
        {
          "seq": 9,
          "op": "pass",
          "actor": "S3",
          "holderBefore": "S3",
          "actorHeldRights": true,
          "recipientAfter": "S1",
          "boxAfter": 6
        },
        {
          "seq": 12,
          "op": "discardPass",
          "actor": "S1",
          "holderBefore": "S1",
          "actorHeldRights": true,
          "recipientAfter": "S3",
          "boxAfter": 5
        },
        {
          "seq": 16,
          "op": "pass",
          "actor": "S3",
          "holderBefore": "S3",
          "actorHeldRights": true,
          "recipientAfter": "S2",
          "boxAfter": 4
        },
        {
          "seq": 19,
          "op": "pass",
          "actor": "S2",
          "holderBefore": "S2",
          "actorHeldRights": true,
          "recipientAfter": "S1",
          "boxAfter": 3
        },
        {
          "seq": 22,
          "op": "pass",
          "actor": "S1",
          "holderBefore": "S1",
          "actorHeldRights": true,
          "recipientAfter": "S3",
          "boxAfter": 2
        },
        {
          "seq": 25,
          "op": "pass",
          "actor": "S3",
          "holderBefore": "S3",
          "actorHeldRights": true,
          "recipientAfter": "S2",
          "boxAfter": 1
        },
        {
          "seq": 28,
          "op": "pass",
          "actor": "S2",
          "holderBefore": "S2",
          "actorHeldRights": true,
          "recipientAfter": "S1",
          "boxAfter": 0
        }
      ],
      "ringLog": [
        {
          "seq": 6,
          "mode": "deferred",
          "fromOrder": [
            "S1",
            "S2",
            "S3"
          ],
          "toOrder": [
            "S1",
            "S3",
            "S2"
          ],
          "holderBefore": "S3",
          "rerouted": [],
          "committedAt": 7
        }
      ]
    },
    "boundary": {
      "immediateReverseRow": {
        "seq": 6,
        "op": "reverseDirection",
        "seat": null,
        "handNo": null,
        "cardId": null,
        "ok": true,
        "code": null,
        "skip": 0,
        "mode": "immediate",
        "boxBefore": 7,
        "boxAfter": 7,
        "holderBefore": "S3",
        "holderAfter": "S1",
        "boxStatusAfter": "sealed",
        "directionAfter": [
          "S1",
          "S3",
          "S2"
        ],
        "private": {
          "S1": 1,
          "S2": 1,
          "S3": 0
        },
        "public": 0,
        "pendingCount": 0,
        "note": ""
      },
      "deferredReverseRow": {
        "seq": 6,
        "op": "reverseDirection",
        "seat": null,
        "handNo": null,
        "cardId": null,
        "ok": true,
        "code": null,
        "skip": 0,
        "mode": "deferred",
        "boxBefore": 7,
        "boxAfter": 7,
        "holderBefore": "S3",
        "holderAfter": "S3",
        "boxStatusAfter": "sealed",
        "directionAfter": [
          "S1",
          "S2",
          "S3"
        ],
        "private": {
          "S1": 1,
          "S2": 1,
          "S3": 0
        },
        "public": 0,
        "pendingCount": 0,
        "note": ""
      },
      "immediateReroute": [
        {
          "handNo": 2,
          "seat": "S2",
          "cardId": "R02",
          "from": "S2",
          "oldTo": "S3",
          "newTo": "S1",
          "skip": 0
        }
      ],
      "deferredStaged": true
    },
    "flowDiff": [
      {
        "handNo": 1,
        "immediate": {
          "seat": "S1",
          "cardId": "R01",
          "boxRemaining": 8,
          "to": "S2",
          "outcome": "kept",
          "skip": 0,
          "rerouted": false
        },
        "deferred": {
          "seat": "S1",
          "cardId": "R01",
          "boxRemaining": 8,
          "to": "S2",
          "outcome": "kept",
          "skip": 0,
          "rerouted": false
        },
        "boxCountSame": true,
        "flowSame": true
      },
      {
        "handNo": 2,
        "immediate": {
          "seat": "S2",
          "cardId": "R02",
          "boxRemaining": 7,
          "to": "S1",
          "outcome": "kept",
          "skip": 0,
          "rerouted": true
        },
        "deferred": {
          "seat": "S2",
          "cardId": "R02",
          "boxRemaining": 7,
          "to": "S3",
          "outcome": "kept",
          "skip": 0,
          "rerouted": false
        },
        "boxCountSame": true,
        "flowSame": false
      },
      {
        "handNo": 3,
        "immediate": {
          "seat": "S1",
          "cardId": "R03",
          "boxRemaining": 6,
          "to": "S2",
          "outcome": "kept",
          "skip": 1,
          "rerouted": false
        },
        "deferred": {
          "seat": "S3",
          "cardId": "R03",
          "boxRemaining": 6,
          "to": "S1",
          "outcome": "kept",
          "skip": 1,
          "rerouted": false
        },
        "boxCountSame": true,
        "flowSame": false
      },
      {
        "handNo": 4,
        "immediate": {
          "seat": "S2",
          "cardId": "R04",
          "boxRemaining": 5,
          "to": "S1",
          "outcome": "discarded",
          "skip": 0,
          "rerouted": false
        },
        "deferred": {
          "seat": "S1",
          "cardId": "R04",
          "boxRemaining": 5,
          "to": "S3",
          "outcome": "discarded",
          "skip": 0,
          "rerouted": false
        },
        "boxCountSame": true,
        "flowSame": false
      },
      {
        "handNo": 5,
        "immediate": {
          "seat": "S1",
          "cardId": "R05",
          "boxRemaining": 4,
          "to": "S3",
          "outcome": "kept",
          "skip": 0,
          "rerouted": false
        },
        "deferred": {
          "seat": "S3",
          "cardId": "R05",
          "boxRemaining": 4,
          "to": "S2",
          "outcome": "kept",
          "skip": 0,
          "rerouted": false
        },
        "boxCountSame": true,
        "flowSame": false
      },
      {
        "handNo": 6,
        "immediate": {
          "seat": "S3",
          "cardId": "R06",
          "boxRemaining": 3,
          "to": "S2",
          "outcome": "kept",
          "skip": 0,
          "rerouted": false
        },
        "deferred": {
          "seat": "S2",
          "cardId": "R06",
          "boxRemaining": 3,
          "to": "S1",
          "outcome": "kept",
          "skip": 0,
          "rerouted": false
        },
        "boxCountSame": true,
        "flowSame": false
      },
      {
        "handNo": 7,
        "immediate": {
          "seat": "S2",
          "cardId": "R07",
          "boxRemaining": 2,
          "to": "S1",
          "outcome": "kept",
          "skip": 0,
          "rerouted": false
        },
        "deferred": {
          "seat": "S1",
          "cardId": "R07",
          "boxRemaining": 2,
          "to": "S3",
          "outcome": "kept",
          "skip": 0,
          "rerouted": false
        },
        "boxCountSame": true,
        "flowSame": false
      },
      {
        "handNo": 8,
        "immediate": {
          "seat": "S1",
          "cardId": "R08",
          "boxRemaining": 1,
          "to": "S3",
          "outcome": "kept",
          "skip": 0,
          "rerouted": false
        },
        "deferred": {
          "seat": "S3",
          "cardId": "R08",
          "boxRemaining": 1,
          "to": "S2",
          "outcome": "kept",
          "skip": 0,
          "rerouted": false
        },
        "boxCountSame": true,
        "flowSame": false
      },
      {
        "handNo": 9,
        "immediate": {
          "seat": "S3",
          "cardId": "R09",
          "boxRemaining": 0,
          "to": "S2",
          "outcome": "kept",
          "skip": 0,
          "rerouted": false
        },
        "deferred": {
          "seat": "S2",
          "cardId": "R09",
          "boxRemaining": 0,
          "to": "S1",
          "outcome": "kept",
          "skip": 0,
          "rerouted": false
        },
        "boxCountSame": true,
        "flowSame": false
      }
    ]
  },
  "abToggle": {
    "gates": [
      {
        "op": "reverseDirection",
        "ok": false,
        "code": "RING_EXTRAS_DISABLED",
        "stateUnchanged": true
      },
      {
        "op": "discardPass",
        "ok": false,
        "code": "RING_EXTRAS_DISABLED",
        "stateUnchanged": true
      },
      {
        "op": "pass",
        "ok": false,
        "code": "RING_EXTRAS_DISABLED",
        "stateUnchanged": true
      }
    ],
    "handCountOff": [
      {
        "handNo": 1,
        "boxRemaining": 8,
        "seat": "S1",
        "to": "S2",
        "outcome": "kept"
      },
      {
        "handNo": 2,
        "boxRemaining": 7,
        "seat": "S2",
        "to": "S3",
        "outcome": "kept"
      },
      {
        "handNo": 3,
        "boxRemaining": 6,
        "seat": "S3",
        "to": "S1",
        "outcome": "kept"
      },
      {
        "handNo": 4,
        "boxRemaining": 5,
        "seat": "S1",
        "to": "S2",
        "outcome": "kept"
      },
      {
        "handNo": 5,
        "boxRemaining": 4,
        "seat": "S2",
        "to": "S3",
        "outcome": "kept"
      },
      {
        "handNo": 6,
        "boxRemaining": 3,
        "seat": "S3",
        "to": "S1",
        "outcome": "kept"
      },
      {
        "handNo": 7,
        "boxRemaining": 2,
        "seat": "S1",
        "to": "S2",
        "outcome": "kept"
      },
      {
        "handNo": 8,
        "boxRemaining": 1,
        "seat": "S2",
        "to": "S3",
        "outcome": "kept"
      },
      {
        "handNo": 9,
        "boxRemaining": 0,
        "seat": "S3",
        "to": "S1",
        "outcome": "kept"
      }
    ],
    "handCountOn": [
      {
        "handNo": 1,
        "boxRemaining": 8,
        "seat": "S1",
        "to": "S2",
        "outcome": "kept",
        "skip": 0,
        "rerouted": false
      },
      {
        "handNo": 2,
        "boxRemaining": 7,
        "seat": "S2",
        "to": "S1",
        "outcome": "kept",
        "skip": 0,
        "rerouted": true
      },
      {
        "handNo": 3,
        "boxRemaining": 6,
        "seat": "S1",
        "to": "S2",
        "outcome": "kept",
        "skip": 1,
        "rerouted": false
      },
      {
        "handNo": 4,
        "boxRemaining": 5,
        "seat": "S2",
        "to": "S1",
        "outcome": "discarded",
        "skip": 0,
        "rerouted": false
      },
      {
        "handNo": 5,
        "boxRemaining": 4,
        "seat": "S1",
        "to": "S3",
        "outcome": "kept",
        "skip": 0,
        "rerouted": false
      },
      {
        "handNo": 6,
        "boxRemaining": 3,
        "seat": "S3",
        "to": "S2",
        "outcome": "kept",
        "skip": 0,
        "rerouted": false
      },
      {
        "handNo": 7,
        "boxRemaining": 2,
        "seat": "S2",
        "to": "S1",
        "outcome": "kept",
        "skip": 0,
        "rerouted": false
      },
      {
        "handNo": 8,
        "boxRemaining": 1,
        "seat": "S1",
        "to": "S3",
        "outcome": "kept",
        "skip": 0,
        "rerouted": false
      },
      {
        "handNo": 9,
        "boxRemaining": 0,
        "seat": "S3",
        "to": "S2",
        "outcome": "kept",
        "skip": 0,
        "rerouted": false
      }
    ],
    "handDiff": [
      {
        "handNo": 1,
        "boxSame": true,
        "flowChanged": false
      },
      {
        "handNo": 2,
        "boxSame": true,
        "flowChanged": true
      },
      {
        "handNo": 3,
        "boxSame": true,
        "flowChanged": true
      },
      {
        "handNo": 4,
        "boxSame": true,
        "flowChanged": true
      },
      {
        "handNo": 5,
        "boxSame": true,
        "flowChanged": true
      },
      {
        "handNo": 6,
        "boxSame": true,
        "flowChanged": true
      },
      {
        "handNo": 7,
        "boxSame": true,
        "flowChanged": true
      },
      {
        "handNo": 8,
        "boxSame": true,
        "flowChanged": true
      },
      {
        "handNo": 9,
        "boxSame": true,
        "flowChanged": true
      }
    ],
    "offFinal": {
      "box": 0,
      "holder": "S1",
      "status": "sealed",
      "round": 1,
      "boxIds": [],
      "private": {
        "S1": 3,
        "S2": 3,
        "S3": 3
      },
      "privateIds": {
        "S1": [
          "R01",
          "R04",
          "R07"
        ],
        "S2": [
          "R02",
          "R05",
          "R08"
        ],
        "S3": [
          "R03",
          "R06",
          "R09"
        ]
      },
      "public": 0,
      "publicIds": [],
      "pending": 0
    },
    "onFinal": {
      "box": 0,
      "holder": "S2",
      "status": "sealed",
      "round": 2,
      "boxIds": [],
      "private": {
        "S1": 4,
        "S2": 2,
        "S3": 2
      },
      "privateIds": {
        "S1": [
          "R01",
          "R03",
          "R05",
          "R08"
        ],
        "S2": [
          "R02",
          "R07"
        ],
        "S3": [
          "R06",
          "R09"
        ]
      },
      "public": 1,
      "publicIds": [
        "R04"
      ],
      "pending": 0
    }
  },
  "orderSwap": [
    {
      "name": "换向↔选牌先后（暂存边界）",
      "description": "A 先换向再选 R01 并传递；B 先选 R01 暂存、再换向、再传递。传递时才按当前环序计算收件席，两版终点身份与每手盒余一致。",
      "a": {
        "label": "A：换向 → 选 R01 → 传递 → S3 开包 → 选 R02 → 传递",
        "ledger": [
          {
            "seq": 1,
            "op": "reverseDirection",
            "seat": null,
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": "immediate",
            "boxBefore": 9,
            "boxAfter": 9,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusAfter": "open",
            "directionAfter": [
              "S1",
              "S3",
              "S2"
            ],
            "private": {
              "S1": 0,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 0,
            "note": ""
          },
          {
            "seq": 2,
            "op": "select",
            "seat": "S1",
            "handNo": null,
            "cardId": "R01",
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": null,
            "boxBefore": 9,
            "boxAfter": 8,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusAfter": "open",
            "directionAfter": [
              "S1",
              "S3",
              "S2"
            ],
            "private": {
              "S1": 0,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 1,
            "note": ""
          },
          {
            "seq": 3,
            "op": "pass",
            "seat": "S1",
            "handNo": 1,
            "cardId": "R01",
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": null,
            "boxBefore": 8,
            "boxAfter": 8,
            "holderBefore": "S1",
            "holderAfter": "S3",
            "boxStatusAfter": "sealed",
            "directionAfter": [
              "S1",
              "S3",
              "S2"
            ],
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 0,
            "note": ""
          },
          {
            "seq": 4,
            "op": "openPack",
            "seat": "S3",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": null,
            "boxBefore": 8,
            "boxAfter": 8,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusAfter": "open",
            "directionAfter": [
              "S1",
              "S3",
              "S2"
            ],
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 0,
            "note": ""
          },
          {
            "seq": 5,
            "op": "select",
            "seat": "S3",
            "handNo": null,
            "cardId": "R02",
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": null,
            "boxBefore": 8,
            "boxAfter": 7,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusAfter": "open",
            "directionAfter": [
              "S1",
              "S3",
              "S2"
            ],
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 1,
            "note": ""
          },
          {
            "seq": 6,
            "op": "pass",
            "seat": "S3",
            "handNo": 2,
            "cardId": "R02",
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": null,
            "boxBefore": 7,
            "boxAfter": 7,
            "holderBefore": "S3",
            "holderAfter": "S2",
            "boxStatusAfter": "sealed",
            "directionAfter": [
              "S1",
              "S3",
              "S2"
            ],
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 1
            },
            "public": 0,
            "pendingCount": 0,
            "note": ""
          }
        ],
        "perHand": [
          {
            "handNo": 1,
            "passSeq": 3,
            "seat": "S1",
            "cardId": "R01",
            "outcome": "kept",
            "round": 1,
            "boxRemaining": 8,
            "from": "S1",
            "to": "S3",
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "withdrawn": false,
            "locked": false
          },
          {
            "handNo": 2,
            "passSeq": 6,
            "seat": "S3",
            "cardId": "R02",
            "outcome": "kept",
            "round": 1,
            "boxRemaining": 7,
            "from": "S3",
            "to": "S2",
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "withdrawn": false,
            "locked": false
          }
        ],
        "final": {
          "box": 7,
          "holder": "S2",
          "status": "sealed",
          "round": 1,
          "boxIds": [
            "R03",
            "R04",
            "R05",
            "R06",
            "R07",
            "R08",
            "R09"
          ],
          "private": {
            "S1": 1,
            "S2": 0,
            "S3": 1
          },
          "privateIds": {
            "S1": [
              "R01"
            ],
            "S2": [],
            "S3": [
              "R02"
            ]
          },
          "public": 0,
          "publicIds": [],
          "pending": 0
        },
        "conservation": {
          "ok": true,
          "total": 9,
          "counts": {
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 1
            },
            "box": 7,
            "pending": 0,
            "public": 0
          },
          "duplicates": [],
          "missing": [],
          "extra": []
        },
        "everyStepConserved": true,
        "rightsTraceOk": true
      },
      "b": {
        "label": "B：选 R01 暂存 → 换向 → 传递 → S3 开包 → 选 R02 → 传递",
        "ledger": [
          {
            "seq": 1,
            "op": "select",
            "seat": "S1",
            "handNo": null,
            "cardId": "R01",
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": null,
            "boxBefore": 9,
            "boxAfter": 8,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusAfter": "open",
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 0,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 1,
            "note": ""
          },
          {
            "seq": 2,
            "op": "reverseDirection",
            "seat": null,
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": "immediate",
            "boxBefore": 8,
            "boxAfter": 8,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusAfter": "open",
            "directionAfter": [
              "S1",
              "S3",
              "S2"
            ],
            "private": {
              "S1": 0,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 1,
            "note": ""
          },
          {
            "seq": 3,
            "op": "pass",
            "seat": "S1",
            "handNo": 1,
            "cardId": "R01",
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": null,
            "boxBefore": 8,
            "boxAfter": 8,
            "holderBefore": "S1",
            "holderAfter": "S3",
            "boxStatusAfter": "sealed",
            "directionAfter": [
              "S1",
              "S3",
              "S2"
            ],
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 0,
            "note": ""
          },
          {
            "seq": 4,
            "op": "openPack",
            "seat": "S3",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": null,
            "boxBefore": 8,
            "boxAfter": 8,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusAfter": "open",
            "directionAfter": [
              "S1",
              "S3",
              "S2"
            ],
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 0,
            "note": ""
          },
          {
            "seq": 5,
            "op": "select",
            "seat": "S3",
            "handNo": null,
            "cardId": "R02",
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": null,
            "boxBefore": 8,
            "boxAfter": 7,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusAfter": "open",
            "directionAfter": [
              "S1",
              "S3",
              "S2"
            ],
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 1,
            "note": ""
          },
          {
            "seq": 6,
            "op": "pass",
            "seat": "S3",
            "handNo": 2,
            "cardId": "R02",
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": null,
            "boxBefore": 7,
            "boxAfter": 7,
            "holderBefore": "S3",
            "holderAfter": "S2",
            "boxStatusAfter": "sealed",
            "directionAfter": [
              "S1",
              "S3",
              "S2"
            ],
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 1
            },
            "public": 0,
            "pendingCount": 0,
            "note": ""
          }
        ],
        "perHand": [
          {
            "handNo": 1,
            "passSeq": 3,
            "seat": "S1",
            "cardId": "R01",
            "outcome": "kept",
            "round": 1,
            "boxRemaining": 8,
            "from": "S1",
            "to": "S3",
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "withdrawn": false,
            "locked": false
          },
          {
            "handNo": 2,
            "passSeq": 6,
            "seat": "S3",
            "cardId": "R02",
            "outcome": "kept",
            "round": 1,
            "boxRemaining": 7,
            "from": "S3",
            "to": "S2",
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "withdrawn": false,
            "locked": false
          }
        ],
        "final": {
          "box": 7,
          "holder": "S2",
          "status": "sealed",
          "round": 1,
          "boxIds": [
            "R03",
            "R04",
            "R05",
            "R06",
            "R07",
            "R08",
            "R09"
          ],
          "private": {
            "S1": 1,
            "S2": 0,
            "S3": 1
          },
          "privateIds": {
            "S1": [
              "R01"
            ],
            "S2": [],
            "S3": [
              "R02"
            ]
          },
          "public": 0,
          "publicIds": [],
          "pending": 0
        },
        "conservation": {
          "ok": true,
          "total": 9,
          "counts": {
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 1
            },
            "box": 7,
            "pending": 0,
            "public": 0
          },
          "duplicates": [],
          "missing": [],
          "extra": []
        },
        "everyStepConserved": true,
        "rightsTraceOk": true
      },
      "endStatesEqual": true,
      "handCountSequencesEqual": true,
      "traceabilityOk": true,
      "ok": true
    },
    {
      "name": "换向↔传递先后（密封在途边界）",
      "description": "A 换向发生在首次传递之前，pass 直接走新环 S1→S3；B 先按旧环传给 S2，再即时换向把在途包改派到 S3（留 rerouted 审计）。两版终点一致，B 多一条改派记录。",
      "a": {
        "label": "A：换向 → 选 R01 → 按新环传给 S3 → S3 开包 → 选 R02 → 传 S2",
        "ledger": [
          {
            "seq": 1,
            "op": "reverseDirection",
            "seat": null,
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": "immediate",
            "boxBefore": 9,
            "boxAfter": 9,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusAfter": "open",
            "directionAfter": [
              "S1",
              "S3",
              "S2"
            ],
            "private": {
              "S1": 0,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 0,
            "note": ""
          },
          {
            "seq": 2,
            "op": "select",
            "seat": "S1",
            "handNo": null,
            "cardId": "R01",
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": null,
            "boxBefore": 9,
            "boxAfter": 8,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusAfter": "open",
            "directionAfter": [
              "S1",
              "S3",
              "S2"
            ],
            "private": {
              "S1": 0,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 1,
            "note": ""
          },
          {
            "seq": 3,
            "op": "pass",
            "seat": "S1",
            "handNo": 1,
            "cardId": "R01",
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": null,
            "boxBefore": 8,
            "boxAfter": 8,
            "holderBefore": "S1",
            "holderAfter": "S3",
            "boxStatusAfter": "sealed",
            "directionAfter": [
              "S1",
              "S3",
              "S2"
            ],
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 0,
            "note": ""
          },
          {
            "seq": 4,
            "op": "openPack",
            "seat": "S3",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": null,
            "boxBefore": 8,
            "boxAfter": 8,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusAfter": "open",
            "directionAfter": [
              "S1",
              "S3",
              "S2"
            ],
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 0,
            "note": ""
          },
          {
            "seq": 5,
            "op": "select",
            "seat": "S3",
            "handNo": null,
            "cardId": "R02",
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": null,
            "boxBefore": 8,
            "boxAfter": 7,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusAfter": "open",
            "directionAfter": [
              "S1",
              "S3",
              "S2"
            ],
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 1,
            "note": ""
          },
          {
            "seq": 6,
            "op": "pass",
            "seat": "S3",
            "handNo": 2,
            "cardId": "R02",
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": null,
            "boxBefore": 7,
            "boxAfter": 7,
            "holderBefore": "S3",
            "holderAfter": "S2",
            "boxStatusAfter": "sealed",
            "directionAfter": [
              "S1",
              "S3",
              "S2"
            ],
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 1
            },
            "public": 0,
            "pendingCount": 0,
            "note": ""
          }
        ],
        "perHand": [
          {
            "handNo": 1,
            "passSeq": 3,
            "seat": "S1",
            "cardId": "R01",
            "outcome": "kept",
            "round": 1,
            "boxRemaining": 8,
            "from": "S1",
            "to": "S3",
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "withdrawn": false,
            "locked": false
          },
          {
            "handNo": 2,
            "passSeq": 6,
            "seat": "S3",
            "cardId": "R02",
            "outcome": "kept",
            "round": 1,
            "boxRemaining": 7,
            "from": "S3",
            "to": "S2",
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "withdrawn": false,
            "locked": false
          }
        ],
        "final": {
          "box": 7,
          "holder": "S2",
          "status": "sealed",
          "round": 1,
          "boxIds": [
            "R03",
            "R04",
            "R05",
            "R06",
            "R07",
            "R08",
            "R09"
          ],
          "private": {
            "S1": 1,
            "S2": 0,
            "S3": 1
          },
          "privateIds": {
            "S1": [
              "R01"
            ],
            "S2": [],
            "S3": [
              "R02"
            ]
          },
          "public": 0,
          "publicIds": [],
          "pending": 0
        },
        "conservation": {
          "ok": true,
          "total": 9,
          "counts": {
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 1
            },
            "box": 7,
            "pending": 0,
            "public": 0
          },
          "duplicates": [],
          "missing": [],
          "extra": []
        },
        "everyStepConserved": true,
        "rightsTraceOk": true
      },
      "b": {
        "label": "B：选 R01 → 按旧环传给 S2 → 换向改派 S3 → S3 开包 → 选 R02 → 传 S2",
        "ledger": [
          {
            "seq": 1,
            "op": "select",
            "seat": "S1",
            "handNo": null,
            "cardId": "R01",
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": null,
            "boxBefore": 9,
            "boxAfter": 8,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusAfter": "open",
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 0,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 1,
            "note": ""
          },
          {
            "seq": 2,
            "op": "pass",
            "seat": "S1",
            "handNo": 1,
            "cardId": "R01",
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": null,
            "boxBefore": 8,
            "boxAfter": 8,
            "holderBefore": "S1",
            "holderAfter": "S2",
            "boxStatusAfter": "sealed",
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 0,
            "note": ""
          },
          {
            "seq": 3,
            "op": "reverseDirection",
            "seat": null,
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": "immediate",
            "boxBefore": 8,
            "boxAfter": 8,
            "holderBefore": "S2",
            "holderAfter": "S3",
            "boxStatusAfter": "sealed",
            "directionAfter": [
              "S1",
              "S3",
              "S2"
            ],
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 0,
            "note": ""
          },
          {
            "seq": 4,
            "op": "openPack",
            "seat": "S3",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": null,
            "boxBefore": 8,
            "boxAfter": 8,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusAfter": "open",
            "directionAfter": [
              "S1",
              "S3",
              "S2"
            ],
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 0,
            "note": ""
          },
          {
            "seq": 5,
            "op": "select",
            "seat": "S3",
            "handNo": null,
            "cardId": "R02",
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": null,
            "boxBefore": 8,
            "boxAfter": 7,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusAfter": "open",
            "directionAfter": [
              "S1",
              "S3",
              "S2"
            ],
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 1,
            "note": ""
          },
          {
            "seq": 6,
            "op": "pass",
            "seat": "S3",
            "handNo": 2,
            "cardId": "R02",
            "ok": true,
            "code": null,
            "skip": 0,
            "mode": null,
            "boxBefore": 7,
            "boxAfter": 7,
            "holderBefore": "S3",
            "holderAfter": "S2",
            "boxStatusAfter": "sealed",
            "directionAfter": [
              "S1",
              "S3",
              "S2"
            ],
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 1
            },
            "public": 0,
            "pendingCount": 0,
            "note": ""
          }
        ],
        "perHand": [
          {
            "handNo": 1,
            "passSeq": 2,
            "seat": "S1",
            "cardId": "R01",
            "outcome": "kept",
            "round": 1,
            "boxRemaining": 8,
            "from": "S1",
            "to": "S3",
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "rerouted": true,
            "originalSentTo": "S2",
            "withdrawn": false,
            "locked": false
          },
          {
            "handNo": 2,
            "passSeq": 6,
            "seat": "S3",
            "cardId": "R02",
            "outcome": "kept",
            "round": 1,
            "boxRemaining": 7,
            "from": "S3",
            "to": "S2",
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "rerouted": false,
            "originalSentTo": null,
            "withdrawn": false,
            "locked": false
          }
        ],
        "final": {
          "box": 7,
          "holder": "S2",
          "status": "sealed",
          "round": 1,
          "boxIds": [
            "R03",
            "R04",
            "R05",
            "R06",
            "R07",
            "R08",
            "R09"
          ],
          "private": {
            "S1": 1,
            "S2": 0,
            "S3": 1
          },
          "privateIds": {
            "S1": [
              "R01"
            ],
            "S2": [],
            "S3": [
              "R02"
            ]
          },
          "public": 0,
          "publicIds": [],
          "pending": 0
        },
        "conservation": {
          "ok": true,
          "total": 9,
          "counts": {
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 1
            },
            "box": 7,
            "pending": 0,
            "public": 0
          },
          "duplicates": [],
          "missing": [],
          "extra": []
        },
        "everyStepConserved": true,
        "rightsTraceOk": true
      },
      "endStatesEqual": true,
      "handCountSequencesEqual": true,
      "traceabilityOk": true,
      "ok": true
    }
  ],
  "lastTwo": {
    "scenario": "concurrentLastTwo",
    "target": "B02",
    "lastTwo": [
      "S2",
      "S3"
    ],
    "lockedHandoff": {
      "schedules": 2,
      "badSchedules": 0,
      "doubleTakeSchedules": 0,
      "winners": {
        "S2": 1,
        "S3": 1
      }
    },
    "revocableSafe": {
      "schedules": 6,
      "badSchedules": 0,
      "doubleTakeSchedules": 0,
      "winners": {
        "S2": 3,
        "S3": 3
      }
    },
    "revocableNaive": {
      "schedules": 6,
      "badSchedules": 6,
      "doubleTakeSchedules": 6,
      "winners": {
        "S3": 3,
        "S2": 3
      }
    },
    "revoke": {
      "schedules": 6,
      "badSchedules": 0,
      "doubleTakeSchedules": 0
    },
    "productionConservationOk": true,
    "naiveHazardReproduced": true,
    "certificate": "最后两席 S2 与 S3 同时改选 B02：锁定后交接 2 个交错全部守恒（0 双取）；安全可撤销预约 6 交错全部守恒；朴素预约 6/6 复现双取（反面）。"
  },
  "recordedAt": "2026-12-06T03:29:46.418Z",
  "recorder": "tests/ring-extras-check.cjs"
};
})(typeof globalThis !== "undefined" ? globalThis : this);
