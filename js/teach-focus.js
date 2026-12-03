/**
 * 上課聚焦模式（試作：僅 4-5）
 * 與紙本同一結構：不刪段落、不改標題；只高亮當前卡、暫時折疊補充（標題仍在）。
 */
(function () {
  const SECTION_ALLOW = new Set(["4-5"]);
  const sectionId = document.body.dataset.section || "";
  if (!SECTION_ALLOW.has(sectionId)) return;
  if (document.body.dataset.page !== "section") return;

  const KEY = "jpwn.teachFocus." + sectionId;
  const FOLD_SEL = ".extra, .gifted, .tips, .wrong-note, .ex-box.think, .ex-box.quiz";
  let observer = null;
  let hintEl = null;

  function cards() {
    return Array.from(document.querySelectorAll(".wrap.workbook > article.card"));
  }

  function foldables() {
    return Array.from(document.querySelectorAll(FOLD_SEL));
  }

  function isOn() {
    return document.documentElement.classList.contains("is-teach-focus");
  }

  function setFocusCard(card) {
    if (!card) return;
    cards().forEach((el) => {
      el.classList.toggle("is-focus", el === card);
    });
  }

  function pickVisibleCard() {
    const list = cards();
    if (!list.length) return null;
    const mid = window.innerHeight * 0.35;
    let best = list[0];
    let bestDist = Infinity;
    list.forEach((card) => {
      const r = card.getBoundingClientRect();
      if (r.bottom < 80 || r.top > window.innerHeight - 40) return;
      const dist = Math.abs(r.top - mid);
      if (dist < bestDist) {
        bestDist = dist;
        best = card;
      }
    });
    return best;
  }

  function syncFocusFromScroll() {
    if (!isOn()) return;
    setFocusCard(pickVisibleCard());
  }

  function prepareFolds(on) {
    foldables().forEach((el) => {
      if (!on) {
        el.classList.remove("focus-fold", "is-focus-open");
        el.removeAttribute("data-focus-fold");
        return;
      }
      el.classList.add("focus-fold");
      el.dataset.focusFold = "1";
      if (!el.classList.contains("is-focus-open")) {
        /* 預設收合；標題仍可見 */
      }
      const title = el.querySelector(".ex-title");
      if (title && !title.dataset.focusToggleBound) {
        title.dataset.focusToggleBound = "1";
        title.tabIndex = 0;
        title.setAttribute("role", "button");
        title.setAttribute("aria-expanded", el.classList.contains("is-focus-open") ? "true" : "false");
        const toggle = () => {
          if (!isOn()) return;
          el.classList.toggle("is-focus-open");
          title.setAttribute("aria-expanded", el.classList.contains("is-focus-open") ? "true" : "false");
        };
        title.addEventListener("click", toggle);
        title.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        });
      }
    });
  }

  function ensureHint() {
    if (hintEl) return hintEl;
    hintEl = document.createElement("div");
    hintEl.id = "teach-focus-hint";
    hintEl.className = "teach-focus-hint no-print";
    hintEl.innerHTML = "<strong>上課聚焦（4-5 試作）</strong>：與紙本同一本，標題順序不變。目前卡會加亮；補充／資優／易錯先收合，點標題可展開。";
    const wrap = document.querySelector(".wrap.workbook");
    if (wrap) wrap.insertBefore(hintEl, wrap.firstChild);
    return hintEl;
  }

  function setTeachFocus(on) {
    document.documentElement.classList.toggle("is-teach-focus", on);
    sessionStorage.setItem(KEY, on ? "1" : "0");
    const btn = document.getElementById("btn-teach-focus");
    if (btn) {
      btn.textContent = on ? "離開聚焦" : "上課聚焦";
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.classList.toggle("btn-orange", on);
      btn.classList.toggle("btn-ghost", !on);
    }
    prepareFolds(on);
    const hint = ensureHint();
    hint.hidden = !on;
    if (on) {
      syncFocusFromScroll();
      startObserver();
    } else {
      cards().forEach((el) => el.classList.remove("is-focus"));
      stopObserver();
    }
    window.setTimeout(() => window.ClassInk?.redraw?.(), 80);
  }

  function startObserver() {
    stopObserver();
    observer = new IntersectionObserver(() => {
      window.requestAnimationFrame(syncFocusFromScroll);
    }, {
      root: null,
      threshold: [0, 0.15, 0.35, 0.55, 0.75],
      rootMargin: "-12% 0px -40% 0px"
    });
    cards().forEach((card) => observer.observe(card));
  }

  function stopObserver() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  }

  function bindToc() {
    document.querySelectorAll('.toc a[href^="#"]').forEach((a) => {
      a.addEventListener("click", () => {
        if (!isOn()) return;
        const id = (a.getAttribute("href") || "").slice(1);
        const card = id ? document.getElementById(id) : null;
        if (card && card.classList.contains("card")) {
          window.setTimeout(() => setFocusCard(card), 50);
        }
      });
    });
  }

  function setupButton() {
    const btn = document.getElementById("btn-teach-focus");
    if (!btn) return;
    btn.addEventListener("click", () => setTeachFocus(!isOn()));
  }

  function boot() {
    setupButton();
    bindToc();
    window.addEventListener("scroll", () => {
      if (!isOn()) return;
      window.requestAnimationFrame(syncFocusFromScroll);
    }, { passive: true });
    window.addEventListener("resize", () => {
      if (!isOn()) return;
      syncFocusFromScroll();
    });
    if (sessionStorage.getItem(KEY) === "1") setTeachFocus(true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.JPWNTeachFocus = { set: setTeachFocus, isOn };
})();
