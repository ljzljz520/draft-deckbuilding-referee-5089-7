/* 本文件由 tests/build.cjs 从 data/reference-expected.json 生成，请勿手改 */
(function (g) { g.DRAFT_REFERENCE_EXPECTED = {
  "meta": {
    "generator": "tests/compute-expected.cjs",
    "method": "独立计数台账（不加载 assets/engine.js）：逐动作算术推导盒内剩余、三席私牌张数、持盒席与公开时点；并发部分为独立交错枚举。",
    "input": "data/reference-input.json",
    "rowContract": "ledger 每行对应一次动作（含被拒撤牌）；boxAfter 为动作后盒内张数；private 为三席私牌张数；seq 为该运行内从 1 开始的动作序号（分支续接基线序号）。"
  },
  "scenarios": {
    "canonical": {
      "ledger": [
        {
          "seq": 1,
          "op": "select",
          "seat": "S1",
          "handNo": null,
          "cardId": "K03",
          "ok": true,
          "code": null,
          "boxBefore": 12,
          "boxAfter": 11,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusBefore": "open",
          "boxStatusAfter": "open",
          "private": {
            "S1": 0,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 1
        },
        {
          "seq": 2,
          "op": "pass",
          "seat": "S1",
          "handNo": 1,
          "cardId": "K03",
          "ok": true,
          "code": null,
          "boxBefore": 11,
          "boxAfter": 11,
          "holderBefore": "S1",
          "holderAfter": "S2",
          "boxStatusBefore": "open",
          "boxStatusAfter": "sealed",
          "private": {
            "S1": 1,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 3,
          "op": "withdraw",
          "seat": "S1",
          "handNo": 1,
          "cardId": "K03",
          "ok": true,
          "code": null,
          "boxBefore": 11,
          "boxAfter": 12,
          "holderBefore": "S2",
          "holderAfter": "S1",
          "boxStatusBefore": "sealed",
          "boxStatusAfter": "open",
          "private": {
            "S1": 0,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 4,
          "op": "select",
          "seat": "S1",
          "handNo": null,
          "cardId": "K07",
          "ok": true,
          "code": null,
          "boxBefore": 12,
          "boxAfter": 11,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusBefore": "open",
          "boxStatusAfter": "open",
          "private": {
            "S1": 0,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 1
        },
        {
          "seq": 5,
          "op": "pass",
          "seat": "S1",
          "handNo": 2,
          "cardId": "K07",
          "ok": true,
          "code": null,
          "boxBefore": 11,
          "boxAfter": 11,
          "holderBefore": "S1",
          "holderAfter": "S2",
          "boxStatusBefore": "open",
          "boxStatusAfter": "sealed",
          "private": {
            "S1": 1,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 6,
          "op": "openPack",
          "seat": "S2",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "boxBefore": 11,
          "boxAfter": 11,
          "holderBefore": "S2",
          "holderAfter": "S2",
          "boxStatusBefore": "sealed",
          "boxStatusAfter": "open",
          "private": {
            "S1": 1,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 7,
          "op": "select",
          "seat": "S2",
          "handNo": null,
          "cardId": "K02",
          "ok": true,
          "code": null,
          "boxBefore": 11,
          "boxAfter": 10,
          "holderBefore": "S2",
          "holderAfter": "S2",
          "boxStatusBefore": "open",
          "boxStatusAfter": "open",
          "private": {
            "S1": 1,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 1
        },
        {
          "seq": 8,
          "op": "pass",
          "seat": "S2",
          "handNo": 3,
          "cardId": "K02",
          "ok": true,
          "code": null,
          "boxBefore": 10,
          "boxAfter": 10,
          "holderBefore": "S2",
          "holderAfter": "S3",
          "boxStatusBefore": "open",
          "boxStatusAfter": "sealed",
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 9,
          "op": "openPack",
          "seat": "S3",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "boxBefore": 10,
          "boxAfter": 10,
          "holderBefore": "S3",
          "holderAfter": "S3",
          "boxStatusBefore": "sealed",
          "boxStatusAfter": "open",
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 10,
          "op": "select",
          "seat": "S3",
          "handNo": null,
          "cardId": "K09",
          "ok": true,
          "code": null,
          "boxBefore": 10,
          "boxAfter": 9,
          "holderBefore": "S3",
          "holderAfter": "S3",
          "boxStatusBefore": "open",
          "boxStatusAfter": "open",
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 1
        },
        {
          "seq": 11,
          "op": "pass",
          "seat": "S3",
          "handNo": 4,
          "cardId": "K09",
          "ok": true,
          "code": null,
          "boxBefore": 9,
          "boxAfter": 9,
          "holderBefore": "S3",
          "holderAfter": "S1",
          "boxStatusBefore": "open",
          "boxStatusAfter": "sealed",
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 1
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 12,
          "op": "openPack",
          "seat": "S1",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "boxBefore": 9,
          "boxAfter": 9,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusBefore": "sealed",
          "boxStatusAfter": "open",
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 1
          },
          "public": 0,
          "pendingCount": 0
        }
      ],
      "handTable": [
        {
          "handNo": 1,
          "passSeq": 2,
          "seat": "S1",
          "cardId": "K03",
          "boxRemaining": 11,
          "ownerAfter": "S2",
          "ownerLabel": "S2（下家持盒）",
          "sealedStatus": "sealed",
          "withdrawn": true,
          "publicAt": null,
          "publicAtLabel": "该手已撤回，不产生公开"
        },
        {
          "handNo": 2,
          "passSeq": 5,
          "seat": "S1",
          "cardId": "K07",
          "boxRemaining": 11,
          "ownerAfter": "S2",
          "ownerLabel": "S2（下家持盒）",
          "sealedStatus": "sealed",
          "withdrawn": false,
          "publicAt": {
            "seq": 6,
            "op": "openPack",
            "seat": "S2",
            "label": "第 6 步 S2 开包"
          },
          "publicAtLabel": "第 6 步 S2 开包"
        },
        {
          "handNo": 3,
          "passSeq": 8,
          "seat": "S2",
          "cardId": "K02",
          "boxRemaining": 10,
          "ownerAfter": "S3",
          "ownerLabel": "S3（下家持盒）",
          "sealedStatus": "sealed",
          "withdrawn": false,
          "publicAt": {
            "seq": 9,
            "op": "openPack",
            "seat": "S3",
            "label": "第 9 步 S3 开包"
          },
          "publicAtLabel": "第 9 步 S3 开包"
        },
        {
          "handNo": 4,
          "passSeq": 11,
          "seat": "S3",
          "cardId": "K09",
          "boxRemaining": 9,
          "ownerAfter": "S1",
          "ownerLabel": "S1（下家持盒）",
          "sealedStatus": "sealed",
          "withdrawn": false,
          "publicAt": {
            "seq": 12,
            "op": "openPack",
            "seat": "S1",
            "label": "第 12 步 S1 开包"
          },
          "publicAtLabel": "第 12 步 S1 开包"
        }
      ],
      "final": {
        "box": 9,
        "holder": "S1",
        "status": "open",
        "round": 1,
        "private": {
          "S1": 1,
          "S2": 1,
          "S3": 1
        },
        "privateIds": {
          "S1": [
            "K07"
          ],
          "S2": [
            "K02"
          ],
          "S3": [
            "K09"
          ]
        }
      }
    },
    "withdrawBeforeOpen": {
      "ledger": [
        {
          "seq": 1,
          "op": "select",
          "seat": "S1",
          "handNo": null,
          "cardId": "K03",
          "ok": true,
          "code": null,
          "boxBefore": 12,
          "boxAfter": 11,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusBefore": "open",
          "boxStatusAfter": "open",
          "private": {
            "S1": 0,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 1
        },
        {
          "seq": 2,
          "op": "pass",
          "seat": "S1",
          "handNo": 1,
          "cardId": "K03",
          "ok": true,
          "code": null,
          "boxBefore": 11,
          "boxAfter": 11,
          "holderBefore": "S1",
          "holderAfter": "S2",
          "boxStatusBefore": "open",
          "boxStatusAfter": "sealed",
          "private": {
            "S1": 1,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 3,
          "op": "withdraw",
          "seat": "S1",
          "handNo": 1,
          "cardId": "K03",
          "ok": true,
          "code": null,
          "boxBefore": 11,
          "boxAfter": 12,
          "holderBefore": "S2",
          "holderAfter": "S1",
          "boxStatusBefore": "sealed",
          "boxStatusAfter": "open",
          "private": {
            "S1": 0,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 4,
          "op": "select",
          "seat": "S1",
          "handNo": null,
          "cardId": "K07",
          "ok": true,
          "code": null,
          "boxBefore": 12,
          "boxAfter": 11,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusBefore": "open",
          "boxStatusAfter": "open",
          "private": {
            "S1": 0,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 1
        },
        {
          "seq": 5,
          "op": "pass",
          "seat": "S1",
          "handNo": 2,
          "cardId": "K07",
          "ok": true,
          "code": null,
          "boxBefore": 11,
          "boxAfter": 11,
          "holderBefore": "S1",
          "holderAfter": "S2",
          "boxStatusBefore": "open",
          "boxStatusAfter": "sealed",
          "private": {
            "S1": 1,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0
        }
      ],
      "handTable": [
        {
          "handNo": 1,
          "passSeq": 2,
          "seat": "S1",
          "cardId": "K03",
          "boxRemaining": 11,
          "ownerAfter": "S2",
          "ownerLabel": "S2（下家持盒）",
          "sealedStatus": "sealed",
          "withdrawn": true,
          "publicAt": null,
          "publicAtLabel": "该手已撤回，不产生公开"
        },
        {
          "handNo": 2,
          "passSeq": 5,
          "seat": "S1",
          "cardId": "K07",
          "boxRemaining": 11,
          "ownerAfter": "S2",
          "ownerLabel": "S2（下家持盒）",
          "sealedStatus": "sealed",
          "withdrawn": false,
          "publicAt": null,
          "publicAtLabel": "剧本结束时仍密封，尚未公开"
        }
      ],
      "final": {
        "box": 11,
        "holder": "S2",
        "status": "sealed",
        "round": 1,
        "private": {
          "S1": 1,
          "S2": 0,
          "S3": 0
        },
        "privateIds": {
          "S1": [
            "K07"
          ],
          "S2": [],
          "S3": []
        }
      }
    },
    "practiceThree": {
      "ledger": [
        {
          "seq": 1,
          "op": "select",
          "seat": "S1",
          "handNo": null,
          "cardId": "T01",
          "ok": true,
          "code": null,
          "boxBefore": 9,
          "boxAfter": 8,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusBefore": "open",
          "boxStatusAfter": "open",
          "private": {
            "S1": 0,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 1
        },
        {
          "seq": 2,
          "op": "pass",
          "seat": "S1",
          "handNo": 1,
          "cardId": "T01",
          "ok": true,
          "code": null,
          "boxBefore": 8,
          "boxAfter": 8,
          "holderBefore": "S1",
          "holderAfter": "S2",
          "boxStatusBefore": "open",
          "boxStatusAfter": "sealed",
          "private": {
            "S1": 1,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 3,
          "op": "openPack",
          "seat": "S2",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "boxBefore": 8,
          "boxAfter": 8,
          "holderBefore": "S2",
          "holderAfter": "S2",
          "boxStatusBefore": "sealed",
          "boxStatusAfter": "open",
          "private": {
            "S1": 1,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 4,
          "op": "select",
          "seat": "S2",
          "handNo": null,
          "cardId": "T02",
          "ok": true,
          "code": null,
          "boxBefore": 8,
          "boxAfter": 7,
          "holderBefore": "S2",
          "holderAfter": "S2",
          "boxStatusBefore": "open",
          "boxStatusAfter": "open",
          "private": {
            "S1": 1,
            "S2": 0,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 1
        },
        {
          "seq": 5,
          "op": "pass",
          "seat": "S2",
          "handNo": 2,
          "cardId": "T02",
          "ok": true,
          "code": null,
          "boxBefore": 7,
          "boxAfter": 7,
          "holderBefore": "S2",
          "holderAfter": "S3",
          "boxStatusBefore": "open",
          "boxStatusAfter": "sealed",
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 6,
          "op": "openPack",
          "seat": "S3",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "boxBefore": 7,
          "boxAfter": 7,
          "holderBefore": "S3",
          "holderAfter": "S3",
          "boxStatusBefore": "sealed",
          "boxStatusAfter": "open",
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 7,
          "op": "select",
          "seat": "S3",
          "handNo": null,
          "cardId": "T03",
          "ok": true,
          "code": null,
          "boxBefore": 7,
          "boxAfter": 6,
          "holderBefore": "S3",
          "holderAfter": "S3",
          "boxStatusBefore": "open",
          "boxStatusAfter": "open",
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 0
          },
          "public": 0,
          "pendingCount": 1
        },
        {
          "seq": 8,
          "op": "pass",
          "seat": "S3",
          "handNo": 3,
          "cardId": "T03",
          "ok": true,
          "code": null,
          "boxBefore": 6,
          "boxAfter": 6,
          "holderBefore": "S3",
          "holderAfter": "S1",
          "boxStatusBefore": "open",
          "boxStatusAfter": "sealed",
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 1
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 9,
          "op": "openPack",
          "seat": "S1",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "boxBefore": 6,
          "boxAfter": 6,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusBefore": "sealed",
          "boxStatusAfter": "open",
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 1
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 10,
          "op": "select",
          "seat": "S1",
          "handNo": null,
          "cardId": "T04",
          "ok": true,
          "code": null,
          "boxBefore": 6,
          "boxAfter": 5,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusBefore": "open",
          "boxStatusAfter": "open",
          "private": {
            "S1": 1,
            "S2": 1,
            "S3": 1
          },
          "public": 0,
          "pendingCount": 1
        },
        {
          "seq": 11,
          "op": "pass",
          "seat": "S1",
          "handNo": 4,
          "cardId": "T04",
          "ok": true,
          "code": null,
          "boxBefore": 5,
          "boxAfter": 5,
          "holderBefore": "S1",
          "holderAfter": "S2",
          "boxStatusBefore": "open",
          "boxStatusAfter": "sealed",
          "private": {
            "S1": 2,
            "S2": 1,
            "S3": 1
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 12,
          "op": "openPack",
          "seat": "S2",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "boxBefore": 5,
          "boxAfter": 5,
          "holderBefore": "S2",
          "holderAfter": "S2",
          "boxStatusBefore": "sealed",
          "boxStatusAfter": "open",
          "private": {
            "S1": 2,
            "S2": 1,
            "S3": 1
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 13,
          "op": "select",
          "seat": "S2",
          "handNo": null,
          "cardId": "T05",
          "ok": true,
          "code": null,
          "boxBefore": 5,
          "boxAfter": 4,
          "holderBefore": "S2",
          "holderAfter": "S2",
          "boxStatusBefore": "open",
          "boxStatusAfter": "open",
          "private": {
            "S1": 2,
            "S2": 1,
            "S3": 1
          },
          "public": 0,
          "pendingCount": 1
        },
        {
          "seq": 14,
          "op": "pass",
          "seat": "S2",
          "handNo": 5,
          "cardId": "T05",
          "ok": true,
          "code": null,
          "boxBefore": 4,
          "boxAfter": 4,
          "holderBefore": "S2",
          "holderAfter": "S3",
          "boxStatusBefore": "open",
          "boxStatusAfter": "sealed",
          "private": {
            "S1": 2,
            "S2": 2,
            "S3": 1
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 15,
          "op": "openPack",
          "seat": "S3",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "boxBefore": 4,
          "boxAfter": 4,
          "holderBefore": "S3",
          "holderAfter": "S3",
          "boxStatusBefore": "sealed",
          "boxStatusAfter": "open",
          "private": {
            "S1": 2,
            "S2": 2,
            "S3": 1
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 16,
          "op": "select",
          "seat": "S3",
          "handNo": null,
          "cardId": "T06",
          "ok": true,
          "code": null,
          "boxBefore": 4,
          "boxAfter": 3,
          "holderBefore": "S3",
          "holderAfter": "S3",
          "boxStatusBefore": "open",
          "boxStatusAfter": "open",
          "private": {
            "S1": 2,
            "S2": 2,
            "S3": 1
          },
          "public": 0,
          "pendingCount": 1
        },
        {
          "seq": 17,
          "op": "pass",
          "seat": "S3",
          "handNo": 6,
          "cardId": "T06",
          "ok": true,
          "code": null,
          "boxBefore": 3,
          "boxAfter": 3,
          "holderBefore": "S3",
          "holderAfter": "S1",
          "boxStatusBefore": "open",
          "boxStatusAfter": "sealed",
          "private": {
            "S1": 2,
            "S2": 2,
            "S3": 2
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 18,
          "op": "openPack",
          "seat": "S1",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "boxBefore": 3,
          "boxAfter": 3,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusBefore": "sealed",
          "boxStatusAfter": "open",
          "private": {
            "S1": 2,
            "S2": 2,
            "S3": 2
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 19,
          "op": "select",
          "seat": "S1",
          "handNo": null,
          "cardId": "T07",
          "ok": true,
          "code": null,
          "boxBefore": 3,
          "boxAfter": 2,
          "holderBefore": "S1",
          "holderAfter": "S1",
          "boxStatusBefore": "open",
          "boxStatusAfter": "open",
          "private": {
            "S1": 2,
            "S2": 2,
            "S3": 2
          },
          "public": 0,
          "pendingCount": 1
        },
        {
          "seq": 20,
          "op": "pass",
          "seat": "S1",
          "handNo": 7,
          "cardId": "T07",
          "ok": true,
          "code": null,
          "boxBefore": 2,
          "boxAfter": 2,
          "holderBefore": "S1",
          "holderAfter": "S2",
          "boxStatusBefore": "open",
          "boxStatusAfter": "sealed",
          "private": {
            "S1": 3,
            "S2": 2,
            "S3": 2
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 21,
          "op": "openPack",
          "seat": "S2",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "boxBefore": 2,
          "boxAfter": 2,
          "holderBefore": "S2",
          "holderAfter": "S2",
          "boxStatusBefore": "sealed",
          "boxStatusAfter": "open",
          "private": {
            "S1": 3,
            "S2": 2,
            "S3": 2
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 22,
          "op": "select",
          "seat": "S2",
          "handNo": null,
          "cardId": "T08",
          "ok": true,
          "code": null,
          "boxBefore": 2,
          "boxAfter": 1,
          "holderBefore": "S2",
          "holderAfter": "S2",
          "boxStatusBefore": "open",
          "boxStatusAfter": "open",
          "private": {
            "S1": 3,
            "S2": 2,
            "S3": 2
          },
          "public": 0,
          "pendingCount": 1
        },
        {
          "seq": 23,
          "op": "pass",
          "seat": "S2",
          "handNo": 8,
          "cardId": "T08",
          "ok": true,
          "code": null,
          "boxBefore": 1,
          "boxAfter": 1,
          "holderBefore": "S2",
          "holderAfter": "S3",
          "boxStatusBefore": "open",
          "boxStatusAfter": "sealed",
          "private": {
            "S1": 3,
            "S2": 3,
            "S3": 2
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 24,
          "op": "openPack",
          "seat": "S3",
          "handNo": null,
          "cardId": null,
          "ok": true,
          "code": null,
          "boxBefore": 1,
          "boxAfter": 1,
          "holderBefore": "S3",
          "holderAfter": "S3",
          "boxStatusBefore": "sealed",
          "boxStatusAfter": "open",
          "private": {
            "S1": 3,
            "S2": 3,
            "S3": 2
          },
          "public": 0,
          "pendingCount": 0
        },
        {
          "seq": 25,
          "op": "select",
          "seat": "S3",
          "handNo": null,
          "cardId": "T09",
          "ok": true,
          "code": null,
          "boxBefore": 1,
          "boxAfter": 0,
          "holderBefore": "S3",
          "holderAfter": "S3",
          "boxStatusBefore": "open",
          "boxStatusAfter": "open",
          "private": {
            "S1": 3,
            "S2": 3,
            "S3": 2
          },
          "public": 0,
          "pendingCount": 1
        },
        {
          "seq": 26,
          "op": "pass",
          "seat": "S3",
          "handNo": 9,
          "cardId": "T09",
          "ok": true,
          "code": null,
          "boxBefore": 0,
          "boxAfter": 0,
          "holderBefore": "S3",
          "holderAfter": "S1",
          "boxStatusBefore": "open",
          "boxStatusAfter": "sealed",
          "private": {
            "S1": 3,
            "S2": 3,
            "S3": 3
          },
          "public": 0,
          "pendingCount": 0
        }
      ],
      "handTable": [
        {
          "handNo": 1,
          "passSeq": 2,
          "seat": "S1",
          "cardId": "T01",
          "boxRemaining": 8,
          "ownerAfter": "S2",
          "ownerLabel": "S2（下家持盒）",
          "sealedStatus": "sealed",
          "withdrawn": false,
          "publicAt": {
            "seq": 3,
            "op": "openPack",
            "seat": "S2",
            "label": "第 3 步 S2 开包"
          },
          "publicAtLabel": "第 3 步 S2 开包"
        },
        {
          "handNo": 2,
          "passSeq": 5,
          "seat": "S2",
          "cardId": "T02",
          "boxRemaining": 7,
          "ownerAfter": "S3",
          "ownerLabel": "S3（下家持盒）",
          "sealedStatus": "sealed",
          "withdrawn": false,
          "publicAt": {
            "seq": 6,
            "op": "openPack",
            "seat": "S3",
            "label": "第 6 步 S3 开包"
          },
          "publicAtLabel": "第 6 步 S3 开包"
        },
        {
          "handNo": 3,
          "passSeq": 8,
          "seat": "S3",
          "cardId": "T03",
          "boxRemaining": 6,
          "ownerAfter": "S1",
          "ownerLabel": "S1（下家持盒）",
          "sealedStatus": "sealed",
          "withdrawn": false,
          "publicAt": {
            "seq": 9,
            "op": "openPack",
            "seat": "S1",
            "label": "第 9 步 S1 开包"
          },
          "publicAtLabel": "第 9 步 S1 开包"
        },
        {
          "handNo": 4,
          "passSeq": 11,
          "seat": "S1",
          "cardId": "T04",
          "boxRemaining": 5,
          "ownerAfter": "S2",
          "ownerLabel": "S2（下家持盒）",
          "sealedStatus": "sealed",
          "withdrawn": false,
          "publicAt": {
            "seq": 12,
            "op": "openPack",
            "seat": "S2",
            "label": "第 12 步 S2 开包"
          },
          "publicAtLabel": "第 12 步 S2 开包"
        },
        {
          "handNo": 5,
          "passSeq": 14,
          "seat": "S2",
          "cardId": "T05",
          "boxRemaining": 4,
          "ownerAfter": "S3",
          "ownerLabel": "S3（下家持盒）",
          "sealedStatus": "sealed",
          "withdrawn": false,
          "publicAt": {
            "seq": 15,
            "op": "openPack",
            "seat": "S3",
            "label": "第 15 步 S3 开包"
          },
          "publicAtLabel": "第 15 步 S3 开包"
        },
        {
          "handNo": 6,
          "passSeq": 17,
          "seat": "S3",
          "cardId": "T06",
          "boxRemaining": 3,
          "ownerAfter": "S1",
          "ownerLabel": "S1（下家持盒）",
          "sealedStatus": "sealed",
          "withdrawn": false,
          "publicAt": {
            "seq": 18,
            "op": "openPack",
            "seat": "S1",
            "label": "第 18 步 S1 开包"
          },
          "publicAtLabel": "第 18 步 S1 开包"
        },
        {
          "handNo": 7,
          "passSeq": 20,
          "seat": "S1",
          "cardId": "T07",
          "boxRemaining": 2,
          "ownerAfter": "S2",
          "ownerLabel": "S2（下家持盒）",
          "sealedStatus": "sealed",
          "withdrawn": false,
          "publicAt": {
            "seq": 21,
            "op": "openPack",
            "seat": "S2",
            "label": "第 21 步 S2 开包"
          },
          "publicAtLabel": "第 21 步 S2 开包"
        },
        {
          "handNo": 8,
          "passSeq": 23,
          "seat": "S2",
          "cardId": "T08",
          "boxRemaining": 1,
          "ownerAfter": "S3",
          "ownerLabel": "S3（下家持盒）",
          "sealedStatus": "sealed",
          "withdrawn": false,
          "publicAt": {
            "seq": 24,
            "op": "openPack",
            "seat": "S3",
            "label": "第 24 步 S3 开包"
          },
          "publicAtLabel": "第 24 步 S3 开包"
        },
        {
          "handNo": 9,
          "passSeq": 26,
          "seat": "S3",
          "cardId": "T09",
          "boxRemaining": 0,
          "ownerAfter": "S1",
          "ownerLabel": "S1（下家持盒）",
          "sealedStatus": "sealed",
          "withdrawn": false,
          "publicAt": null,
          "publicAtLabel": "剧本结束时仍密封，尚未公开"
        }
      ],
      "final": {
        "box": 0,
        "holder": "S1",
        "status": "sealed",
        "round": 1,
        "private": {
          "S1": 3,
          "S2": 3,
          "S3": 3
        },
        "privateIds": {
          "S1": [
            "T01",
            "T04",
            "T07"
          ],
          "S2": [
            "T02",
            "T05",
            "T08"
          ],
          "S3": [
            "T03",
            "T06",
            "T09"
          ]
        }
      },
      "trace": {
        "cardId": "T09",
        "originSeat": "S1",
        "firstReturn": {
          "seq": 8,
          "afterHand": 3,
          "holder": "S1"
        },
        "path": [
          {
            "seq": 1,
            "op": "select",
            "zone": "box",
            "holder": "S1",
            "privateSeat": null,
            "atOrigin": true,
            "returnedToOrigin": false
          },
          {
            "seq": 2,
            "op": "pass",
            "zone": "box",
            "holder": "S2",
            "privateSeat": null,
            "atOrigin": false,
            "returnedToOrigin": false
          },
          {
            "seq": 3,
            "op": "openPack",
            "zone": "box",
            "holder": "S2",
            "privateSeat": null,
            "atOrigin": false,
            "returnedToOrigin": false
          },
          {
            "seq": 4,
            "op": "select",
            "zone": "box",
            "holder": "S2",
            "privateSeat": null,
            "atOrigin": false,
            "returnedToOrigin": false
          },
          {
            "seq": 5,
            "op": "pass",
            "zone": "box",
            "holder": "S3",
            "privateSeat": null,
            "atOrigin": false,
            "returnedToOrigin": false
          },
          {
            "seq": 6,
            "op": "openPack",
            "zone": "box",
            "holder": "S3",
            "privateSeat": null,
            "atOrigin": false,
            "returnedToOrigin": false
          },
          {
            "seq": 7,
            "op": "select",
            "zone": "box",
            "holder": "S3",
            "privateSeat": null,
            "atOrigin": false,
            "returnedToOrigin": false
          },
          {
            "seq": 8,
            "op": "pass",
            "zone": "box",
            "holder": "S1",
            "privateSeat": null,
            "atOrigin": true,
            "returnedToOrigin": true
          },
          {
            "seq": 9,
            "op": "openPack",
            "zone": "box",
            "holder": "S1",
            "privateSeat": null,
            "atOrigin": true,
            "returnedToOrigin": false
          },
          {
            "seq": 10,
            "op": "select",
            "zone": "box",
            "holder": "S1",
            "privateSeat": null,
            "atOrigin": true,
            "returnedToOrigin": false
          },
          {
            "seq": 11,
            "op": "pass",
            "zone": "box",
            "holder": "S2",
            "privateSeat": null,
            "atOrigin": false,
            "returnedToOrigin": false
          },
          {
            "seq": 12,
            "op": "openPack",
            "zone": "box",
            "holder": "S2",
            "privateSeat": null,
            "atOrigin": false,
            "returnedToOrigin": false
          },
          {
            "seq": 13,
            "op": "select",
            "zone": "box",
            "holder": "S2",
            "privateSeat": null,
            "atOrigin": false,
            "returnedToOrigin": false
          },
          {
            "seq": 14,
            "op": "pass",
            "zone": "box",
            "holder": "S3",
            "privateSeat": null,
            "atOrigin": false,
            "returnedToOrigin": false
          },
          {
            "seq": 15,
            "op": "openPack",
            "zone": "box",
            "holder": "S3",
            "privateSeat": null,
            "atOrigin": false,
            "returnedToOrigin": false
          },
          {
            "seq": 16,
            "op": "select",
            "zone": "box",
            "holder": "S3",
            "privateSeat": null,
            "atOrigin": false,
            "returnedToOrigin": false
          },
          {
            "seq": 17,
            "op": "pass",
            "zone": "box",
            "holder": "S1",
            "privateSeat": null,
            "atOrigin": true,
            "returnedToOrigin": true
          },
          {
            "seq": 18,
            "op": "openPack",
            "zone": "box",
            "holder": "S1",
            "privateSeat": null,
            "atOrigin": true,
            "returnedToOrigin": false
          },
          {
            "seq": 19,
            "op": "select",
            "zone": "box",
            "holder": "S1",
            "privateSeat": null,
            "atOrigin": true,
            "returnedToOrigin": false
          },
          {
            "seq": 20,
            "op": "pass",
            "zone": "box",
            "holder": "S2",
            "privateSeat": null,
            "atOrigin": false,
            "returnedToOrigin": false
          },
          {
            "seq": 21,
            "op": "openPack",
            "zone": "box",
            "holder": "S2",
            "privateSeat": null,
            "atOrigin": false,
            "returnedToOrigin": false
          },
          {
            "seq": 22,
            "op": "select",
            "zone": "box",
            "holder": "S2",
            "privateSeat": null,
            "atOrigin": false,
            "returnedToOrigin": false
          },
          {
            "seq": 23,
            "op": "pass",
            "zone": "box",
            "holder": "S3",
            "privateSeat": null,
            "atOrigin": false,
            "returnedToOrigin": false
          },
          {
            "seq": 24,
            "op": "openPack",
            "zone": "box",
            "holder": "S3",
            "privateSeat": null,
            "atOrigin": false,
            "returnedToOrigin": false
          },
          {
            "seq": 25,
            "op": "select",
            "zone": "private",
            "holder": null,
            "privateSeat": "S3",
            "atOrigin": false,
            "returnedToOrigin": false
          },
          {
            "seq": 26,
            "op": "pass",
            "zone": "private",
            "holder": null,
            "privateSeat": "S3",
            "atOrigin": false,
            "returnedToOrigin": false
          }
        ],
        "finalPrivateSeat": "S3"
      }
    },
    "withdrawAfterView": {
      "base": {
        "ledger": [
          {
            "seq": 1,
            "op": "select",
            "seat": "S1",
            "handNo": null,
            "cardId": "K05",
            "ok": true,
            "code": null,
            "boxBefore": 12,
            "boxAfter": 11,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "private": {
              "S1": 0,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 1
          },
          {
            "seq": 2,
            "op": "pass",
            "seat": "S1",
            "handNo": 1,
            "cardId": "K05",
            "ok": true,
            "code": null,
            "boxBefore": 11,
            "boxAfter": 11,
            "holderBefore": "S1",
            "holderAfter": "S2",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 0
          },
          {
            "seq": 3,
            "op": "viewPrivate",
            "seat": "S1",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "boxBefore": 11,
            "boxAfter": 11,
            "holderBefore": "S2",
            "holderAfter": "S2",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "sealed",
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 0
          },
          {
            "seq": 4,
            "op": "withdraw",
            "seat": "S1",
            "handNo": 1,
            "cardId": "K05",
            "ok": false,
            "code": "WITHDRAW_CONTENT_VIEWED",
            "boxBefore": 11,
            "boxAfter": 11,
            "holderBefore": "S2",
            "holderAfter": "S2",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "sealed",
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 0
            },
            "public": 0,
            "pendingCount": 0
          }
        ],
        "final": {
          "box": 11,
          "holder": "S2",
          "status": "sealed",
          "round": 1,
          "private": {
            "S1": 1,
            "S2": 0,
            "S3": 0
          },
          "privateIds": {
            "S1": [
              "K05"
            ],
            "S2": [],
            "S3": []
          }
        }
      },
      "branches": {
        "lock": {
          "ledger": [
            {
              "seq": 5,
              "op": "lockHand",
              "seat": null,
              "handNo": 1,
              "cardId": null,
              "ok": true,
              "code": null,
              "boxBefore": 11,
              "boxAfter": 11,
              "holderBefore": "S2",
              "holderAfter": "S2",
              "boxStatusBefore": "sealed",
              "boxStatusAfter": "sealed",
              "private": {
                "S1": 1,
                "S2": 0,
                "S3": 0
              },
              "public": 0,
              "pendingCount": 0
            },
            {
              "seq": 6,
              "op": "openPack",
              "seat": "S2",
              "handNo": null,
              "cardId": null,
              "ok": true,
              "code": null,
              "boxBefore": 11,
              "boxAfter": 11,
              "holderBefore": "S2",
              "holderAfter": "S2",
              "boxStatusBefore": "sealed",
              "boxStatusAfter": "open",
              "private": {
                "S1": 1,
                "S2": 0,
                "S3": 0
              },
              "public": 0,
              "pendingCount": 0
            },
            {
              "seq": 7,
              "op": "select",
              "seat": "S2",
              "handNo": null,
              "cardId": "K02",
              "ok": true,
              "code": null,
              "boxBefore": 11,
              "boxAfter": 10,
              "holderBefore": "S2",
              "holderAfter": "S2",
              "boxStatusBefore": "open",
              "boxStatusAfter": "open",
              "private": {
                "S1": 1,
                "S2": 0,
                "S3": 0
              },
              "public": 0,
              "pendingCount": 1
            },
            {
              "seq": 8,
              "op": "pass",
              "seat": "S2",
              "handNo": 2,
              "cardId": "K02",
              "ok": true,
              "code": null,
              "boxBefore": 10,
              "boxAfter": 10,
              "holderBefore": "S2",
              "holderAfter": "S3",
              "boxStatusBefore": "open",
              "boxStatusAfter": "sealed",
              "private": {
                "S1": 1,
                "S2": 1,
                "S3": 0
              },
              "public": 0,
              "pendingCount": 0
            }
          ],
          "final": {
            "box": 10,
            "holder": "S3",
            "status": "sealed",
            "round": 1,
            "private": {
              "S1": 1,
              "S2": 1,
              "S3": 0
            },
            "privateIds": {
              "S1": [
                "K05"
              ],
              "S2": [
                "K02"
              ],
              "S3": []
            }
          }
        },
        "redeal": {
          "ledger": [
            {
              "seq": 5,
              "op": "lockHand",
              "seat": null,
              "handNo": 1,
              "cardId": null,
              "ok": true,
              "code": null,
              "boxBefore": 11,
              "boxAfter": 11,
              "holderBefore": "S2",
              "holderAfter": "S2",
              "boxStatusBefore": "sealed",
              "boxStatusAfter": "sealed",
              "private": {
                "S1": 1,
                "S2": 0,
                "S3": 0
              },
              "public": 0,
              "pendingCount": 0
            },
            {
              "seq": 6,
              "op": "redeal",
              "seat": null,
              "handNo": null,
              "cardId": null,
              "ok": true,
              "code": null,
              "boxBefore": 11,
              "boxAfter": 11,
              "holderBefore": "S2",
              "holderAfter": "S2",
              "boxStatusBefore": "sealed",
              "boxStatusAfter": "sealed",
              "private": {
                "S1": 1,
                "S2": 0,
                "S3": 0
              },
              "public": 0,
              "pendingCount": 0
            }
          ],
          "final": {
            "box": 11,
            "holder": "S2",
            "status": "sealed",
            "round": 2,
            "private": {
              "S1": 1,
              "S2": 0,
              "S3": 0
            },
            "privateIds": {
              "S1": [
                "K05"
              ],
              "S2": [],
              "S3": []
            }
          }
        }
      }
    }
  },
  "concurrent": {
    "lab": {
      "locked-handoff": {
        "schedules": 2,
        "badSchedules": 0,
        "doubleTakeSchedules": 0,
        "winners": {
          "S2": 1,
          "S3": 1,
          "none": 0
        }
      },
      "revocable-safe": {
        "schedules": 6,
        "badSchedules": 0,
        "doubleTakeSchedules": 0,
        "winners": {
          "S2": 3,
          "S3": 3,
          "none": 0
        }
      },
      "revocable-naive": {
        "schedules": 6,
        "badSchedules": 6,
        "doubleTakeSchedules": 6,
        "winners": {
          "S2": 3,
          "S3": 3,
          "none": 0
        }
      },
      "revoke": {
        "schedules": 6,
        "badSchedules": 0,
        "doubleTakeSchedules": 0
      }
    }
  },
  "ringExtras": {
    "meta": {
      "generator": "tests/compute-expected.cjs computeRingExtras",
      "method": "第二实现：不加载 assets/engine.js，独立数组下标环数学 + 计数状态机推导换向 immediate/deferred、跳席重算、弃传公共堆、关闸与顺序交换。"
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
    "scenarios": {
      "ringReverse": {
        "ledger": [
          {
            "seq": 1,
            "op": "select",
            "seat": "S1",
            "handNo": null,
            "cardId": "R01",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 9,
            "boxAfter": 8,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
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
            "pendingCount": 1
          },
          {
            "seq": 2,
            "op": "pass",
            "seat": "S1",
            "handNo": 1,
            "cardId": "R01",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 8,
            "boxAfter": 8,
            "holderBefore": "S1",
            "holderAfter": "S2",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 3,
            "op": "openPack",
            "seat": "S2",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 8,
            "boxAfter": 8,
            "holderBefore": "S2",
            "holderAfter": "S2",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 4,
            "op": "select",
            "seat": "S2",
            "handNo": null,
            "cardId": "R02",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 8,
            "boxAfter": 7,
            "holderBefore": "S2",
            "holderAfter": "S2",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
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
            "pendingCount": 1
          },
          {
            "seq": 5,
            "op": "pass",
            "seat": "S2",
            "handNo": 2,
            "cardId": "R02",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 7,
            "boxAfter": 7,
            "holderBefore": "S2",
            "holderAfter": "S3",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 6,
            "op": "reverseDirection",
            "seat": null,
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": "immediate",
            "boxBefore": 7,
            "boxAfter": 7,
            "holderBefore": "S3",
            "holderAfter": "S1",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 7,
            "op": "openPack",
            "seat": "S1",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 7,
            "boxAfter": 7,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 8,
            "op": "select",
            "seat": "S1",
            "handNo": null,
            "cardId": "R03",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 7,
            "boxAfter": 6,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 1
          },
          {
            "seq": 9,
            "op": "pass",
            "seat": "S1",
            "handNo": 3,
            "cardId": "R03",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 1,
            "mode": null,
            "boxBefore": 6,
            "boxAfter": 6,
            "holderBefore": "S1",
            "holderAfter": "S2",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 10,
            "op": "openPack",
            "seat": "S2",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 6,
            "boxAfter": 6,
            "holderBefore": "S2",
            "holderAfter": "S2",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 11,
            "op": "select",
            "seat": "S2",
            "handNo": null,
            "cardId": "R04",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 6,
            "boxAfter": 5,
            "holderBefore": "S2",
            "holderAfter": "S2",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 1
          },
          {
            "seq": 12,
            "op": "discardPass",
            "seat": "S2",
            "handNo": 4,
            "cardId": "R04",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 5,
            "boxAfter": 5,
            "holderBefore": "S2",
            "holderAfter": "S1",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 13,
            "op": "beginRound",
            "seat": null,
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 5,
            "boxAfter": 5,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 14,
            "op": "openPack",
            "seat": "S1",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 5,
            "boxAfter": 5,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 15,
            "op": "select",
            "seat": "S1",
            "handNo": null,
            "cardId": "R05",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 5,
            "boxAfter": 4,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 1
          },
          {
            "seq": 16,
            "op": "pass",
            "seat": "S1",
            "handNo": 5,
            "cardId": "R05",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 4,
            "boxAfter": 4,
            "holderBefore": "S1",
            "holderAfter": "S3",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 17,
            "op": "openPack",
            "seat": "S3",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 4,
            "boxAfter": 4,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 18,
            "op": "select",
            "seat": "S3",
            "handNo": null,
            "cardId": "R06",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 4,
            "boxAfter": 3,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 1
          },
          {
            "seq": 19,
            "op": "pass",
            "seat": "S3",
            "handNo": 6,
            "cardId": "R06",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 3,
            "boxAfter": 3,
            "holderBefore": "S3",
            "holderAfter": "S2",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 20,
            "op": "openPack",
            "seat": "S2",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 3,
            "boxAfter": 3,
            "holderBefore": "S2",
            "holderAfter": "S2",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 21,
            "op": "select",
            "seat": "S2",
            "handNo": null,
            "cardId": "R07",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 3,
            "boxAfter": 2,
            "holderBefore": "S2",
            "holderAfter": "S2",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 1
          },
          {
            "seq": 22,
            "op": "pass",
            "seat": "S2",
            "handNo": 7,
            "cardId": "R07",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 2,
            "boxAfter": 2,
            "holderBefore": "S2",
            "holderAfter": "S1",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 23,
            "op": "openPack",
            "seat": "S1",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 2,
            "boxAfter": 2,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 24,
            "op": "select",
            "seat": "S1",
            "handNo": null,
            "cardId": "R08",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 2,
            "boxAfter": 1,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 1
          },
          {
            "seq": 25,
            "op": "pass",
            "seat": "S1",
            "handNo": 8,
            "cardId": "R08",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 1,
            "boxAfter": 1,
            "holderBefore": "S1",
            "holderAfter": "S3",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 26,
            "op": "openPack",
            "seat": "S3",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 1,
            "boxAfter": 1,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 27,
            "op": "select",
            "seat": "S3",
            "handNo": null,
            "cardId": "R09",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 1,
            "boxAfter": 0,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 1
          },
          {
            "seq": 28,
            "op": "pass",
            "seat": "S3",
            "handNo": 9,
            "cardId": "R09",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 0,
            "boxAfter": 0,
            "holderBefore": "S3",
            "holderAfter": "S2",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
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
            "originalSentTo": null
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
            "originalSentTo": "S3"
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
            "originalSentTo": null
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
            "originalSentTo": null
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
            "originalSentTo": null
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
            "originalSentTo": null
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
            "originalSentTo": null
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
            "originalSentTo": null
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
            "originalSentTo": null
          }
        ],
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
        ],
        "routeLog": [
          {
            "seq": 2,
            "kind": "pass",
            "handNo": 1,
            "fromSeat": "S1",
            "toSeat": "S2",
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "outcome": "kept",
            "round": 1
          },
          {
            "seq": 5,
            "kind": "pass",
            "handNo": 2,
            "fromSeat": "S2",
            "toSeat": "S3",
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "outcome": "kept",
            "round": 1
          },
          {
            "seq": 6,
            "kind": "reroute",
            "handNo": 2,
            "fromSeat": "S2",
            "oldToSeat": "S3",
            "toSeat": "S1",
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 1
          },
          {
            "seq": 9,
            "kind": "pass",
            "handNo": 3,
            "fromSeat": "S1",
            "toSeat": "S2",
            "skip": 1,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 1
          },
          {
            "seq": 12,
            "kind": "pass",
            "handNo": 4,
            "fromSeat": "S2",
            "toSeat": "S1",
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "discarded",
            "round": 1
          },
          {
            "seq": 16,
            "kind": "pass",
            "handNo": 5,
            "fromSeat": "S1",
            "toSeat": "S3",
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 2
          },
          {
            "seq": 19,
            "kind": "pass",
            "handNo": 6,
            "fromSeat": "S3",
            "toSeat": "S2",
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 2
          },
          {
            "seq": 22,
            "kind": "pass",
            "handNo": 7,
            "fromSeat": "S2",
            "toSeat": "S1",
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 2
          },
          {
            "seq": 25,
            "kind": "pass",
            "handNo": 8,
            "fromSeat": "S1",
            "toSeat": "S3",
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 2
          },
          {
            "seq": 28,
            "kind": "pass",
            "handNo": 9,
            "fromSeat": "S3",
            "toSeat": "S2",
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 2
          }
        ]
      },
      "ringReverseHold": {
        "ledger": [
          {
            "seq": 1,
            "op": "select",
            "seat": "S1",
            "handNo": null,
            "cardId": "R01",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 9,
            "boxAfter": 8,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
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
            "pendingCount": 1
          },
          {
            "seq": 2,
            "op": "pass",
            "seat": "S1",
            "handNo": 1,
            "cardId": "R01",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 8,
            "boxAfter": 8,
            "holderBefore": "S1",
            "holderAfter": "S2",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 3,
            "op": "openPack",
            "seat": "S2",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 8,
            "boxAfter": 8,
            "holderBefore": "S2",
            "holderAfter": "S2",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 4,
            "op": "select",
            "seat": "S2",
            "handNo": null,
            "cardId": "R02",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 8,
            "boxAfter": 7,
            "holderBefore": "S2",
            "holderAfter": "S2",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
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
            "pendingCount": 1
          },
          {
            "seq": 5,
            "op": "pass",
            "seat": "S2",
            "handNo": 2,
            "cardId": "R02",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 7,
            "boxAfter": 7,
            "holderBefore": "S2",
            "holderAfter": "S3",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 6,
            "op": "reverseDirection",
            "seat": null,
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": "deferred",
            "boxBefore": 7,
            "boxAfter": 7,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 7,
            "op": "openPack",
            "seat": "S3",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 7,
            "boxAfter": 7,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 8,
            "op": "select",
            "seat": "S3",
            "handNo": null,
            "cardId": "R03",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 7,
            "boxAfter": 6,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 1
          },
          {
            "seq": 9,
            "op": "pass",
            "seat": "S3",
            "handNo": 3,
            "cardId": "R03",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 1,
            "mode": null,
            "boxBefore": 6,
            "boxAfter": 6,
            "holderBefore": "S3",
            "holderAfter": "S1",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 10,
            "op": "openPack",
            "seat": "S1",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 6,
            "boxAfter": 6,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 11,
            "op": "select",
            "seat": "S1",
            "handNo": null,
            "cardId": "R04",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 6,
            "boxAfter": 5,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 1
          },
          {
            "seq": 12,
            "op": "discardPass",
            "seat": "S1",
            "handNo": 4,
            "cardId": "R04",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 5,
            "boxAfter": 5,
            "holderBefore": "S1",
            "holderAfter": "S3",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 13,
            "op": "beginRound",
            "seat": null,
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 5,
            "boxAfter": 5,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 14,
            "op": "openPack",
            "seat": "S3",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 5,
            "boxAfter": 5,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 15,
            "op": "select",
            "seat": "S3",
            "handNo": null,
            "cardId": "R05",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 5,
            "boxAfter": 4,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 1
          },
          {
            "seq": 16,
            "op": "pass",
            "seat": "S3",
            "handNo": 5,
            "cardId": "R05",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 4,
            "boxAfter": 4,
            "holderBefore": "S3",
            "holderAfter": "S2",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 17,
            "op": "openPack",
            "seat": "S2",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 4,
            "boxAfter": 4,
            "holderBefore": "S2",
            "holderAfter": "S2",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 18,
            "op": "select",
            "seat": "S2",
            "handNo": null,
            "cardId": "R06",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 4,
            "boxAfter": 3,
            "holderBefore": "S2",
            "holderAfter": "S2",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 1
          },
          {
            "seq": 19,
            "op": "pass",
            "seat": "S2",
            "handNo": 6,
            "cardId": "R06",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 3,
            "boxAfter": 3,
            "holderBefore": "S2",
            "holderAfter": "S1",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 20,
            "op": "openPack",
            "seat": "S1",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 3,
            "boxAfter": 3,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 21,
            "op": "select",
            "seat": "S1",
            "handNo": null,
            "cardId": "R07",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 3,
            "boxAfter": 2,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 1
          },
          {
            "seq": 22,
            "op": "pass",
            "seat": "S1",
            "handNo": 7,
            "cardId": "R07",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 2,
            "boxAfter": 2,
            "holderBefore": "S1",
            "holderAfter": "S3",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 23,
            "op": "openPack",
            "seat": "S3",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 2,
            "boxAfter": 2,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 24,
            "op": "select",
            "seat": "S3",
            "handNo": null,
            "cardId": "R08",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 2,
            "boxAfter": 1,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 1
          },
          {
            "seq": 25,
            "op": "pass",
            "seat": "S3",
            "handNo": 8,
            "cardId": "R08",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 1,
            "boxAfter": 1,
            "holderBefore": "S3",
            "holderAfter": "S2",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 26,
            "op": "openPack",
            "seat": "S2",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 1,
            "boxAfter": 1,
            "holderBefore": "S2",
            "holderAfter": "S2",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 27,
            "op": "select",
            "seat": "S2",
            "handNo": null,
            "cardId": "R09",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 1,
            "boxAfter": 0,
            "holderBefore": "S2",
            "holderAfter": "S2",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 1
          },
          {
            "seq": 28,
            "op": "pass",
            "seat": "S2",
            "handNo": 9,
            "cardId": "R09",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 0,
            "boxAfter": 0,
            "holderBefore": "S2",
            "holderAfter": "S1",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S3",
              "S2"
            ],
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
            "pendingCount": 0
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
            "originalSentTo": null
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
            "originalSentTo": null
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
            "originalSentTo": null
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
            "originalSentTo": null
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
            "originalSentTo": null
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
            "originalSentTo": null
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
            "originalSentTo": null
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
            "originalSentTo": null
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
            "originalSentTo": null
          }
        ],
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
        ],
        "routeLog": [
          {
            "seq": 2,
            "kind": "pass",
            "handNo": 1,
            "fromSeat": "S1",
            "toSeat": "S2",
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "outcome": "kept",
            "round": 1
          },
          {
            "seq": 5,
            "kind": "pass",
            "handNo": 2,
            "fromSeat": "S2",
            "toSeat": "S3",
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "outcome": "kept",
            "round": 1
          },
          {
            "seq": 9,
            "kind": "pass",
            "handNo": 3,
            "fromSeat": "S3",
            "toSeat": "S1",
            "skip": 1,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 1
          },
          {
            "seq": 12,
            "kind": "pass",
            "handNo": 4,
            "fromSeat": "S1",
            "toSeat": "S3",
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "discarded",
            "round": 1
          },
          {
            "seq": 16,
            "kind": "pass",
            "handNo": 5,
            "fromSeat": "S3",
            "toSeat": "S2",
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 2
          },
          {
            "seq": 19,
            "kind": "pass",
            "handNo": 6,
            "fromSeat": "S2",
            "toSeat": "S1",
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 2
          },
          {
            "seq": 22,
            "kind": "pass",
            "handNo": 7,
            "fromSeat": "S1",
            "toSeat": "S3",
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 2
          },
          {
            "seq": 25,
            "kind": "pass",
            "handNo": 8,
            "fromSeat": "S3",
            "toSeat": "S2",
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 2
          },
          {
            "seq": 28,
            "kind": "pass",
            "handNo": 9,
            "fromSeat": "S2",
            "toSeat": "S1",
            "skip": 0,
            "direction": [
              "S1",
              "S3",
              "S2"
            ],
            "outcome": "kept",
            "round": 2
          }
        ]
      }
    },
    "ab": {
      "off": {
        "ledger": [
          {
            "seq": 1,
            "op": "select",
            "seat": "S1",
            "handNo": null,
            "cardId": "R01",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 9,
            "boxAfter": 8,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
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
            "pendingCount": 1
          },
          {
            "seq": 2,
            "op": "pass",
            "seat": "S1",
            "handNo": 1,
            "cardId": "R01",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 8,
            "boxAfter": 8,
            "holderBefore": "S1",
            "holderAfter": "S2",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 3,
            "op": "openPack",
            "seat": "S2",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 8,
            "boxAfter": 8,
            "holderBefore": "S2",
            "holderAfter": "S2",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 4,
            "op": "select",
            "seat": "S2",
            "handNo": null,
            "cardId": "R02",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 8,
            "boxAfter": 7,
            "holderBefore": "S2",
            "holderAfter": "S2",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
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
            "pendingCount": 1
          },
          {
            "seq": 5,
            "op": "pass",
            "seat": "S2",
            "handNo": 2,
            "cardId": "R02",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 7,
            "boxAfter": 7,
            "holderBefore": "S2",
            "holderAfter": "S3",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 6,
            "op": "openPack",
            "seat": "S3",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 7,
            "boxAfter": 7,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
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
            "pendingCount": 0
          },
          {
            "seq": 7,
            "op": "select",
            "seat": "S3",
            "handNo": null,
            "cardId": "R03",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 7,
            "boxAfter": 6,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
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
            "pendingCount": 1
          },
          {
            "seq": 8,
            "op": "pass",
            "seat": "S3",
            "handNo": 3,
            "cardId": "R03",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 6,
            "boxAfter": 6,
            "holderBefore": "S3",
            "holderAfter": "S1",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 1,
              "S2": 1,
              "S3": 1
            },
            "public": 0,
            "pendingCount": 0
          },
          {
            "seq": 9,
            "op": "openPack",
            "seat": "S1",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 6,
            "boxAfter": 6,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 1,
              "S2": 1,
              "S3": 1
            },
            "public": 0,
            "pendingCount": 0
          },
          {
            "seq": 10,
            "op": "select",
            "seat": "S1",
            "handNo": null,
            "cardId": "R04",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 6,
            "boxAfter": 5,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 1,
              "S2": 1,
              "S3": 1
            },
            "public": 0,
            "pendingCount": 1
          },
          {
            "seq": 11,
            "op": "pass",
            "seat": "S1",
            "handNo": 4,
            "cardId": "R04",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 5,
            "boxAfter": 5,
            "holderBefore": "S1",
            "holderAfter": "S2",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 2,
              "S2": 1,
              "S3": 1
            },
            "public": 0,
            "pendingCount": 0
          },
          {
            "seq": 12,
            "op": "openPack",
            "seat": "S2",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 5,
            "boxAfter": 5,
            "holderBefore": "S2",
            "holderAfter": "S2",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 2,
              "S2": 1,
              "S3": 1
            },
            "public": 0,
            "pendingCount": 0
          },
          {
            "seq": 13,
            "op": "select",
            "seat": "S2",
            "handNo": null,
            "cardId": "R05",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 5,
            "boxAfter": 4,
            "holderBefore": "S2",
            "holderAfter": "S2",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 2,
              "S2": 1,
              "S3": 1
            },
            "public": 0,
            "pendingCount": 1
          },
          {
            "seq": 14,
            "op": "pass",
            "seat": "S2",
            "handNo": 5,
            "cardId": "R05",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 4,
            "boxAfter": 4,
            "holderBefore": "S2",
            "holderAfter": "S3",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 2,
              "S2": 2,
              "S3": 1
            },
            "public": 0,
            "pendingCount": 0
          },
          {
            "seq": 15,
            "op": "openPack",
            "seat": "S3",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 4,
            "boxAfter": 4,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 2,
              "S2": 2,
              "S3": 1
            },
            "public": 0,
            "pendingCount": 0
          },
          {
            "seq": 16,
            "op": "select",
            "seat": "S3",
            "handNo": null,
            "cardId": "R06",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 4,
            "boxAfter": 3,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 2,
              "S2": 2,
              "S3": 1
            },
            "public": 0,
            "pendingCount": 1
          },
          {
            "seq": 17,
            "op": "pass",
            "seat": "S3",
            "handNo": 6,
            "cardId": "R06",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 3,
            "boxAfter": 3,
            "holderBefore": "S3",
            "holderAfter": "S1",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 2,
              "S2": 2,
              "S3": 2
            },
            "public": 0,
            "pendingCount": 0
          },
          {
            "seq": 18,
            "op": "openPack",
            "seat": "S1",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 3,
            "boxAfter": 3,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 2,
              "S2": 2,
              "S3": 2
            },
            "public": 0,
            "pendingCount": 0
          },
          {
            "seq": 19,
            "op": "select",
            "seat": "S1",
            "handNo": null,
            "cardId": "R07",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 3,
            "boxAfter": 2,
            "holderBefore": "S1",
            "holderAfter": "S1",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 2,
              "S2": 2,
              "S3": 2
            },
            "public": 0,
            "pendingCount": 1
          },
          {
            "seq": 20,
            "op": "pass",
            "seat": "S1",
            "handNo": 7,
            "cardId": "R07",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 2,
            "boxAfter": 2,
            "holderBefore": "S1",
            "holderAfter": "S2",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 3,
              "S2": 2,
              "S3": 2
            },
            "public": 0,
            "pendingCount": 0
          },
          {
            "seq": 21,
            "op": "openPack",
            "seat": "S2",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 2,
            "boxAfter": 2,
            "holderBefore": "S2",
            "holderAfter": "S2",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 3,
              "S2": 2,
              "S3": 2
            },
            "public": 0,
            "pendingCount": 0
          },
          {
            "seq": 22,
            "op": "select",
            "seat": "S2",
            "handNo": null,
            "cardId": "R08",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 2,
            "boxAfter": 1,
            "holderBefore": "S2",
            "holderAfter": "S2",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 3,
              "S2": 2,
              "S3": 2
            },
            "public": 0,
            "pendingCount": 1
          },
          {
            "seq": 23,
            "op": "pass",
            "seat": "S2",
            "handNo": 8,
            "cardId": "R08",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 1,
            "boxAfter": 1,
            "holderBefore": "S2",
            "holderAfter": "S3",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 3,
              "S2": 3,
              "S3": 2
            },
            "public": 0,
            "pendingCount": 0
          },
          {
            "seq": 24,
            "op": "openPack",
            "seat": "S3",
            "handNo": null,
            "cardId": null,
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 1,
            "boxAfter": 1,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusBefore": "sealed",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 3,
              "S2": 3,
              "S3": 2
            },
            "public": 0,
            "pendingCount": 0
          },
          {
            "seq": 25,
            "op": "select",
            "seat": "S3",
            "handNo": null,
            "cardId": "R09",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 1,
            "boxAfter": 0,
            "holderBefore": "S3",
            "holderAfter": "S3",
            "boxStatusBefore": "open",
            "boxStatusAfter": "open",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 3,
              "S2": 3,
              "S3": 2
            },
            "public": 0,
            "pendingCount": 1
          },
          {
            "seq": 26,
            "op": "pass",
            "seat": "S3",
            "handNo": 9,
            "cardId": "R09",
            "ok": true,
            "code": null,
            "note": "",
            "skip": 0,
            "mode": null,
            "boxBefore": 0,
            "boxAfter": 0,
            "holderBefore": "S3",
            "holderAfter": "S1",
            "boxStatusBefore": "open",
            "boxStatusAfter": "sealed",
            "directionBefore": [
              "S1",
              "S2",
              "S3"
            ],
            "directionAfter": [
              "S1",
              "S2",
              "S3"
            ],
            "private": {
              "S1": 3,
              "S2": 3,
              "S3": 3
            },
            "public": 0,
            "pendingCount": 0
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
            "originalSentTo": null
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
            "originalSentTo": null
          },
          {
            "handNo": 3,
            "passSeq": 8,
            "seat": "S3",
            "cardId": "R03",
            "outcome": "kept",
            "round": 1,
            "boxRemaining": 6,
            "from": "S3",
            "to": "S1",
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "rerouted": false,
            "originalSentTo": null
          },
          {
            "handNo": 4,
            "passSeq": 11,
            "seat": "S1",
            "cardId": "R04",
            "outcome": "kept",
            "round": 1,
            "boxRemaining": 5,
            "from": "S1",
            "to": "S2",
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "rerouted": false,
            "originalSentTo": null
          },
          {
            "handNo": 5,
            "passSeq": 14,
            "seat": "S2",
            "cardId": "R05",
            "outcome": "kept",
            "round": 1,
            "boxRemaining": 4,
            "from": "S2",
            "to": "S3",
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "rerouted": false,
            "originalSentTo": null
          },
          {
            "handNo": 6,
            "passSeq": 17,
            "seat": "S3",
            "cardId": "R06",
            "outcome": "kept",
            "round": 1,
            "boxRemaining": 3,
            "from": "S3",
            "to": "S1",
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "rerouted": false,
            "originalSentTo": null
          },
          {
            "handNo": 7,
            "passSeq": 20,
            "seat": "S1",
            "cardId": "R07",
            "outcome": "kept",
            "round": 1,
            "boxRemaining": 2,
            "from": "S1",
            "to": "S2",
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "rerouted": false,
            "originalSentTo": null
          },
          {
            "handNo": 8,
            "passSeq": 23,
            "seat": "S2",
            "cardId": "R08",
            "outcome": "kept",
            "round": 1,
            "boxRemaining": 1,
            "from": "S2",
            "to": "S3",
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "rerouted": false,
            "originalSentTo": null
          },
          {
            "handNo": 9,
            "passSeq": 26,
            "seat": "S3",
            "cardId": "R09",
            "outcome": "kept",
            "round": 1,
            "boxRemaining": 0,
            "from": "S3",
            "to": "S1",
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "rerouted": false,
            "originalSentTo": null
          }
        ],
        "final": {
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
        "ringLog": [],
        "routeLog": [
          {
            "seq": 2,
            "kind": "pass",
            "handNo": 1,
            "fromSeat": "S1",
            "toSeat": "S2",
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "outcome": "kept",
            "round": 1
          },
          {
            "seq": 5,
            "kind": "pass",
            "handNo": 2,
            "fromSeat": "S2",
            "toSeat": "S3",
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "outcome": "kept",
            "round": 1
          },
          {
            "seq": 8,
            "kind": "pass",
            "handNo": 3,
            "fromSeat": "S3",
            "toSeat": "S1",
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "outcome": "kept",
            "round": 1
          },
          {
            "seq": 11,
            "kind": "pass",
            "handNo": 4,
            "fromSeat": "S1",
            "toSeat": "S2",
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "outcome": "kept",
            "round": 1
          },
          {
            "seq": 14,
            "kind": "pass",
            "handNo": 5,
            "fromSeat": "S2",
            "toSeat": "S3",
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "outcome": "kept",
            "round": 1
          },
          {
            "seq": 17,
            "kind": "pass",
            "handNo": 6,
            "fromSeat": "S3",
            "toSeat": "S1",
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "outcome": "kept",
            "round": 1
          },
          {
            "seq": 20,
            "kind": "pass",
            "handNo": 7,
            "fromSeat": "S1",
            "toSeat": "S2",
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "outcome": "kept",
            "round": 1
          },
          {
            "seq": 23,
            "kind": "pass",
            "handNo": 8,
            "fromSeat": "S2",
            "toSeat": "S3",
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "outcome": "kept",
            "round": 1
          },
          {
            "seq": 26,
            "kind": "pass",
            "handNo": 9,
            "fromSeat": "S3",
            "toSeat": "S1",
            "skip": 0,
            "direction": [
              "S1",
              "S2",
              "S3"
            ],
            "outcome": "kept",
            "round": 1
          }
        ]
      },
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
      ]
    },
    "orderSwap": [
      {
        "name": "换向↔选牌先后（暂存边界）",
        "a": {
          "ledger": [
            {
              "seq": 1,
              "op": "reverseDirection",
              "seat": null,
              "handNo": null,
              "cardId": null,
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": "immediate",
              "boxBefore": 9,
              "boxAfter": 9,
              "holderBefore": "S1",
              "holderAfter": "S1",
              "boxStatusBefore": "open",
              "boxStatusAfter": "open",
              "directionBefore": [
                "S1",
                "S2",
                "S3"
              ],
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
              "pendingCount": 0
            },
            {
              "seq": 2,
              "op": "select",
              "seat": "S1",
              "handNo": null,
              "cardId": "R01",
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": null,
              "boxBefore": 9,
              "boxAfter": 8,
              "holderBefore": "S1",
              "holderAfter": "S1",
              "boxStatusBefore": "open",
              "boxStatusAfter": "open",
              "directionBefore": [
                "S1",
                "S3",
                "S2"
              ],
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
              "pendingCount": 1
            },
            {
              "seq": 3,
              "op": "pass",
              "seat": "S1",
              "handNo": 1,
              "cardId": "R01",
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": null,
              "boxBefore": 8,
              "boxAfter": 8,
              "holderBefore": "S1",
              "holderAfter": "S3",
              "boxStatusBefore": "open",
              "boxStatusAfter": "sealed",
              "directionBefore": [
                "S1",
                "S3",
                "S2"
              ],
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
              "pendingCount": 0
            },
            {
              "seq": 4,
              "op": "openPack",
              "seat": "S3",
              "handNo": null,
              "cardId": null,
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": null,
              "boxBefore": 8,
              "boxAfter": 8,
              "holderBefore": "S3",
              "holderAfter": "S3",
              "boxStatusBefore": "sealed",
              "boxStatusAfter": "open",
              "directionBefore": [
                "S1",
                "S3",
                "S2"
              ],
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
              "pendingCount": 0
            },
            {
              "seq": 5,
              "op": "select",
              "seat": "S3",
              "handNo": null,
              "cardId": "R02",
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": null,
              "boxBefore": 8,
              "boxAfter": 7,
              "holderBefore": "S3",
              "holderAfter": "S3",
              "boxStatusBefore": "open",
              "boxStatusAfter": "open",
              "directionBefore": [
                "S1",
                "S3",
                "S2"
              ],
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
              "pendingCount": 1
            },
            {
              "seq": 6,
              "op": "pass",
              "seat": "S3",
              "handNo": 2,
              "cardId": "R02",
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": null,
              "boxBefore": 7,
              "boxAfter": 7,
              "holderBefore": "S3",
              "holderAfter": "S2",
              "boxStatusBefore": "open",
              "boxStatusAfter": "sealed",
              "directionBefore": [
                "S1",
                "S3",
                "S2"
              ],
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
              "pendingCount": 0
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
              "originalSentTo": null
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
              "originalSentTo": null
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
          "ringLog": [
            {
              "seq": 1,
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
              "holderBefore": "S1",
              "rerouted": [],
              "committedAt": 1
            }
          ],
          "routeLog": [
            {
              "seq": 3,
              "kind": "pass",
              "handNo": 1,
              "fromSeat": "S1",
              "toSeat": "S3",
              "skip": 0,
              "direction": [
                "S1",
                "S3",
                "S2"
              ],
              "outcome": "kept",
              "round": 1
            },
            {
              "seq": 6,
              "kind": "pass",
              "handNo": 2,
              "fromSeat": "S3",
              "toSeat": "S2",
              "skip": 0,
              "direction": [
                "S1",
                "S3",
                "S2"
              ],
              "outcome": "kept",
              "round": 1
            }
          ]
        },
        "b": {
          "ledger": [
            {
              "seq": 1,
              "op": "select",
              "seat": "S1",
              "handNo": null,
              "cardId": "R01",
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": null,
              "boxBefore": 9,
              "boxAfter": 8,
              "holderBefore": "S1",
              "holderAfter": "S1",
              "boxStatusBefore": "open",
              "boxStatusAfter": "open",
              "directionBefore": [
                "S1",
                "S2",
                "S3"
              ],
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
              "pendingCount": 1
            },
            {
              "seq": 2,
              "op": "reverseDirection",
              "seat": null,
              "handNo": null,
              "cardId": null,
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": "immediate",
              "boxBefore": 8,
              "boxAfter": 8,
              "holderBefore": "S1",
              "holderAfter": "S1",
              "boxStatusBefore": "open",
              "boxStatusAfter": "open",
              "directionBefore": [
                "S1",
                "S2",
                "S3"
              ],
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
              "pendingCount": 1
            },
            {
              "seq": 3,
              "op": "pass",
              "seat": "S1",
              "handNo": 1,
              "cardId": "R01",
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": null,
              "boxBefore": 8,
              "boxAfter": 8,
              "holderBefore": "S1",
              "holderAfter": "S3",
              "boxStatusBefore": "open",
              "boxStatusAfter": "sealed",
              "directionBefore": [
                "S1",
                "S3",
                "S2"
              ],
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
              "pendingCount": 0
            },
            {
              "seq": 4,
              "op": "openPack",
              "seat": "S3",
              "handNo": null,
              "cardId": null,
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": null,
              "boxBefore": 8,
              "boxAfter": 8,
              "holderBefore": "S3",
              "holderAfter": "S3",
              "boxStatusBefore": "sealed",
              "boxStatusAfter": "open",
              "directionBefore": [
                "S1",
                "S3",
                "S2"
              ],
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
              "pendingCount": 0
            },
            {
              "seq": 5,
              "op": "select",
              "seat": "S3",
              "handNo": null,
              "cardId": "R02",
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": null,
              "boxBefore": 8,
              "boxAfter": 7,
              "holderBefore": "S3",
              "holderAfter": "S3",
              "boxStatusBefore": "open",
              "boxStatusAfter": "open",
              "directionBefore": [
                "S1",
                "S3",
                "S2"
              ],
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
              "pendingCount": 1
            },
            {
              "seq": 6,
              "op": "pass",
              "seat": "S3",
              "handNo": 2,
              "cardId": "R02",
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": null,
              "boxBefore": 7,
              "boxAfter": 7,
              "holderBefore": "S3",
              "holderAfter": "S2",
              "boxStatusBefore": "open",
              "boxStatusAfter": "sealed",
              "directionBefore": [
                "S1",
                "S3",
                "S2"
              ],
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
              "pendingCount": 0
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
              "originalSentTo": null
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
              "originalSentTo": null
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
          "ringLog": [
            {
              "seq": 2,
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
              "holderBefore": "S1",
              "rerouted": [],
              "committedAt": 2
            }
          ],
          "routeLog": [
            {
              "seq": 3,
              "kind": "pass",
              "handNo": 1,
              "fromSeat": "S1",
              "toSeat": "S3",
              "skip": 0,
              "direction": [
                "S1",
                "S3",
                "S2"
              ],
              "outcome": "kept",
              "round": 1
            },
            {
              "seq": 6,
              "kind": "pass",
              "handNo": 2,
              "fromSeat": "S3",
              "toSeat": "S2",
              "skip": 0,
              "direction": [
                "S1",
                "S3",
                "S2"
              ],
              "outcome": "kept",
              "round": 1
            }
          ]
        }
      },
      {
        "name": "换向↔传递先后（密封在途边界）",
        "a": {
          "ledger": [
            {
              "seq": 1,
              "op": "reverseDirection",
              "seat": null,
              "handNo": null,
              "cardId": null,
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": "immediate",
              "boxBefore": 9,
              "boxAfter": 9,
              "holderBefore": "S1",
              "holderAfter": "S1",
              "boxStatusBefore": "open",
              "boxStatusAfter": "open",
              "directionBefore": [
                "S1",
                "S2",
                "S3"
              ],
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
              "pendingCount": 0
            },
            {
              "seq": 2,
              "op": "select",
              "seat": "S1",
              "handNo": null,
              "cardId": "R01",
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": null,
              "boxBefore": 9,
              "boxAfter": 8,
              "holderBefore": "S1",
              "holderAfter": "S1",
              "boxStatusBefore": "open",
              "boxStatusAfter": "open",
              "directionBefore": [
                "S1",
                "S3",
                "S2"
              ],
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
              "pendingCount": 1
            },
            {
              "seq": 3,
              "op": "pass",
              "seat": "S1",
              "handNo": 1,
              "cardId": "R01",
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": null,
              "boxBefore": 8,
              "boxAfter": 8,
              "holderBefore": "S1",
              "holderAfter": "S3",
              "boxStatusBefore": "open",
              "boxStatusAfter": "sealed",
              "directionBefore": [
                "S1",
                "S3",
                "S2"
              ],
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
              "pendingCount": 0
            },
            {
              "seq": 4,
              "op": "openPack",
              "seat": "S3",
              "handNo": null,
              "cardId": null,
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": null,
              "boxBefore": 8,
              "boxAfter": 8,
              "holderBefore": "S3",
              "holderAfter": "S3",
              "boxStatusBefore": "sealed",
              "boxStatusAfter": "open",
              "directionBefore": [
                "S1",
                "S3",
                "S2"
              ],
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
              "pendingCount": 0
            },
            {
              "seq": 5,
              "op": "select",
              "seat": "S3",
              "handNo": null,
              "cardId": "R02",
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": null,
              "boxBefore": 8,
              "boxAfter": 7,
              "holderBefore": "S3",
              "holderAfter": "S3",
              "boxStatusBefore": "open",
              "boxStatusAfter": "open",
              "directionBefore": [
                "S1",
                "S3",
                "S2"
              ],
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
              "pendingCount": 1
            },
            {
              "seq": 6,
              "op": "pass",
              "seat": "S3",
              "handNo": 2,
              "cardId": "R02",
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": null,
              "boxBefore": 7,
              "boxAfter": 7,
              "holderBefore": "S3",
              "holderAfter": "S2",
              "boxStatusBefore": "open",
              "boxStatusAfter": "sealed",
              "directionBefore": [
                "S1",
                "S3",
                "S2"
              ],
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
              "pendingCount": 0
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
              "originalSentTo": null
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
              "originalSentTo": null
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
          "ringLog": [
            {
              "seq": 1,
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
              "holderBefore": "S1",
              "rerouted": [],
              "committedAt": 1
            }
          ],
          "routeLog": [
            {
              "seq": 3,
              "kind": "pass",
              "handNo": 1,
              "fromSeat": "S1",
              "toSeat": "S3",
              "skip": 0,
              "direction": [
                "S1",
                "S3",
                "S2"
              ],
              "outcome": "kept",
              "round": 1
            },
            {
              "seq": 6,
              "kind": "pass",
              "handNo": 2,
              "fromSeat": "S3",
              "toSeat": "S2",
              "skip": 0,
              "direction": [
                "S1",
                "S3",
                "S2"
              ],
              "outcome": "kept",
              "round": 1
            }
          ]
        },
        "b": {
          "ledger": [
            {
              "seq": 1,
              "op": "select",
              "seat": "S1",
              "handNo": null,
              "cardId": "R01",
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": null,
              "boxBefore": 9,
              "boxAfter": 8,
              "holderBefore": "S1",
              "holderAfter": "S1",
              "boxStatusBefore": "open",
              "boxStatusAfter": "open",
              "directionBefore": [
                "S1",
                "S2",
                "S3"
              ],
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
              "pendingCount": 1
            },
            {
              "seq": 2,
              "op": "pass",
              "seat": "S1",
              "handNo": 1,
              "cardId": "R01",
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": null,
              "boxBefore": 8,
              "boxAfter": 8,
              "holderBefore": "S1",
              "holderAfter": "S2",
              "boxStatusBefore": "open",
              "boxStatusAfter": "sealed",
              "directionBefore": [
                "S1",
                "S2",
                "S3"
              ],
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
              "pendingCount": 0
            },
            {
              "seq": 3,
              "op": "reverseDirection",
              "seat": null,
              "handNo": null,
              "cardId": null,
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": "immediate",
              "boxBefore": 8,
              "boxAfter": 8,
              "holderBefore": "S2",
              "holderAfter": "S3",
              "boxStatusBefore": "sealed",
              "boxStatusAfter": "sealed",
              "directionBefore": [
                "S1",
                "S2",
                "S3"
              ],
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
              "pendingCount": 0
            },
            {
              "seq": 4,
              "op": "openPack",
              "seat": "S3",
              "handNo": null,
              "cardId": null,
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": null,
              "boxBefore": 8,
              "boxAfter": 8,
              "holderBefore": "S3",
              "holderAfter": "S3",
              "boxStatusBefore": "sealed",
              "boxStatusAfter": "open",
              "directionBefore": [
                "S1",
                "S3",
                "S2"
              ],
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
              "pendingCount": 0
            },
            {
              "seq": 5,
              "op": "select",
              "seat": "S3",
              "handNo": null,
              "cardId": "R02",
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": null,
              "boxBefore": 8,
              "boxAfter": 7,
              "holderBefore": "S3",
              "holderAfter": "S3",
              "boxStatusBefore": "open",
              "boxStatusAfter": "open",
              "directionBefore": [
                "S1",
                "S3",
                "S2"
              ],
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
              "pendingCount": 1
            },
            {
              "seq": 6,
              "op": "pass",
              "seat": "S3",
              "handNo": 2,
              "cardId": "R02",
              "ok": true,
              "code": null,
              "note": "",
              "skip": 0,
              "mode": null,
              "boxBefore": 7,
              "boxAfter": 7,
              "holderBefore": "S3",
              "holderAfter": "S2",
              "boxStatusBefore": "open",
              "boxStatusAfter": "sealed",
              "directionBefore": [
                "S1",
                "S3",
                "S2"
              ],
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
              "pendingCount": 0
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
              "originalSentTo": "S2"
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
              "originalSentTo": null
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
          "ringLog": [
            {
              "seq": 3,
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
              "holderBefore": "S2",
              "rerouted": [
                {
                  "handNo": 1,
                  "seat": "S1",
                  "cardId": "R01",
                  "from": "S1",
                  "oldTo": "S2",
                  "newTo": "S3",
                  "skip": 0
                }
              ],
              "committedAt": 3
            }
          ],
          "routeLog": [
            {
              "seq": 2,
              "kind": "pass",
              "handNo": 1,
              "fromSeat": "S1",
              "toSeat": "S2",
              "skip": 0,
              "direction": [
                "S1",
                "S2",
                "S3"
              ],
              "outcome": "kept",
              "round": 1
            },
            {
              "seq": 3,
              "kind": "reroute",
              "handNo": 1,
              "fromSeat": "S1",
              "oldToSeat": "S2",
              "toSeat": "S3",
              "skip": 0,
              "direction": [
                "S1",
                "S3",
                "S2"
              ],
              "outcome": "kept",
              "round": 1
            },
            {
              "seq": 6,
              "kind": "pass",
              "handNo": 2,
              "fromSeat": "S3",
              "toSeat": "S2",
              "skip": 0,
              "direction": [
                "S1",
                "S3",
                "S2"
              ],
              "outcome": "kept",
              "round": 1
            }
          ]
        }
      }
    ]
  }
};
})(typeof globalThis !== "undefined" ? globalThis : this);
