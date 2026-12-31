/** 下學期第 1 章設定：內容完成後把 ready 改成 true，並把該節加進 js/book-manifest.js */
window.APP_CONFIG = {
  githubRepo: "https://github.com/fish0048-ai/junior-physics-waves-notes",
  githubPages: "https://fish0048-ai.github.io/junior-physics-waves-notes/sem2/",
  siteUrl: "https://junior-physics-waves-notes.vercel.app/sem2/",
  chapter: {
    id: "1",
    mark: "反",
    title: "化學反應",
    grade: "國中八年級下理化"
  },
  home: "ch1.html",
  cover: { file: "cover.html", nav: "封面" },
  chapters: [
    { id: "1", title: "化學反應", file: "ch1.html" },
    { id: "2", title: "氧化與還原", file: "ch2.html" },
    { id: "3", title: "電解質及酸鹼反應", file: "ch3.html" },
    { id: "4", title: "反應速率與平衡", file: "ch4.html" },
    { id: "5", title: "有機化合物", file: "ch5.html" },
    { id: "6", title: "力與壓力", file: "ch6.html" },
    { id: "lab", title: "實驗專區", file: "lab.html", nav: "實驗專區" }
  ],
  review: {
    id: "ch-1",
    file: "review-ch1.html",
    nav: "章末評量",
    title: "第 1 章複習評量",
    summary: "題庫建置中"
  },
  sections: [
    {
      id: "1-1",
      title: "質量守恆",
      file: "sections/1-1.html",
      exam: "exams/1-1.html",
      ready: true,
      ask: "蠟燭燒完變輕、鐵生鏽變重，物質的總質量到底變了沒？",
      summary: "質量守恆定律、實驗 1-1、密閉與開放系統的實例"
    },
    {
      id: "1-2",
      title: "化學反應的微觀世界",
      file: "sections/1-2.html",
      exam: "exams/1-2.html",
      ready: true,
      ask: "看不見的原子和分子，怎麼用天平數出來、算出反應要用多少？",
      summary: "原子量與分子量、莫耳、化學反應式、化學計量"
    }
  ]
};
