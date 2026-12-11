---
name: website-qa-review-jpwn
description: >-
  國中理化講義站介面／功能驗收。使用者要求驗收、回歸、Preview、或宣稱 UI 完成前使用。
  介面準則讀 DESIGN.md 與 docs/design/checklist-ui-review.md（取代已不存在的
  web-design-guidelines）。功能與 CI 證據仍依 website-qa-review 精神；科學對錯交給
  junior-science-review。
---

# 理化站 Website QA（專案版）

## 與全域 skill 的關係

若環境另有 `website-qa-review`，其中「介面準則交給 web-design-guidelines」**對本專案無效**（該 skill 未安裝）。  
本專案改讀：

1. `DESIGN.md`
2. `docs/design/checklist-ui-review.md`
3. `.cursor/rules/jpwn-ui.mdc`

其餘流程對齊原 website-qa-review：讀專案規則、本機不跑 npm、看 Actions、分欄回報已測／未測／無法測。

## 開始前

1. 確認此為理化講義倉庫（有 `jpwn-` 規則），不要套用座位表規則。  
2. 列出已有 Playwright／a11y 覆蓋，不重複發明測試。  
3. 本機禁止 Node／npm／Playwright；測試看 GitHub Actions。  

## 驗收要看

- 功能：按鈕、流程、錯誤提示是否符合現有行為  
- 版面：390／768／1280；溢出、遮擋、對比、鍵盤  
- JS：明顯未處理錯誤（能量到才寫）  
- Actions：`Chromium`、`a11y-phase1`；講義路徑另看 `lecture-quality`  
- Vercel：有 Preview 才查  

## 輸出

分成三欄：已測試／未測試／無法測試。  
最後一句：通過的測試沒有涵蓋哪些功能。
