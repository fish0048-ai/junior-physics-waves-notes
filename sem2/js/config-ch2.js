/** 下學期第 2 章設定：內容完成後把 ready 改成 true，並把該節加進 js/book-manifest.js */
window.APP_CONFIG = {
  githubRepo: "https://github.com/fish0048-ai/junior-physics-waves-notes",
  githubPages: "https://fish0048-ai.github.io/junior-physics-waves-notes/sem2/",
  siteUrl: "https://junior-physics-waves-notes.vercel.app/sem2/",
  chapter: {
    id: "2",
    mark: "氧",
    title: "氧化與還原",
    grade: "國中八年級下理化"
  },
  home: "ch2.html",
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
    id: "ch-2",
    file: "review-ch2.html",
    nav: "章末評量",
    title: "第 2 章複習評量",
    summary: "題庫建置中"
  },
  sections: [
    {
      id: "2-1",
      title: "氧化反應",
      file: "sections/2-1.html",
      exam: "exams/2-1.html",
      ready: true,
      ask: "木炭燃燒和鐵生鏽有什麼共同點？為什麼有些金屬特別容易和氧反應？",
      summary: "氧化反應、氧化物的酸鹼性、實驗 2-1、金屬對氧的活性"
    },
    {
      id: "2-2",
      title: "氧化與還原反應",
      file: "sections/2-2.html",
      exam: "exams/2-2.html",
      ready: true,
      ask: "礦石裡的金屬和氧緊緊結合，人們怎麼把氧拿走、得到金屬？",
      summary: "氧化與還原、冶煉與生活應用、高爐煉鐵"
    }
  ]
};
