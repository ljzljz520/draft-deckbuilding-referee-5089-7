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
    }
  }
};
})(typeof globalThis !== "undefined" ? globalThis : this);
