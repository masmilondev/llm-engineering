// Study progress kept on this device (localStorage). Shared by the home page and the reader.
(function () {
  "use strict";

  const KEY = "aiCourse.v1";
  const PAGE_PATTERN = /^lessons\/[\w.-]+\.html$/;
  const STEP_PATTERN = /^lessons\/(L\d{2}|P\d{1,2})-/;
  const MIN_FONT_SCALE = 90;
  const MAX_FONT_SCALE = 150;

  const emptyState = () => ({ done: {}, scroll: {}, last: null, fontScale: 100 });

  function read() {
    try {
      const parsed = JSON.parse(localStorage.getItem(KEY) ?? "null");
      if (!parsed || typeof parsed !== "object") return emptyState();
      return {
        done: parsed.done ?? {},
        scroll: parsed.scroll ?? {},
        last: parsed.last ?? null,
        fontScale: Number(parsed.fontScale) || 100,
      };
    } catch (error) {
      console.warn("Could not read study progress; starting empty.", error);
      return emptyState();
    }
  }

  function write(state) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (error) {
      console.warn("Could not save study progress on this device.", error);
    }
  }

  window.Study = {
    /** True for a path such as "lessons/L07-tokens-1.html" and nothing else. */
    isLessonPage: (page) => typeof page === "string" && PAGE_PATTERN.test(page),

    /** "L07" for "lessons/L07-tokens-1.html"; null when the page is not a step. */
    stepOf: (page) => (STEP_PATTERN.exec(page ?? "") ?? [])[1] ?? null,

    isDone: (step) => Boolean(read().done[step]),

    toggleDone(step) {
      const state = read();
      if (state.done[step]) delete state.done[step];
      else state.done[step] = new Date().toISOString().slice(0, 10);
      write(state);
      return Boolean(state.done[step]);
    },

    last: () => read().last,

    remember(page, scroll) {
      const state = read();
      state.scroll[page] = Math.round(scroll);
      state.last = { page, at: Date.now() };
      write(state);
    },

    scrollOf: (page) => read().scroll[page] ?? 0,

    fontScale: () => read().fontScale,

    setFontScale(value) {
      const state = read();
      state.fontScale = Math.min(MAX_FONT_SCALE, Math.max(MIN_FONT_SCALE, value));
      write(state);
      return state.fontScale;
    },
  };
})();
