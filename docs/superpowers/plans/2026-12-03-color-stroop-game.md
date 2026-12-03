# 4-5 色光 Stroop 小遊戲 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在 4-5 加入投影口頭搶答的兩關色光小遊戲（Stroop → 光源×色紙），不取代現有 light-colors 觀察動畫。

**Architecture:** 新建獨立 `animations/color-stroop-game.html`（embed.css／embed-resize.js）；於 `sections/4-5.html` `#p2` 色光三原色圖後嵌入 iframe（`no-print`）；教師檔補用法一句。

**Tech Stack:** 靜態 HTML／CSS／vanilla JS；無 Node；理想 RGB 通道 AND（與 `light-colors.html` 相同）。

## Global Constraints

- 繁體中文；投影口頭，無學生點選計分。
- 關 1 僅紅綠藍；關 2 基本題紅綠藍＋黑，進階預設關。
- 題面必有文字標籤（色弱）；`aria-live` 揭曉。
- 不改 `light-colors.html`；`sw-main` 可不加 precache（現況未含 light-colors）。
- 本機禁止 Node；驗證以瀏覽器／PR Chromium＋a11y 為準。
- 完成後依 `jpwn-github.mdc` 功能分支 PR 合併。

---

### Task 1: 遊戲頁（核心邏輯＋投影 UI）

**Files:**
- Create: `animations/color-stroop-game.html`
- Reference: `animations/light-colors.html`（embed／RGB 命名）、`animations/embed.css`、`animations/embed-resize.js`

**Interfaces:**
- Produces: 可另開／iframe 的完整遊戲；`channelAnd(sourceBits, paperBits) → seenBits`；關 1／2 題庫產生器

- [ ] **Step 1:** 建立 HTML 骨架：標題、關卡切換、倒數開關、進階開關、刺激區、控制鈕（下一題／顯示答案／重來）、`aria-live` 答案區、收斂句、embed 腳本。
- [ ] **Step 2:** 實作 RGB 位元模型與命名表（111 白…000 黑），關 2 `seen = source AND paper`。
- [ ] **Step 3:** 關 1 抽題（約 80% 字義≠字色）、關 2 基本／進階抽題；預設 10 題一輪。
- [ ] **Step 4:** 倒數 3 秒（可關）、空白鍵下一題、`A` 顯示答案；揭曉含理由句。
- [ ] **Step 5:** 瀏覽器開檔目視：大字可讀、兩關走完一輪。

### Task 2: 嵌入 4-5 與教師備課

**Files:**
- Modify: `sections/4-5.html`（RGB 圖／caption 後）
- Modify: `docs/teacher/4-5.md`

- [ ] **Step 1:** 在色光三原色 figure／caption 後插入 `physics-animation-embed no-print` iframe（對齊 light-colors 區塊寫法）。
- [ ] **Step 2:** 教師檔補「何時玩小遊戲」與本班差異一句；可加口頭追問方向（不上學生頁）。
- [ ] **Step 3:** 確認列印 class、另開連結正確。

### Task 3: 功能分支 PR 上線

**Files:** 上述全部＋規格／計畫（可一併提交）

- [ ] **Step 1:** 從 `origin/main` 開 `feat/color-stroop-game`，commit（繁中 `<type>: <主旨>`）。
- [ ] **Step 2:** push → `gh pr create` → 等 Chromium＋a11y-phase1 → squash merge。
- [ ] **Step 3:** 本機 `main` ff-only 同步；回報 PR／正式站。
