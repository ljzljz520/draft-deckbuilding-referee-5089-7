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
  }
};
})(typeof globalThis !== "undefined" ? globalThis : this);
