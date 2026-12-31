/** 下學期整本講義檔案清單。某節內容完成後，把該節加進對應 pack 的 files；實驗專區加進 labs。 */
window.JPWN_BOOK_MANIFEST = {
  cover: { id: "cover", title: "封面", file: "cover.html" },
  packs: [
    {
      title: "第 1 章　化學反應",
      files: [
        { id: "1-1", title: "質量守恆", file: "sections/1-1.html" },
        { id: "1-2", title: "化學反應的微觀世界", file: "sections/1-2.html" }
      ]
    },
    {
      title: "第 2 章　氧化與還原",
      files: [
        { id: "2-1", title: "氧化反應", file: "sections/2-1.html" },
        { id: "2-2", title: "氧化與還原反應", file: "sections/2-2.html" }
      ]
    },
    {
      title: "第 3 章　電解質及酸鹼反應",
      files: []
    },
    {
      title: "第 4 章　反應速率與平衡",
      files: []
    },
    {
      title: "第 5 章　有機化合物",
      files: []
    },
    {
      title: "第 6 章　力與壓力",
      files: []
    }
  ],
  labs: {
    title: "實驗專區",
    files: []
  }
};
/** 依各章小節 → 實驗專區 連續編頁碼（封面不編頁；與整本講義內文順序一致） */
window.JPWNPages = (function () {
  function normalizeFile(file) {
    return String(file || "")
      .replace(/\\/g, "/")
      .replace(/^\.\//, "")
      .replace(/^\/+/, "");
  }

  function build(manifest) {
    const m = manifest || window.JPWN_BOOK_MANIFEST || {};
    const list = [];
    let n = 1;
    // 封面不編頁碼
    (m.packs || []).forEach((pack) => {
      (pack.files || []).forEach((f) => {
        list.push({
          page: n++,
          id: f.id,
          title: f.title || "",
          file: normalizeFile(f.file),
          pack: pack.title || "",
          kind: "section"
        });
      });
    });
    if (m.labs && m.labs.files) {
      m.labs.files.forEach((f) => {
        list.push({
          page: n++,
          id: f.id,
          title: f.title || "",
          file: normalizeFile(f.file),
          pack: m.labs.title || "實驗專區",
          kind: "lab"
        });
      });
    }
    return list;
  }

  function index(manifest) {
    const list = build(manifest);
    const byFile = Object.create(null);
    const byId = Object.create(null);
    list.forEach((item) => {
      byFile[item.file] = item;
      byFile[item.file.replace(/^sections\//, "")] = item;
      if (item.id) byId[item.id] = item;
    });
    return { list, byFile, byId, total: list.length };
  }

  function lookup(fileOrId, manifest) {
    const idx = index(manifest);
    const key = normalizeFile(fileOrId);
    return idx.byFile[key] || idx.byId[fileOrId] || null;
  }

  function rangeForPack(packTitle, manifest) {
    const items = build(manifest).filter((x) => x.pack === packTitle);
    if (!items.length) return null;
    return { from: items[0].page, to: items[items.length - 1].page, items };
  }

  return { build, index, lookup, rangeForPack, normalizeFile };
})();
