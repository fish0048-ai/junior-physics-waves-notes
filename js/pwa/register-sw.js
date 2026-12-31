(function () {
  "use strict";

  if (!("serviceWorker" in navigator)) return;

  function rootPrefix() {
    const root = ((document.body && document.body.dataset.root) || ".").replace(/\/$/, "") || ".";
    if (document.body && document.body.dataset.book) return root === "." ? ".." : root + "/..";
    return root;
  }

  function swUrls() {
    const root = rootPrefix();
    const swUrl = new URL((root === "." ? "./" : root + "/") + "sw-main.js", location.href).href;
    const scopeUrl = new URL((root === "." ? "./" : root + "/"), location.href).href;
    return { swUrl, scopeUrl };
  }

  function register() {
    const { swUrl, scopeUrl } = swUrls();
    const doRegister = () => {
      navigator.serviceWorker
        .register(swUrl, { scope: scopeUrl })
        .catch(() => {
          /* 本機 file:// 或部分嵌入環境可能失敗 */
        });
    };
    if (typeof fetch === "function" && /^https?:$/i.test(location.protocol)) {
      fetch(swUrl, { method: "HEAD", cache: "no-store" }).then(doRegister, doRegister);
    } else {
      doRegister();
    }
  }

  if (document.readyState === "complete") register();
  else window.addEventListener("load", register, { once: true });
})();
