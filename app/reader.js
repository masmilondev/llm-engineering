// The reader: shows one lesson page in a frame and adds what a phone app needs around it
// (a done mark, the remembered position, text size). Lesson pages themselves stay untouched.
(function () {
  "use strict";

  const FONT_STEP = 10;
  const SAVE_DELAY_MS = 300;

  const frame = document.getElementById("frame");
  const titleNode = document.getElementById("title");
  const doneButton = document.getElementById("done");
  let page = null;
  let saveTimer = null;

  function showProblem() {
    document.getElementById("problem").hidden = false;
    frame.hidden = true;
    doneButton.hidden = true;
  }

  /** "lessons/L07-tokens-1.html" for whatever the frame is showing now. */
  function pageInFrame() {
    const parts = frame.contentWindow.location.pathname.split("/").filter(Boolean);
    return decodeURIComponent(parts.slice(-2).join("/"));
  }

  function showDoneState() {
    const step = Study.stepOf(page);
    doneButton.hidden = !step;
    if (!step) return;
    const done = Study.isDone(step);
    doneButton.setAttribute("aria-pressed", String(done));
    doneButton.textContent = done ? `✓ ${step} শেখা শেষ` : `${step} শেখা শেষ হিসেবে চিহ্ন দিন`;
  }

  function applyFontScale() {
    const doc = frame.contentDocument;
    if (doc) doc.documentElement.style.fontSize = `${Study.fontScale()}%`;
  }

  /** Outside links open in the browser; the lesson's "all steps" link returns to the app's list. */
  function adaptLinks(doc) {
    for (const link of doc.querySelectorAll("a[href]")) {
      const href = link.getAttribute("href");
      if (/^https?:/.test(href)) {
        link.target = "_blank";
        link.rel = "noopener";
      } else if (href.endsWith("tracker.html")) {
        link.href = new URL("index.html", location.href).href;
        link.target = "_top";
      }
    }
  }

  function rememberNow() {
    clearTimeout(saveTimer);
    if (page && frame.contentWindow) Study.remember(page, frame.contentWindow.scrollY);
  }

  function rememberSoon() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(rememberNow, SAVE_DELAY_MS);
  }

  frame.addEventListener("load", () => {
    let current;
    try {
      current = pageInFrame();
    } catch (error) {
      console.warn("The frame left the course pages.", error);
      return;
    }
    if (!Study.isLessonPage(current)) {
      location.replace("index.html");
      return;
    }
    const doc = frame.contentDocument;
    // A link to a step that is not written yet lands on the host's "not found" page.
    if (!doc.querySelector("main.lesson")) {
      showProblem();
      return;
    }
    page = current;
    titleNode.textContent = doc.title;
    document.title = doc.title;
    history.replaceState(null, "", `reader.html?p=${encodeURIComponent(page)}`);
    applyFontScale();
    adaptLinks(doc);
    // "instant": the lesson pages scroll smoothly by default, which would replay the whole page on every open.
    frame.contentWindow.scrollTo({ top: Study.scrollOf(page), behavior: "instant" });
    Study.remember(page, frame.contentWindow.scrollY);
    frame.contentWindow.addEventListener("scroll", rememberSoon, { passive: true });
    // Following a link to another lesson page: keep the position of the page being left.
    frame.contentWindow.addEventListener("pagehide", rememberNow);
    showDoneState();
  });

  // A phone may close the app without warning, so save as soon as it goes to the background.
  window.addEventListener("pagehide", rememberNow);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") rememberNow();
  });

  doneButton.addEventListener("click", () => {
    const step = Study.stepOf(page);
    if (!step) return;
    Study.toggleDone(step);
    showDoneState();
  });

  document.getElementById("font-down").addEventListener("click", () => {
    Study.setFontScale(Study.fontScale() - FONT_STEP);
    applyFontScale();
  });

  document.getElementById("font-up").addEventListener("click", () => {
    Study.setFontScale(Study.fontScale() + FONT_STEP);
    applyFontScale();
  });

  const requested = new URLSearchParams(location.search).get("p");
  if (Study.isLessonPage(requested)) frame.src = requested;
  else showProblem();
})();
