---
name: impeccable
description: >-
  Use when polishing, simplifying, critiquing, auditing, hardening, clarifying,
  or otherwise improving an EXISTING frontend interface in this junior-physics
  lecture site (HTML/CSS/JS, toolbar, exams, animations, responsive layout).
  Prefer quieter/distill/layout/adapt/harden/clarify/polish/critique/audit over
  bold redesign. Not for backend-only tasks, not for rewriting textbook science
  content, and not for greenfield brand invention when DESIGN.md already exists.
version: 4.13.8-jpwn
license: Apache 2.0 (upstream pbakaus/impeccable); project overlay notes below
---

# Impeccable（本專案安全裁切版）

上游：https://github.com/pbakaus/impeccable（Apache-2.0）。  
本目錄為**手動拷貝的 Markdown playbook**，供 Agent 閱讀後精修既有介面。

## 本專案強制覆寫（優先於下方上游慣例）

1. **規則優先序**：安全性／隱私／Ruleset → 教材科學與既有功能 → `AGENTS.md` 與 `jpwn-*` → `DESIGN.md`／`PRODUCT.md`／`jpwn-ui.mdc` → 無障礙與可讀性 → 本 skill → 個人美感。
2. **先讀** 專案根目錄 `DESIGN.md`、`PRODUCT.md`，再讀本 skill 的 `reference/`。
3. **禁止執行**本 skill 任何 `scripts/`、`impeccable`／`impeccable.cmd`、`npx impeccable`、`font-fetch`、`detect`、`shot`、`live-server`、`motion-capture`、`critique-storage`、`audit-storage`、`component-review` CLI。這些檔案**未安裝**；若 playbook 寫到它們，改為：瀏覽器截圖、既有 GitHub Actions（Chromium／a11y）、或標示「未驗證」。
4. **禁止**：Hooks、Live、Telemetry、Chrome 擴充、下載引擎 binary、連線 `impeccable.style` catalog／telemetry。
5. **禁止**為了「更 bold／overdrive／新 world」而改寫教材正文、挖空、公式、題目答案、科學數值、探究順序、列印頁碼行為。
6. **保留**現有綠紙講義品牌（Noto Sans TC、綠／橘 token、紙色背景）。不得改成通用 SaaS Dashboard。
7. 上游若說「重設 DESIGN.md／換成新世界」：**不要做**；本專案 DESIGN.md 已人工維護。
8. 本站預設模式偏 **Operate + Read**（上課操作／閱讀理解），不是 Persuade landing page。

## 建議子命令（僅載入對應 reference Markdown）

| 需求 | 讀取 |
|---|---|
| 出貨前精修 | `reference/craft-floor.md` → `reference/polish.md` |
| 太吵／太多 chrome | `reference/quieter.md`、`reference/distill.md` |
| 間距層級 | `reference/layout.md` |
| 響應式 | `reference/adapt.md` |
| 無障礙／邊緣 | `reference/audit.md`、`reference/harden.md` |
| 文案標籤 | `reference/clarify.md`（不可改教材科學句） |
| UX 評分審查 | `reference/critique.md`＋`reference/critique-rubric.md`（唯讀或小修） |
| 動效 | `reference/animate.md`（須遵守 reduced-motion；勿無意義動畫） |

其餘 `reference/*.md` 可按需讀取；**不要**執行其中的 shell／CLI 指示。

## Setup（本專案）

1. 讀 `PRODUCT.md`、`DESIGN.md`。
2. 檢視目前 HTML／CSS／實際畫面（瀏覽器或正式站）。
3. UI 編輯前讀 `reference/craft-floor.md`（略過其中的 `scripts/impeccable shot`／`font-fetch` 指示）。
4. 依任務讀一個 playbook，做**最小**變更。
5. 用 390／768／1280 檢查；能跑的驗證走 GitHub Actions。回報已測／未測／無法測。

## 排除清單

見同目錄 `EXCLUSIONS.md` 與 `docs/design/sources.md`。
