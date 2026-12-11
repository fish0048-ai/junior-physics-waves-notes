# Impeccable 本專案排除清單

上游 commit：`bc91dceb9443dfa14e8c2f4b1e50cfeb30a8d382`（2026-12-11）  
Skill 目錄 tree（拷貝當時）：`.cursor/skills/impeccable` @ `1b913febe2882aa1425be3137fba33edb1ef90cd`  
上游 skill 宣告 version：`4.13.8`；scripts VERSION：`0.1.42`（**未拷貝 scripts**）

## 未引入（安全／政策）

| 項目 | 原因 |
|---|---|
| `scripts/` 整棵（含 `impeccable`、`impeccable.cmd`、`live-browser.js`、engine checksums、font-index） | 會下載／執行本機引擎；學校機禁 Node／未審腳本 |
| `.cursor/hooks.json` 與 design hook | 未核准；可能在 Write 後自動跑 hook |
| Live／generate／motion-capture／detect CLI | 需本機瀏覽器自動化與額外權限 |
| Telemetry／impeccable.style catalog fetch | 網路遙測；專案禁用 |
| Chrome 擴充 | 未核准 |
| `reference/live.md`、`live-setup.md`、`generate.md`、`hooks.md`、`doctor.md` | 導向上述能力 |
| `reference/overdrive.md`、`new-work*.md`、`init.md` | 易推動大改品牌；本專案已有 DESIGN／PRODUCT |
| `reference/degraded/*`、native iOS／Android 專檔 | 非本站堆疊 |

## 已引入（唯讀 Markdown）

`SKILL.md`（專案覆寫）、`LICENSE`、`EXCLUSIONS.md`，以及 `reference/` 內精修／審查用 playbook（polish、critique、audit、quieter、distill、layout、adapt、harden、clarify、typeset、colorize、animate、craft-floor、routing、operate、onboard、optimize、component-review、bolder、delight、extract、shape、document、mode-*）。

Playbook 內若出現 `.cursor/skills/impeccable/scripts/...` 指令：**一律改為略過**，改用瀏覽器／Actions 驗證。
