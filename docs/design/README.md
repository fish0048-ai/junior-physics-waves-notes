# 介面品質管理（四層）

| 層 | 內容 | 位置 |
|---|---|---|
| L1 核心規則 | 自動觸發 UI 流程、優先序、教材專屬檢查 | `.cursor/rules/jpwn-ui.mdc` |
| L2 設計系統 | 品牌、token、版面、狀態、保護清單 | `DESIGN.md`、`PRODUCT.md` |
| L3 Skills | 新介面／精修（按任務擇一） | `.cursor/skills/frontend-design`、`.cursor/skills/impeccable` |
| L4 驗證 | Playwright／a11y／人工清單 | GitHub Actions＋`checklist-ui-review.md` |

來源與授權見 [sources.md](./sources.md)。  
驗收檢查表見 [checklist-ui-review.md](./checklist-ui-review.md)。

**本機不跑 npm。** 自動化測試只在 GitHub Actions。
