/* 本文件由 tests/build.cjs 从 data/reference-input.json 生成，请勿手改 */
(function (g) { g.DRAFT_REFERENCE_INPUT = {
  "format": "draft-ring-box/reference-input@1",
  "name": "三人环传的小牌盒 · 参考输入",
  "description": "三人环传轮抽组牌应用的确定性参考输入：席位方向、牌张身份、盒内次序与逐手操作脚本。所有数量预期由 tests/compute-expected.cjs 另算到 data/reference-expected.json，断言由 tests/assertions.cjs 执行。",
  "direction": ["S1", "S2", "S3"],
  "ring": "S1→S2→S3→S1",
  "passRule": "当前持盒席先从打开的牌堆中选取一张暂存，再把余牌密封传给下家；下家开包后才能选牌。撤牌仅允许在『下家尚未开包且本席未查看私牌』时把本席刚送出的一手原样复原。",
  "seats": [
    { "id": "S1", "name": "席1", "title": "东座 · 林", "color": "#e0a458" },
    { "id": "S2", "name": "席2", "title": "南座 · 陈", "color": "#6fb7a8" },
    { "id": "S3", "name": "席3", "title": "西座 · 周", "color": "#9b8fd4" }
  ],
  "scenarios": {
    "canonical": {
      "title": "主参考局：12 张牌环传，含一次合法撤牌后换牌",
      "cards": [
        { "id": "K01", "name": "星火斥候", "cost": 1, "kind": "斥候" },
        { "id": "K02", "name": "苔原弓手", "cost": 2, "kind": "弓手" },
        { "id": "K03", "name": "铁盾卫兵", "cost": 2, "kind": "卫士" },
        { "id": "K04", "name": "符文织者", "cost": 3, "kind": "法师" },
        { "id": "K05", "name": "林间德鲁伊", "cost": 3, "kind": "德鲁伊" },
        { "id": "K06", "name": "疾风骑兵", "cost": 4, "kind": "骑兵" },
        { "id": "K07", "name": "熔岩巨像", "cost": 5, "kind": "巨像" },
        { "id": "K08", "name": "月影刺客", "cost": 3, "kind": "刺客" },
        { "id": "K09", "name": "圣辉骑士", "cost": 4, "kind": "骑士" },
        { "id": "K10", "name": "远古树灵", "cost": 5, "kind": "树灵" },
        { "id": "K11", "name": "风暴元素", "cost": 6, "kind": "元素" },
        { "id": "K12", "name": "龙巢守护者", "cost": 7, "kind": "龙" }
      ],
      "initialBox": ["K01", "K02", "K03", "K04", "K05", "K06", "K07", "K08", "K09", "K10", "K11", "K12"],
      "holder": "S1",
      "actions": [
        { "op": "select", "seat": "S1", "card": "K03" },
        { "op": "pass", "seat": "S1" },
        { "op": "withdraw", "seat": "S1", "expect": { "ok": true } },
        { "op": "select", "seat": "S1", "card": "K07" },
        { "op": "pass", "seat": "S1" },
        { "op": "openPack", "seat": "S2" },
        { "op": "select", "seat": "S2", "card": "K02" },
        { "op": "pass", "seat": "S2" },
        { "op": "openPack", "seat": "S3" },
        { "op": "select", "seat": "S3", "card": "K09" },
        { "op": "pass", "seat": "S3" },
        { "op": "openPack", "seat": "S1" }
      ]
    },
    "withdrawBeforeOpen": {
      "title": "撤牌对照 A：下家开包之前（信息未公开，可撤回并换牌）",
      "contrast": "与 B 场景的撤牌按钮外观完全相同；唯一区别是此刻下家 S2 尚未开包、S1 也未查看私牌，选择可以原样复原为盲选状态。",
      "cards": [
        { "id": "K01", "name": "星火斥候", "cost": 1, "kind": "斥候" },
        { "id": "K02", "name": "苔原弓手", "cost": 2, "kind": "弓手" },
        { "id": "K03", "name": "铁盾卫兵", "cost": 2, "kind": "卫士" },
        { "id": "K04", "name": "符文织者", "cost": 3, "kind": "法师" },
        { "id": "K05", "name": "林间德鲁伊", "cost": 3, "kind": "德鲁伊" },
        { "id": "K06", "name": "疾风骑兵", "cost": 4, "kind": "骑兵" },
        { "id": "K07", "name": "熔岩巨像", "cost": 5, "kind": "巨像" },
        { "id": "K08", "name": "月影刺客", "cost": 3, "kind": "刺客" },
        { "id": "K09", "name": "圣辉骑士", "cost": 4, "kind": "骑士" },
        { "id": "K10", "name": "远古树灵", "cost": 5, "kind": "树灵" },
        { "id": "K11", "name": "风暴元素", "cost": 6, "kind": "元素" },
        { "id": "K12", "name": "龙巢守护者", "cost": 7, "kind": "龙" }
      ],
      "initialBox": ["K01", "K02", "K03", "K04", "K05", "K06", "K07", "K08", "K09", "K10", "K11", "K12"],
      "holder": "S1",
      "actions": [
        { "op": "select", "seat": "S1", "card": "K03" },
        { "op": "pass", "seat": "S1" },
        { "op": "withdraw", "seat": "S1", "expect": { "ok": true } },
        { "op": "select", "seat": "S1", "card": "K07" },
        { "op": "pass", "seat": "S1" }
      ]
    },
    "withdrawAfterView": {
      "title": "撤牌对照 B：查看私牌之后（内容已看过，不能复原为盲选）",
      "contrast": "机械状态与 A 完全同形：S1 刚送出 K05、余牌密封在 S2 处且 S2 未开包。差异事件是 S1 先『查看私牌』，K05 的身份已进入其已知信息；此时同一个撤牌按钮必须被拒绝，只能锁住该手或按桌规重新发包。",
      "cards": [
        { "id": "K01", "name": "星火斥候", "cost": 1, "kind": "斥候" },
        { "id": "K02", "name": "苔原弓手", "cost": 2, "kind": "弓手" },
        { "id": "K03", "name": "铁盾卫兵", "cost": 2, "kind": "卫士" },
        { "id": "K04", "name": "符文织者", "cost": 3, "kind": "法师" },
        { "id": "K05", "name": "林间德鲁伊", "cost": 3, "kind": "德鲁伊" },
        { "id": "K06", "name": "疾风骑兵", "cost": 4, "kind": "骑兵" },
        { "id": "K07", "name": "熔岩巨像", "cost": 5, "kind": "巨像" },
        { "id": "K08", "name": "月影刺客", "cost": 3, "kind": "刺客" },
        { "id": "K09", "name": "圣辉骑士", "cost": 4, "kind": "骑士" },
        { "id": "K10", "name": "远古树灵", "cost": 5, "kind": "树灵" },
        { "id": "K11", "name": "风暴元素", "cost": 6, "kind": "元素" },
        { "id": "K12", "name": "龙巢守护者", "cost": 7, "kind": "龙" }
      ],
      "initialBox": ["K01", "K02", "K03", "K04", "K05", "K06", "K07", "K08", "K09", "K10", "K11", "K12"],
      "holder": "S1",
      "actions": [
        { "op": "select", "seat": "S1", "card": "K05" },
        { "op": "pass", "seat": "S1" },
        { "op": "viewPrivate", "seat": "S1" },
        { "op": "withdraw", "seat": "S1", "expect": { "ok": false, "code": "WITHDRAW_CONTENT_VIEWED" } }
      ],
      "branches": {
        "lock": {
          "title": "桌规分支一：锁住该手，继续环传",
          "actions": [
            { "op": "lockHand", "handNo": 1 },
            { "op": "openPack", "seat": "S2" },
            { "op": "select", "seat": "S2", "card": "K02" },
            { "op": "pass", "seat": "S2" }
          ]
        },
        "redeal": {
          "title": "桌规分支二：锁住该手，按桌规重新发包",
          "actions": [
            { "op": "lockHand", "handNo": 1 },
            { "op": "redeal", "seed": 20261204 }
          ]
        }
      }
    },
    "concurrentLastTwo": {
      "title": "最后两席同时改选：锁定后交接 vs 可撤销预约",
      "description": "传牌边界上最后两席 S2、S3 同时针对冻结边界牌堆中的同一张牌 B02 发起改选。枚举两个席位微操作的全部交错次序，比较三种协议是否会让同一张牌被前后两人取走。",
      "lastTwo": ["S2", "S3"],
      "target": "B02",
      "fallback": "B03",
      "freezeCards": ["B01", "B02", "B03", "B04", "B05", "B06"],
      "cards": [
        { "id": "B01", "name": "边界牌 01", "kind": "边界" },
        { "id": "B02", "name": "边界牌 02 · 争议牌", "kind": "边界" },
        { "id": "B03", "name": "边界牌 03 · 备选", "kind": "边界" },
        { "id": "B04", "name": "边界牌 04", "kind": "边界" },
        { "id": "B05", "name": "边界牌 05", "kind": "边界" },
        { "id": "B06", "name": "边界牌 06", "kind": "边界" }
      ]
    },
    "practiceThree": {
      "title": "练习局：每人三张（共 9 张），沿传牌方向追踪 T09 回到原玩家",
      "description": "把牌堆缩小为 9 张，三人各完成 3 次选取。指定追踪牌 T09 始终留在余牌中，观察它随盒沿 S1→S2→S3→S1 环传，在第 3 次交接后回到首发持盒席 S1。",
      "track": { "cardId": "T09", "originSeat": "S1", "note": "T09 是盒内次序最末一张；前三个手都选走了靠前的牌，因此它随余牌完成第一圈并回到 S1。" },
      "cards": [
        { "id": "T01", "name": "练习卡 01", "kind": "练习" },
        { "id": "T02", "name": "练习卡 02", "kind": "练习" },
        { "id": "T03", "name": "练习卡 03", "kind": "练习" },
        { "id": "T04", "name": "练习卡 04", "kind": "练习" },
        { "id": "T05", "name": "练习卡 05", "kind": "练习" },
        { "id": "T06", "name": "练习卡 06", "kind": "练习" },
        { "id": "T07", "name": "练习卡 07", "kind": "练习" },
        { "id": "T08", "name": "练习卡 08", "kind": "练习" },
        { "id": "T09", "name": "练习卡 09 · 追踪牌", "kind": "追踪" }
      ],
      "initialBox": ["T01", "T02", "T03", "T04", "T05", "T06", "T07", "T08", "T09"],
      "holder": "S1",
      "actions": [
        { "op": "select", "seat": "S1", "card": "T01" },
        { "op": "pass", "seat": "S1" },
        { "op": "openPack", "seat": "S2" },
        { "op": "select", "seat": "S2", "card": "T02" },
        { "op": "pass", "seat": "S2" },
        { "op": "openPack", "seat": "S3" },
        { "op": "select", "seat": "S3", "card": "T03" },
        { "op": "pass", "seat": "S3" },
        { "op": "openPack", "seat": "S1" },
        { "op": "select", "seat": "S1", "card": "T04" },
        { "op": "pass", "seat": "S1" },
        { "op": "openPack", "seat": "S2" },
        { "op": "select", "seat": "S2", "card": "T05" },
        { "op": "pass", "seat": "S2" },
        { "op": "openPack", "seat": "S3" },
        { "op": "select", "seat": "S3", "card": "T06" },
        { "op": "pass", "seat": "S3" },
        { "op": "openPack", "seat": "S1" },
        { "op": "select", "seat": "S1", "card": "T07" },
        { "op": "pass", "seat": "S1" },
        { "op": "openPack", "seat": "S2" },
        { "op": "select", "seat": "S2", "card": "T08" },
        { "op": "pass", "seat": "S2" },
        { "op": "openPack", "seat": "S3" },
        { "op": "select", "seat": "S3", "card": "T09" },
        { "op": "pass", "seat": "S3" }
      ]
    },
    "ringReverse": {
      "title": "换向·弃传演示盒：9 张 R 卡，即时重排策略（换向重算在途收件环 + 反向跳席 + 弃传公共堆 + 再启一轮）",
      "description": "同一三人环传小牌盒缩小为 R01-R09 九张。前两手沿原环 S1→S2→S3；第 6 步在第 2 手余牌密封于 S3、S3 未开包时执行轮次换向（immediate），引擎按换向后环序 S1→S3→S2 把在途牌包重派给 S1；第 9 步 S1 在新环序下跳过一席（skip=1），收件环重算为 S2；第 12 步 S2 弃传 R04 入公共弃牌堆；第 13 步开启第二轮，随后完成第二轮新手牌。每手传递后盒余严格为 8..0。",
      "ringExtras": true,
      "reverseMode": "immediate",
      "cards": [
        { "id": "R01", "name": "环传卡 01", "cost": 1, "kind": "环传" },
        { "id": "R02", "name": "环传卡 02", "cost": 2, "kind": "环传" },
        { "id": "R03", "name": "环传卡 03", "cost": 2, "kind": "环传" },
        { "id": "R04", "name": "环传卡 04 · 弃传", "cost": 3, "kind": "弃传" },
        { "id": "R05", "name": "环传卡 05", "cost": 3, "kind": "环传" },
        { "id": "R06", "name": "环传卡 06", "cost": 4, "kind": "环传" },
        { "id": "R07", "name": "环传卡 07", "cost": 5, "kind": "环传" },
        { "id": "R08", "name": "环传卡 08", "cost": 3, "kind": "环传" },
        { "id": "R09", "name": "环传卡 09", "cost": 4, "kind": "环传" }
      ],
      "initialBox": ["R01", "R02", "R03", "R04", "R05", "R06", "R07", "R08", "R09"],
      "holder": "S1",
      "actions": [
        { "op": "select", "seat": "S1", "card": "R01" },
        { "op": "pass", "seat": "S1" },
        { "op": "openPack", "seat": "S2" },
        { "op": "select", "seat": "S2", "card": "R02" },
        { "op": "pass", "seat": "S2" },
        { "op": "reverseDirection", "mode": "immediate", "expect": { "ok": true } },
        { "op": "openPack", "seat": "S1" },
        { "op": "select", "seat": "S1", "card": "R03" },
        { "op": "pass", "seat": "S1", "skip": 1 },
        { "op": "openPack", "seat": "S2" },
        { "op": "select", "seat": "S2", "card": "R04" },
        { "op": "discardPass", "seat": "S2", "expect": { "ok": true } },
        { "op": "beginRound", "expect": { "ok": true } },
        { "op": "openPack", "seat": "S1" },
        { "op": "select", "seat": "S1", "card": "R05" },
        { "op": "pass", "seat": "S1" },
        { "op": "openPack", "seat": "S3" },
        { "op": "select", "seat": "S3", "card": "R06" },
        { "op": "pass", "seat": "S3" },
        { "op": "openPack", "seat": "S2" },
        { "op": "select", "seat": "S2", "card": "R07" },
        { "op": "pass", "seat": "S2" },
        { "op": "openPack", "seat": "S1" },
        { "op": "select", "seat": "S1", "card": "R08" },
        { "op": "pass", "seat": "S1" },
        { "op": "openPack", "seat": "S3" },
        { "op": "select", "seat": "S3", "card": "R09" },
        { "op": "pass", "seat": "S3" }
      ]
    },
    "ringReverseHold": {
      "title": "换向·保留原轮次策略对照盒：同一 9 张 R 卡，deferred 换向不重路由在途包",
      "description": "与 ringReverse 同牌盒、同选牌次序 R01..R09，但第 6 步换向采用 deferred：环序仍为 S1→S2→S3，第 2 手余牌仍在 S3；第 7 步 S3 开包完成交接后才提交新环序 S1→S3→S2。此后第 3 手 S3 在新环序下跳过一席（skip=1）重算到 S1；第 4 手 S1 弃传 R04。用于与 immediate 策略逐手比较收件流向（盒余序列相同，取牌席位与私牌分布不同）。",
      "ringExtras": true,
      "reverseMode": "deferred",
      "cards": [
        { "id": "R01", "name": "环传卡 01", "cost": 1, "kind": "环传" },
        { "id": "R02", "name": "环传卡 02", "cost": 2, "kind": "环传" },
        { "id": "R03", "name": "环传卡 03", "cost": 2, "kind": "环传" },
        { "id": "R04", "name": "环传卡 04 · 弃传", "cost": 3, "kind": "弃传" },
        { "id": "R05", "name": "环传卡 05", "cost": 3, "kind": "环传" },
        { "id": "R06", "name": "环传卡 06", "cost": 4, "kind": "环传" },
        { "id": "R07", "name": "环传卡 07", "cost": 5, "kind": "环传" },
        { "id": "R08", "name": "环传卡 08", "cost": 3, "kind": "环传" },
        { "id": "R09", "name": "环传卡 09", "cost": 4, "kind": "环传" }
      ],
      "initialBox": ["R01", "R02", "R03", "R04", "R05", "R06", "R07", "R08", "R09"],
      "holder": "S1",
      "actions": [
        { "op": "select", "seat": "S1", "card": "R01" },
        { "op": "pass", "seat": "S1" },
        { "op": "openPack", "seat": "S2" },
        { "op": "select", "seat": "S2", "card": "R02" },
        { "op": "pass", "seat": "S2" },
        { "op": "reverseDirection", "mode": "deferred", "expect": { "ok": true } },
        { "op": "openPack", "seat": "S3" },
        { "op": "select", "seat": "S3", "card": "R03" },
        { "op": "pass", "seat": "S3", "skip": 1 },
        { "op": "openPack", "seat": "S1" },
        { "op": "select", "seat": "S1", "card": "R04" },
        { "op": "discardPass", "seat": "S1", "expect": { "ok": true } },
        { "op": "beginRound", "expect": { "ok": true } },
        { "op": "openPack", "seat": "S3" },
        { "op": "select", "seat": "S3", "card": "R05" },
        { "op": "pass", "seat": "S3" },
        { "op": "openPack", "seat": "S2" },
        { "op": "select", "seat": "S2", "card": "R06" },
        { "op": "pass", "seat": "S2" },
        { "op": "openPack", "seat": "S1" },
        { "op": "select", "seat": "S1", "card": "R07" },
        { "op": "pass", "seat": "S1" },
        { "op": "openPack", "seat": "S3" },
        { "op": "select", "seat": "S3", "card": "R08" },
        { "op": "pass", "seat": "S3" },
        { "op": "openPack", "seat": "S2" },
        { "op": "select", "seat": "S2", "card": "R09" },
        { "op": "pass", "seat": "S2" }
      ]
    }
  },
  "ringExtrasLab": {
    "note": "轮次换向/弃传/跳席的受控对照实验室数据：A/B 开关使用同一 R01-R09 牌盒与同一选牌次序；顺序交换成对剧本只改动作先后。由 assets/engine.js RingLab 与 tests/ring-extras-check.cjs 消费。",
    "ab": {
      "offActions": [
        { "op": "select", "seat": "S1", "card": "R01" },
        { "op": "pass", "seat": "S1" },
        { "op": "openPack", "seat": "S2" },
        { "op": "select", "seat": "S2", "card": "R02" },
        { "op": "pass", "seat": "S2" },
        { "op": "openPack", "seat": "S3" },
        { "op": "select", "seat": "S3", "card": "R03" },
        { "op": "pass", "seat": "S3" },
        { "op": "openPack", "seat": "S1" },
        { "op": "select", "seat": "S1", "card": "R04" },
        { "op": "pass", "seat": "S1" },
        { "op": "openPack", "seat": "S2" },
        { "op": "select", "seat": "S2", "card": "R05" },
        { "op": "pass", "seat": "S2" },
        { "op": "openPack", "seat": "S3" },
        { "op": "select", "seat": "S3", "card": "R06" },
        { "op": "pass", "seat": "S3" },
        { "op": "openPack", "seat": "S1" },
        { "op": "select", "seat": "S1", "card": "R07" },
        { "op": "pass", "seat": "S1" },
        { "op": "openPack", "seat": "S2" },
        { "op": "select", "seat": "S2", "card": "R08" },
        { "op": "pass", "seat": "S2" },
        { "op": "openPack", "seat": "S3" },
        { "op": "select", "seat": "S3", "card": "R09" },
        { "op": "pass", "seat": "S3" }
      ]
    },
    "orderSwap": {
      "pairs": [
        {
          "name": "换向↔选牌先后（暂存边界）",
          "description": "A 先换向再选 R01 并传递；B 先选 R01 暂存、再换向、再传递。传递时才按当前环序计算收件席，两版终点身份与每手盒余一致。",
          "scenarioKey": "ringReverse",
          "a": {
            "label": "A：换向 → 选 R01 → 传递 → S3 开包 → 选 R02 → 传递",
            "overrides": { "ringExtras": true, "reverseMode": "immediate" },
            "actions": [
              { "op": "reverseDirection", "mode": "immediate" },
              { "op": "select", "seat": "S1", "card": "R01" },
              { "op": "pass", "seat": "S1" },
              { "op": "openPack", "seat": "S3" },
              { "op": "select", "seat": "S3", "card": "R02" },
              { "op": "pass", "seat": "S3" }
            ]
          },
          "b": {
            "label": "B：选 R01 暂存 → 换向 → 传递 → S3 开包 → 选 R02 → 传递",
            "overrides": { "ringExtras": true, "reverseMode": "immediate" },
            "actions": [
              { "op": "select", "seat": "S1", "card": "R01" },
              { "op": "reverseDirection", "mode": "immediate" },
              { "op": "pass", "seat": "S1" },
              { "op": "openPack", "seat": "S3" },
              { "op": "select", "seat": "S3", "card": "R02" },
              { "op": "pass", "seat": "S3" }
            ]
          }
        },
        {
          "name": "换向↔传递先后（密封在途边界）",
          "description": "A 换向发生在首次传递之前，pass 直接走新环 S1→S3；B 先按旧环传给 S2，再即时换向把在途包改派到 S3（留 rerouted 审计）。两版终点一致，B 多一条改派记录。",
          "scenarioKey": "ringReverse",
          "a": {
            "label": "A：换向 → 选 R01 → 按新环传给 S3 → S3 开包 → 选 R02 → 传 S2",
            "overrides": { "ringExtras": true, "reverseMode": "immediate" },
            "actions": [
              { "op": "reverseDirection", "mode": "immediate" },
              { "op": "select", "seat": "S1", "card": "R01" },
              { "op": "pass", "seat": "S1" },
              { "op": "openPack", "seat": "S3" },
              { "op": "select", "seat": "S3", "card": "R02" },
              { "op": "pass", "seat": "S3" }
            ]
          },
          "b": {
            "label": "B：选 R01 → 按旧环传给 S2 → 换向改派 S3 → S3 开包 → 选 R02 → 传 S2",
            "overrides": { "ringExtras": true, "reverseMode": "immediate" },
            "actions": [
              { "op": "select", "seat": "S1", "card": "R01" },
              { "op": "pass", "seat": "S1" },
              { "op": "reverseDirection", "mode": "immediate" },
              { "op": "openPack", "seat": "S3" },
              { "op": "select", "seat": "S3", "card": "R02" },
              { "op": "pass", "seat": "S3" }
            ]
          }
        }
      ]
    }
  }
};
})(typeof globalThis !== "undefined" ? globalThis : this);
