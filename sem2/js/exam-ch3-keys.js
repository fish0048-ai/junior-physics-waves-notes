/** 下學期第 3 章各節段考答案（待匯入）。字串長度須等於該節題數。 */
(function () {
  const letter = { A: 0, B: 1, C: 2, D: 3 };
  const keys = {
    "3-1": "",
    "3-2": "",
    "3-3": "",
    "3-4": ""
  };
  const bank = window.EXAM_BANK_SECTIONS || {};
  Object.keys(keys).forEach((sec) => {
    const list = bank[sec];
    const seq = keys[sec];
    if (!list || list.length !== seq.length) return;
    list.forEach((item, i) => {
      const a = letter[seq.charAt(i)];
      if (a >= 0) item.ans = a;
    });
  });
})();
