# 設計相關開源來源紀錄

記錄日：2026-12-11（Asia/Taipei）

## Anthropic Frontend Design

| 欄位 | 值 |
|---|---|
| 官方倉庫 | https://github.com/anthropics/skills |
| 路徑 | `skills/frontend-design/` |
| Commit SHA | `41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f` |
| 授權 | Apache-2.0（`LICENSE.txt` 已拷貝） |
| 本庫位置 | `.cursor/skills/frontend-design/` |
| 採用 | 完整 `SKILL.md`＋授權；開頭加專案優先序覆寫 |
| 排除 | 無執行檔；無遙測 |
| 本機 runtime | 不需要 |
| 安全審查 | 純 Markdown 設計指引；未發現下載／shell／覆寫安全規則指令 |

## Impeccable（裁切）

| 欄位 | 值 |
|---|---|
| 官方倉庫 | https://github.com/pbakaus/impeccable |
| 上游 HEAD（紀錄時） | `bc91dceb9443dfa14e8c2f4b1e50cfeb30a8d382` |
| Skill tree SHA | `1b913febe2882aa1425be3137fba33edb1ef90cd` |
| 宣告 version | skill `4.13.8`；scripts `0.1.42`（scripts **未拷貝**） |
| 授權 | Apache-2.0（`LICENSE` 已拷貝） |
| 本庫位置 | `.cursor/skills/impeccable/` |
| 採用 | 專案覆寫 `SKILL.md`＋精選 `reference/*.md` playbook |
| 排除 | `scripts/`、hooks、live、telemetry、detect CLI、overdrive／new-work 全套等（見 `EXCLUSIONS.md`） |
| 本機 runtime | **核心精修不需要** Node；playbook 內 CLI 指示一律停用 |
| 安全審查 | 上游 SKILL 預設會跑 `scripts/impeccable`（可能下載引擎）；本庫以覆寫禁止執行。hooks.json 未安裝。 |

## 評估但未安裝

| 專案 | 決定 |
|---|---|
| nextlevelbuilder/ui-ux-pro-max-skill | 不安裝 CLI；知識可日後人工摘錄進 checklist |
| Tresh/ai-designer（GPL） | 不整包引入；精神已寫入 `jpwn-ui` |
| Moddingflow/better-design | 未安裝；DESIGN.md 工作流已自建 |
| 獨立 web-design-guidelines skill | 倉庫中不存在；職責改由 DESIGN＋checklist＋jpwn-ui 承擔 |

## Cursor 觸發機制（設定面）

| 機制 | 作用 |
|---|---|
| `jpwn-ui.mdc` globs | 編輯 html／css／js／animations／DESIGN 等時附上 UI 流程 |
| Skill `description` | Agent 依任務描述選擇 frontend-design 或 impeccable |
| `AGENTS.md` | 介面改動入口與必讀清單 |
| alwaysApply | **未**對設計 skill 開 always；避免非介面任務全載 |
