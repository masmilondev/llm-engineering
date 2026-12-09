// Home page of the study app: shows what is done and where the reader stopped,
// offers to install the app, and switches on offline reading.
(function () {
  "use strict";

  const bn = (value) => new Intl.NumberFormat("bn-BD", { useGrouping: false }).format(value);

  function showDone() {
    let count = 0;
    for (const item of document.querySelectorAll(".step[data-step]")) {
      const done = Study.isDone(item.dataset.step);
      item.classList.toggle("is-done", done);
      item.querySelector(".step-state").textContent = done ? "শেখা শেষ" : "";
      if (done) count += 1;
    }
    document.getElementById("done-count").textContent = count > 0 ? `আপনি শেষ করেছেন ${bn(count)}টা।` : "";
  }

  function showResume() {
    const last = Study.last();
    if (!last || !Study.isLessonPage(last.page)) return;
    const item = document.querySelector(`.step[data-step="${Study.stepOf(last.page)}"]`);
    if (!item) return;
    const link = document.getElementById("resume-link");
    link.href = `reader.html?p=${encodeURIComponent(last.page)}`;
    link.textContent = `${item.dataset.step}: ${item.querySelector(".step-title").textContent}`;
    document.getElementById("resume").hidden = false;
  }

  function offerInstall() {
    const button = document.getElementById("install");
    let installPrompt = null;
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      installPrompt = event;
      button.hidden = false;
    });
    button.addEventListener("click", async () => {
      if (!installPrompt) return;
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null;
      button.hidden = true;
    });
    window.addEventListener("appinstalled", () => {
      button.hidden = true;
    });
  }

  function switchOnOffline() {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("sw.js").catch((error) => {
      console.warn("Offline reading is not available here.", error);
    });
  }

  offerInstall();
  switchOnOffline();
  // "pageshow" also fires when the reader is left with the back button, so marks stay current.
  window.addEventListener("pageshow", () => {
    showDone();
    showResume();
  });
})();
