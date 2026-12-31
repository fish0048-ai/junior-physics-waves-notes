/** 下學期第 5 章設定：內容完成後把 ready 改成 true，並把該節加進 js/book-manifest.js */
window.APP_CONFIG = {
  githubRepo: "https://github.com/fish0048-ai/junior-physics-waves-notes",
  githubPages: "https://fish0048-ai.github.io/junior-physics-waves-notes/sem2/",
  siteUrl: "https://junior-physics-waves-notes.vercel.app/sem2/",
  chapter: {
    id: "5",
    mark: "碳",
    title: "有機化合物",
    grade: "國中八年級下理化"
  },
  home: "ch5.html",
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
    id: "ch-5",
    file: "review-ch5.html",
    nav: "章末評量",
    title: "第 5 章複習評量",
    summary: "題庫建置中"
  },
  sections: [
    {
      id: "5-1",
      title: "認識有機化合物",
      file: "sections/5-1.html",
      exam: "exams/5-1.html",
      ready: false,
      summary: "內容準備中"
    },
    {
      id: "5-2",
      title: "常見的有機化合物",
      file: "sections/5-2.html",
      exam: "exams/5-2.html",
      ready: false,
      summary: "內容準備中"
    },
    {
      id: "5-3",
      title: "肥皂與清潔劑",
      file: "sections/5-3.html",
      exam: "exams/5-3.html",
      ready: false,
      summary: "內容準備中"
    },
    {
      id: "5-4",
      title: "生活中的有機聚合物",
      file: "sections/5-4.html",
      exam: "exams/5-4.html",
      ready: false,
      summary: "內容準備中"
    },
    {
      id: "5-5",
      title: "跨科主題：低碳減塑護地球",
      file: "sections/5-5.html",
      ready: false,
      summary: "內容準備中"
    }
  ]
};
