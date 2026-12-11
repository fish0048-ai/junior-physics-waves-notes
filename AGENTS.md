# 代理人須知

本倉庫是國中八年級理化講義網站（第 1 章基本測量、第 2 章物質的世界、第 3 章波動、第 4 章光、第 5 章溫度與熱、第 6 章探索物質組成、實驗專區）。

上傳新章時：不刪內容、用探究教學統整、對齊第 4 章，產出章首、各節、段考、章末評量。活動紀錄本／實驗專區以**步驟**為主軸（一格一步），**不要**練習、段考前練習、章末評量。目前章節含第 1～6 章與實驗專區。緒論併入第 1 章，編號 1-0。

## 必讀

1. `.cursor/skills/junior-physics-notes/SKILL.md` — 流程與禁則
2. `.cursor/skills/junior-physics-notes/workflow.md` — **人工 vs AI 工作流總表**（開做前對表）
3. `.cursor/skills/junior-physics-notes/pedagogy.md` — **教學核心**（學生主體、合作、情境、討論、歸納；關鍵提問）
4. `.cursor/skills/junior-physics-notes/inquiry.md` — 探究怎麼寫
5. `.cursor/skills/junior-physics-notes/thinking-habits.md` — 思考習慣 ↔ 篇寫槽位（4-1／4-2 不改）
6. `.cursor/skills/junior-physics-notes/html-templates.md` — HTML 樣板
7. `.cursor/skills/junior-physics-notes/math.md` — 公式與座標圖
8. `.cursor/skills/junior-physics-notes/extras.md` — 國中程度＋國中資優兩層補充
9. `.cursor/skills/junior-physics-notes/exams.md` — 題庫
10. `.cursor/skills/junior-physics-notes/reference.md` — 檔名與 config
11. `.cursor/skills/junior-physics-notes/labs.md` — 實驗專區（步驟為主）
12. `.cursor/skills/junior-physics-notes/pages.md` — PDF 頁碼（固定頁底）
13. `docs/teacher/N-x.md` — 該節教師備課與**關鍵提問**（不上學生講義）

## 介面／前端改動（自動）

凡改 HTML、CSS、JS 介面、動畫、按鈕、表單、圖表、互動或響應式：

1. 先讀 `DESIGN.md`、`PRODUCT.md`
2. 遵循 `.cursor/rules/jpwn-ui.mdc`（編輯符合 globs 的檔案時應自動附上）
3. **擇一**設計 skill：新介面 → `.cursor/skills/frontend-design`；既有精修 → `.cursor/skills/impeccable`（已裁切，禁止跑其 scripts／hooks／live／telemetry）
4. 教材組裝仍用 `junior-physics-notes`；科學審查用 `junior-science-review`
5. 驗收用 `.cursor/skills/website-qa-review-jpwn`＋`docs/design/checklist-ui-review.md`（**不要**依賴不存在的 `web-design-guidelines`）
6. 驗證走 GitHub Actions；本機禁止 npm。回報已測／未測／無法測

細節與來源：`docs/design/README.md`、`docs/design/sources.md`。

規則優先序：安全與分支保護 → 教材與既有功能 → 本檔與 `jpwn-*` → DESIGN／PRODUCT／jpwn-ui → 無障礙 → 第三方設計 skill → 個人美感。

規則（Cursor 會依檔案自動套用）：`.cursor/rules/jpwn-*.mdc`  
- **教學核心**：`jpwn-pedagogy.mdc`（alwaysApply）  
- **分工**：`jpwn-workflow.mdc`（人工交原料／AI 組站上線）  
- **介面品質**：`jpwn-ui.mdc`（html／css／js／animations 等 globs）  
**GitHub**：每次改完依 `jpwn-github.mdc` 在功能分支 commit、開 PR，必要檢查通過後合併（繁中 `<type>: <主旨>`）。`main` 受 Ruleset 保護，不可直推。
