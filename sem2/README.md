# 下學期講義（sem2）

與上學期共用站根的 `css/`、`js/`，本資料夾只放本冊頁面與設定。每個頁面的 `<body>` 都要有 `data-book="sem2" data-book-label="下學期"`，筆記與作答紀錄才會和上學期分開。

## 填入一節內容

1. 以 `sections/1-1.html` 為範本，取代該節的佔位頁。
2. `js/config-chN.js`：把該節改成 `ready: true`，補上 `ask`、`summary`；同步更新 `chN.html` 與 `cover.html` 的說明。
3. `js/book-manifest.js`：把該節加進對應章的 `files`。
4. 新增教師備課 `docs/teacher/sem2/N-x.md`。

## 匯入題庫

- 各節：`js/exam-chN-sections.js`、`js/exam-chN-keys.js`，附圖放 `exams/img/N-x/`。
- 章末：`js/exam-chN.js`，可用 `EXAM_TOPICS` 設定抽題分組。
- 更新 `exams/N-x.html`、`review-chN.html` 與 config 的說明文字。

## 實驗專區

在 `js/config-lab.js` 與 `js/book-manifest.js` 的 `labs` 加入項目，新增 `sections/lab-N-x.html`，並在 `book.html` 補回實驗下載按鈕。
