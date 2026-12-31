(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* 互動動畫 iframe 自動高度（同源 postMessage + 父頁量測） */
  function physicsAnimationFrames() {
    return $$("iframe[data-physics-animation], #wave-particle-frame");
  }

  function markPhysicsAnimationSized(frame) {
    frame.dataset.animSized = "1";
    frame.classList.remove("is-anim-fallback");
  }

  function applyPhysicsAnimationHeight(frame, height) {
    if (!frame || !Number.isFinite(height) || height < 280 || height > 5000) return;
    const h = Math.ceil(height + 6);
    frame.style.height = h + "px";
    frame.style.minHeight = h + "px";
    markPhysicsAnimationSized(frame);
  }

  function armPhysicsAnimationFallback(frame) {
    window.setTimeout(() => {
      if (!frame || frame.dataset.animSized === "1") return;
      frame.classList.add("is-anim-fallback");
      frame.style.height = "";
      frame.style.minHeight = "";
    }, 1400);
  }

  function measurePhysicsAnimationFrame(frame) {
    if (!frame) return;
    try {
      const doc = frame.contentDocument;
      const root = doc && doc.querySelector("main");
      if (!root) return;
      const height = Math.ceil(
        Math.max(
          root.scrollHeight || 0,
          root.getBoundingClientRect().height || 0,
          doc.body ? doc.body.scrollHeight : 0
        )
      );
      applyPhysicsAnimationHeight(frame, height);
    } catch (err) {
      /* 跨域 iframe 略過 */
    }
  }

  function resizePhysicsAnimation(event) {
    if (event.origin !== location.origin) return;
    const frames = physicsAnimationFrames();
    const frame = frames.find((f) => f.contentWindow === event.source);
    const data = event.data;
    if (!frame || !data) return;
    if (!["physics-animation:resize", "wave-particle:resize"].includes(data.type)) return;
    applyPhysicsAnimationHeight(frame, data.height);
  }
  window.addEventListener("message", resizePhysicsAnimation);

  function initPhysicsAnimationFrames() {
    const frames = physicsAnimationFrames();
    frames.forEach((frame) => {
      armPhysicsAnimationFallback(frame);
      frame.addEventListener("load", () => {
        measurePhysicsAnimationFrame(frame);
        window.setTimeout(() => measurePhysicsAnimationFrame(frame), 180);
        window.setTimeout(() => measurePhysicsAnimationFrame(frame), 900);
        window.setTimeout(() => {
          try {
            frame.contentWindow?.postMessage({ type: "physics-animation:request-resize" }, location.origin);
          } catch (err) {
            /* ignore */
          }
        }, 220);
      });
    });
    let resizeTimer = 0;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        frames.forEach((frame) => measurePhysicsAnimationFrame(frame));
      }, 160);
    });
  }
  initPhysicsAnimationFrames();

  function freezeBlanks() {
    $$("input.blank").forEach((input) => {
      const span = document.createElement("span");
      span.className = input.className;
      if (input.id) span.id = input.id;
      span.dataset.answer = input.dataset.answer || "";
      if (input.style.width) span.style.width = input.style.width;
      if (input.style.minWidth) span.style.minWidth = input.style.minWidth;
      span.tabIndex = 0;
      span.setAttribute("role", "button");
      span.setAttribute("aria-label", "挖空");
      if (!span.textContent) span.textContent = "\u00a0";
      input.replaceWith(span);
    });
  }

  freezeBlanks();
  window.JPWNMath?.scheduleRender?.() || window.JPWNMath?.render?.();

  const LS_INQUIRY = "jpwn.inquiryWrites";
  const LS_REVEAL = "jpwn.revealed";
  /* 分冊（如 sem2）與上學期小節編號相同，儲存鍵與檔名要分開 */
  const BOOK_ID = document.body.dataset.book || "";
  const BOOK_LABEL = document.body.dataset.bookLabel || "";
  const FILE_PREFIX = BOOK_LABEL ? `國中理化${BOOK_LABEL}_` : "國中理化_";

  function pageStoreKey() {
    const classId = localStorage.getItem("jpwn.classId") || "default";
    const sec = document.body.dataset.section || document.body.dataset.page || "page";
    return BOOK_ID ? `${classId}::${BOOK_ID}/${sec}` : `${classId}::${sec}`;
  }

  function inquiryStoreKey() {
    return pageStoreKey();
  }

  function makeWriteBox({ key, label, flow, placeholder, rows }) {
    const box = document.createElement("div");
    box.className = "inquiry-writebox" + (rows <= 2 ? " is-line" : "");
    const head = document.createElement("div");
    head.className = "inquiry-writebox-head";
    const lab = document.createElement("label");
    const inputId = "inq-write-" + key;
    lab.htmlFor = inputId;
    lab.textContent = label;
    head.append(lab);
    if (flow) {
      const step = document.createElement("span");
      step.className = "inquiry-flow";
      step.textContent = flow;
      head.append(step);
    }
    const area = document.createElement("textarea");
    area.id = inputId;
    area.className = "inquiry-write";
    area.dataset.inquiry = key;
    area.rows = rows;
    area.placeholder = placeholder;
    area.setAttribute("autocomplete", "off");
    box.append(head, area);
    return box;
  }

  function setupInquiryWrites() {
    if (document.body.dataset.page !== "section") return;

    $$(".inquiry-lead").forEach((el) => {
      if (el.nextElementSibling?.classList.contains("inquiry-writebox")) return;
      el.after(makeWriteBox({
        key: "predict",
        label: "我的預測",
        flow: "① 先自己寫預測 → ② 組內輪流說理由 → ③ 往下找證據",
        placeholder: "先寫預測，再往下找證據。例如：我覺得……因為……",
        rows: 3
      }));
    });

    $$(".inquiry-ask").forEach((el, i) => {
      const t = el.textContent || "";
      if (t.includes("證據卡") || t.includes("檢驗主張")) return;
      if (el.nextElementSibling?.classList.contains("inquiry-writebox")) return;
      el.after(makeWriteBox({
        key: "ask-" + i,
        label: "這一站我先寫",
        flow: "① 先寫想法 → ② 小組核對 → ③ 對照下方證據",
        placeholder: "先寫你的想法，再對照下面的定義與圖。",
        rows: 2
      }));
    });

    $$(".inquiry-claim").forEach((card) => {
      if (card.querySelector("[data-inquiry='claim']")) return;
      const official = [...card.children].find((el) => el.tagName === "P" && !el.classList.contains("inquiry-next"));
      const box = makeWriteBox({
        key: "claim",
        label: "我的主張",
        flow: "① 依證據寫結論 → ② 組內收斂一句 → ③ 對照參考主張",
        placeholder: "讀完證據後，用自己的話回答本節問題。",
        rows: 4
      });
      const hint = document.createElement("p");
      hint.className = "inquiry-ref-hint no-print";
      hint.textContent = "寫完後可按「顯示本卡答案」或「全頁答案」，對照下面的參考主張。";
      if (official) {
        official.classList.add("inquiry-ref");
        official.setAttribute("data-reveal", "");
        official.hidden = true;
        official.before(box);
        box.after(hint);
      } else {
        card.append(box, hint);
      }
    });

    loadInquiryWrites();
    $$(".inquiry-write").forEach((el) => {
      el.addEventListener("input", saveInquiryWrites);
    });
    window.addEventListener("pagehide", saveInquiryWrites);
  }

  function loadInquiryWrites() {
    let bag = {};
    try {
      const all = JSON.parse(localStorage.getItem(LS_INQUIRY) || "{}");
      bag = all[inquiryStoreKey()] || {};
    } catch (err) {
      bag = {};
    }
    $$(".inquiry-write").forEach((el) => {
      const k = el.dataset.inquiry;
      el.value = (k && bag[k] != null) ? bag[k] : "";
    });
  }

  function saveInquiryWrites() {
    const bag = {};
    $$(".inquiry-write").forEach((el) => {
      if (el.dataset.inquiry) bag[el.dataset.inquiry] = el.value;
    });
    let all = {};
    try {
      all = JSON.parse(localStorage.getItem(LS_INQUIRY) || "{}");
    } catch (err) {
      all = {};
    }
    all[inquiryStoreKey()] = bag;
    localStorage.setItem(LS_INQUIRY, JSON.stringify(all));
    try { window.JPWNCloud?.bump?.(); } catch (err) { /* ignore */ }
  }

  setupInquiryWrites();
  window.addEventListener("jpwn-class-will-change", saveInquiryWrites);
  window.addEventListener("jpwn-class-change", loadInquiryWrites);

  const LS_KIT = "jpwn.labKit";

  function kitFields() {
    return $$(".lab-kit [data-kit]");
  }

  function loadLabKit() {
    let bag = {};
    try {
      const all = JSON.parse(localStorage.getItem(LS_KIT) || "{}");
      bag = all[pageStoreKey()] || {};
    } catch (err) {
      bag = {};
    }
    kitFields().forEach((el) => {
      const k = el.dataset.kit;
      if (!k) return;
      if (el.type === "checkbox") el.checked = !!bag[k];
      else el.value = bag[k] != null ? bag[k] : "";
    });
  }

  function saveLabKit() {
    const bag = {};
    kitFields().forEach((el) => {
      if (!el.dataset.kit) return;
      bag[el.dataset.kit] = el.type === "checkbox" ? el.checked : el.value;
    });
    let all = {};
    try {
      all = JSON.parse(localStorage.getItem(LS_KIT) || "{}");
    } catch (err) {
      all = {};
    }
    all[pageStoreKey()] = bag;
    localStorage.setItem(LS_KIT, JSON.stringify(all));
    try { window.JPWNCloud?.bump?.(); } catch (err) { /* ignore */ }
  }

  function setupLabKit() {
    if (!kitFields().length) return;
    loadLabKit();
    kitFields().forEach((el) => {
      el.addEventListener(el.type === "checkbox" ? "change" : "input", saveLabKit);
    });
    window.addEventListener("pagehide", saveLabKit);
    window.addEventListener("jpwn-class-will-change", saveLabKit);
    window.addEventListener("jpwn-class-change", loadLabKit);
  }

  setupLabKit();

  function normalize(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "")
      .replace(/[（）]/g, (ch) => (ch === "（" ? "(" : ")"))
      .replace(/赫茲/g, "hz")
      .replace(/赫/g, "hz")
      .replace(/秒/g, "s")
      .replace(/公分/g, "cm")
      .replace(/×/g, "*")
      .replace(/＝/g, "=")
      .replace(/／/g, "/");
  }

  function isCorrect(el) {
    const raw = el.dataset.answer || "";
    const alts = raw.split("|").map(normalize).filter(Boolean);
    const val = normalize(el.tagName === "INPUT" ? el.value : el.textContent);
    return alts.includes(val);
  }

  function answerOf(el) {
    return (el.dataset.answer || "").split("|")[0];
  }

  function revealOne(el, on) {
    el.classList.remove("correct", "wrong");
    if (on) {
      el.textContent = answerOf(el);
      el.classList.add("revealed");
      el.removeAttribute("aria-label");
    } else {
      el.textContent = "\u00a0";
      el.classList.remove("revealed");
      el.setAttribute("aria-label", "挖空");
    }
  }

  function collectRevealState() {
    return {
      blanks: $$(".blank").map((el) => el.classList.contains("revealed")),
      extras: $$("[data-reveal]").map((el) => !el.hidden)
    };
  }

  function answersAllOn() {
    const blanks = $$(".blank");
    const extras = $$("[data-reveal]");
    if (!blanks.length && !extras.length) return false;
    return blanks.every((el) => el.classList.contains("revealed"))
      && extras.every((el) => !el.hidden);
  }

  function cardAnswerTargets(card) {
    if (!card) return { blanks: [], extras: [] };
    return {
      blanks: Array.from(card.querySelectorAll(".blank")),
      extras: Array.from(card.querySelectorAll("[data-reveal]"))
    };
  }

  function cardHasAnswers(card) {
    const t = cardAnswerTargets(card);
    return t.blanks.length + t.extras.length > 0;
  }

  function cardAnswersOn(card) {
    const t = cardAnswerTargets(card);
    if (!t.blanks.length && !t.extras.length) return false;
    return t.blanks.every((el) => el.classList.contains("revealed"))
      && t.extras.every((el) => !el.hidden);
  }

  function currentCard() {
    const cards = $$(".wrap .card, .wrap article.card").filter(cardHasAnswers);
    if (!cards.length) return null;
    const mid = window.innerHeight * 0.42;
    let best = cards[0];
    let bestScore = -Infinity;
    cards.forEach((card) => {
      const r = card.getBoundingClientRect();
      if (r.bottom < 64 || r.top > window.innerHeight - 48) return;
      const visible = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
      const containsMid = r.top <= mid && r.bottom >= mid;
      const score = (containsMid ? 100000 : 0) + visible - Math.abs((r.top + r.bottom) / 2 - mid) * 0.15;
      if (score > bestScore) {
        bestScore = score;
        best = card;
      }
    });
    return best;
  }

  function cardLabel(card) {
    if (!card) return "本卡";
    const h = card.querySelector("h2");
    if (h && h.textContent.trim()) {
      const t = h.textContent.trim().replace(/\s+/g, " ");
      return t.length > 14 ? `${t.slice(0, 14)}…` : t;
    }
    return "本卡";
  }

  function syncAnswerButton() {
    const allOn = answersAllOn();
    const card = currentCard();
    const cardOn = card ? cardAnswersOn(card) : false;
    const btn = $("#btn-answers");
    if (btn) {
      const label = card ? cardLabel(card) : "本卡";
      btn.textContent = cardOn ? `隱藏本卡答案` : `顯示本卡答案`;
      btn.title = card
        ? (cardOn ? `隱藏「${label}」的答案` : `只顯示「${label}」的答案（目前畫面這一張）`)
        : "目前沒有可揭的挖空";
      btn.setAttribute("data-on", cardOn ? "1" : "0");
      btn.disabled = !card;
    }
    const btnAll = $("#btn-answers-all");
    if (btnAll) {
      btnAll.textContent = allOn ? "隱藏全頁" : "全頁答案";
      btnAll.setAttribute("data-on", allOn ? "1" : "0");
    }
  }

  function applyRevealState(bag) {
    if (!bag) return;
    const blanks = $$(".blank");
    if (Array.isArray(bag.blanks)) {
      blanks.forEach((el, i) => revealOne(el, !!bag.blanks[i]));
    }
    const extras = $$("[data-reveal]");
    if (Array.isArray(bag.extras)) {
      extras.forEach((el, i) => {
        el.hidden = !bag.extras[i];
      });
    }
    syncAnswerButton();
  }

  function saveRevealState() {
    if (window.NotesApp?.persistPaused) return;
    if (!$$(".blank").length && !$$("[data-reveal]").length) return;
    let all = {};
    try {
      all = JSON.parse(localStorage.getItem(LS_REVEAL) || "{}");
    } catch (err) {
      all = {};
    }
    all[pageStoreKey()] = collectRevealState();
    localStorage.setItem(LS_REVEAL, JSON.stringify(all));
    try { window.JPWNCloud?.bump?.(); } catch (err) { /* ignore */ }
  }

  function loadRevealState() {
    let bag = null;
    try {
      const all = JSON.parse(localStorage.getItem(LS_REVEAL) || "{}");
      bag = all[pageStoreKey()] || null;
    } catch (err) {
      bag = null;
    }
    applyRevealState(bag);
  }

  function reveal(on) {
    $$(".blank").forEach((el) => revealOne(el, on));
    $$("[data-reveal]").forEach((el) => {
      el.hidden = !on;
    });
    syncAnswerButton();
    saveRevealState();
  }

  function revealCard(card, on) {
    if (!card) {
      toast("請先捲到有挖空的重點卡");
      return;
    }
    const t = cardAnswerTargets(card);
    t.blanks.forEach((el) => revealOne(el, on));
    t.extras.forEach((el) => { el.hidden = !on; });
    syncAnswerButton();
    saveRevealState();
    const label = cardLabel(card);
    toast(on ? `已顯示「${label}」答案` : `已隱藏「${label}」答案`);
  }

  function check() {
    const recapBtn = document.getElementById("recap-check");
    if (recapBtn) {
      recapBtn.click();
      return;
    }
    const examBtn = document.getElementById("exam-check");
    if (examBtn) {
      examBtn.click();
      return;
    }
    if ($$("input.blank").length) {
      let ok = 0;
      let total = 0;
      $$("input.blank").forEach((el) => {
        total += 1;
        el.classList.remove("correct", "wrong", "revealed");
        el.readOnly = false;
        if (isCorrect(el)) {
          el.classList.add("correct");
          ok += 1;
        } else {
          el.classList.add("wrong");
        }
      });
      toast(`已檢查：${ok} / ${total} 題空格正確`);
      return;
    }
    toast("挖空無需輸入，請按「顯示本卡答案」或點單一空格");
  }

  function ensureToast() {
    const t = $("#toast");
    if (!t) return null;
    t.setAttribute("role", "status");
    t.setAttribute("aria-live", "polite");
    t.setAttribute("aria-atomic", "true");
    return t;
  }

  function toast(msg) {
    const t = ensureToast();
    if (!t) return;
    t.classList.remove("is-on");
    t.textContent = "";
    window.requestAnimationFrame(() => {
      t.textContent = msg;
      t.classList.add("is-on");
    });
    clearTimeout(toast._id);
    toast._id = setTimeout(() => {
      t.classList.remove("is-on");
      t.textContent = "";
    }, 2600);
  }
  ensureToast();

  function delay(ms) {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
  }

  /** 列印前把大圖壓成 JPEG，避免「另存為 PDF」塞進原圖導致檔案暴衝。 */
  async function compressImagesForPrint(maxEdge = 960, quality = 0.72) {
    const imgs = $$("img");
    const backups = [];
    const tasks = imgs.map(async (img) => {
      try {
        if (!img.complete || img.naturalWidth < 2) return;
        const maxDim = Math.max(img.naturalWidth, img.naturalHeight);
        const needsResize = maxDim > maxEdge;
        const looksHeavy = /\.(png|PNG)$/.test(img.currentSrc || img.src || "") || needsResize;
        if (!looksHeavy && maxDim <= maxEdge) return;
        const scale = needsResize ? maxEdge / maxDim : 1;
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        if (!dataUrl || dataUrl.length < 32) return;
        backups.push({
          img,
          src: img.getAttribute("src"),
          srcset: img.getAttribute("srcset"),
        });
        img.removeAttribute("srcset");
        img.src = dataUrl;
      } catch (_err) {
        /* 跨域或壞圖就略過，仍用原圖列印 */
      }
    });
    await Promise.all(tasks);
    return () => {
      backups.forEach(({ img, src, srcset }) => {
        if (src == null) img.removeAttribute("src");
        else img.setAttribute("src", src);
        if (srcset == null) img.removeAttribute("srcset");
        else img.setAttribute("srcset", srcset);
      });
    };
  }

  async function printPdf(withAnswers) {
    const snap = collectRevealState();
    const oldTitle = document.title;
    window.NotesApp.persistPaused = true;
    if (withAnswers) {
      $$(".blank").forEach((el) => revealOne(el, true));
      $$("[data-reveal]").forEach((el) => { el.hidden = false; });
      syncAnswerButton();
    }
    const pageType = document.body.dataset.page || "";
    const chId = window.APP_CONFIG?.chapter?.id || "";
    const secId = pageType === "cover"
      ? "封面"
      : pageType === "book"
      ? "整本"
      : pageType === "home"
      ? `第${chId}章`
      : (document.body.dataset.section || "講義");
    const kind = pageType === "cover"
      ? "講義封面"
      : pageType === "book"
      ? "講義"
      : pageType === "home"
      ? "目錄"
      : pageType === "recap" && (document.body.dataset.section || "") === "midterm"
      ? "期中考總複習"
      : pageType === "recap"
      ? "章節總複習"
      : pageType === "exam" || pageType === "review"
      ? "段考練習"
      : "講義";
    document.title = withAnswers
      ? `${FILE_PREFIX}${secId}_${kind}_含答案`
      : `${FILE_PREFIX}${secId}_${kind}`;
    toast("請選「另存為 PDF」。若左下角出現網址，請取消勾選「頁首與頁尾」");
    const restoreScale = window.NotesLayout?.resetFontScaleForPrint?.();
    document.body.classList.add("is-printing");
    document.body.classList.toggle("is-print-answers", !!withAnswers);
    window.NotesLayout?.preparePrintFolios?.();
    const restoreImages = await compressImagesForPrint();
    let restored = false;
    function restore() {
      if (restored) return;
      restored = true;
      document.title = oldTitle;
      applyRevealState(snap);
      if (typeof restoreScale === "function") restoreScale();
      if (typeof restoreImages === "function") restoreImages();
      document.body.classList.remove("is-printing", "is-print-answers");
      window.JPWNPrintFolios?.remove?.();
      window.dispatchEvent(new Event("jpwn-after-print"));
      window.NotesApp.persistPaused = false;
    }
    window.addEventListener("afterprint", restore, { once: true });
    await delay(350);
    window.print();
    window.setTimeout(restore, 60000);
  }

  $$("svg.diagram").forEach((svg) => {
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
  });

  $$(".blank").forEach((el) => {
    el.title = "點一下顯示答案，再點一下隱藏";
    el.addEventListener("click", (e) => {
      if (document.body.classList.contains("ink-draw")) return;
      e.preventDefault();
      revealOne(el, !el.classList.contains("revealed"));
      syncAnswerButton();
      saveRevealState();
    });
    el.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      if (document.body.classList.contains("ink-draw")) return;
      e.preventDefault();
      el.click();
    });
  });

  $("#btn-answers")?.addEventListener("click", () => {
    const card = currentCard();
    const on = card ? cardAnswersOn(card) : false;
    revealCard(card, !on);
  });
  $("#btn-answers-all")?.addEventListener("click", () => {
    const on = $("#btn-answers-all").getAttribute("data-on") === "1";
    (window.NotesApp?.reveal || reveal)(!on);
    toast(on ? "已隱藏全頁答案" : "已顯示全頁答案");
  });
  let revealScrollTimer = 0;
  window.addEventListener("scroll", () => {
    window.clearTimeout(revealScrollTimer);
    revealScrollTimer = window.setTimeout(syncAnswerButton, 120);
  }, { passive: true });
  window.addEventListener("resize", () => {
    window.clearTimeout(revealScrollTimer);
    revealScrollTimer = window.setTimeout(syncAnswerButton, 120);
  });
  $("#btn-check")?.addEventListener("click", () => {
    (window.NotesApp?.check || check)();
  });
  $("#btn-pdf")?.addEventListener("click", () => {
    (window.NotesApp?.printPdf || printPdf)(false);
  });
  $("#btn-pdf-key")?.addEventListener("click", () => {
    (window.NotesApp?.printPdf || printPdf)(true);
  });

  loadRevealState();
  window.addEventListener("pagehide", saveRevealState);
  window.addEventListener("jpwn-class-will-change", saveRevealState);
  window.addEventListener("jpwn-class-change", loadRevealState);

  window.NotesApp = { reveal, revealCard, currentCard, check, normalize, toast, printPdf, persistPaused: false };
})();
