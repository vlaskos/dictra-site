/* Dictra site — light/dark theme toggle. Loaded in <head> so the saved theme
   is applied before the first paint. With no saved choice the site follows the
   OS appearance (and keeps following it live); a tap on the toggle pins light or
   dark in localStorage. Self-contained, no external requests. */
(function () {
  "use strict";

  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var LABELS = {
    en: { dark: "Dark theme" },
    uk: { dark: "Темна тема" }
  };

  function saved() {
    try {
      var v = localStorage.getItem("dictra-theme");
      return v === "light" || v === "dark" ? v : null;
    } catch (e) { return null; }
  }

  function current() {
    return saved() || (media && media.matches ? "dark" : "light");
  }

  function syncButtons() {
    var isDark = root.getAttribute("data-theme") === "dark";
    var lang = root.getAttribute("lang") === "uk" ? "uk" : "en";
    var btns = document.querySelectorAll(".theme-toggle");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-pressed", isDark ? "true" : "false");
      btns[i].setAttribute("aria-label", LABELS[lang].dark);
    }
  }

  function set(theme) {
    root.setAttribute("data-theme", theme);
    syncButtons();
  }

  set(current());

  if (media) {
    var onChange = function () { if (!saved()) set(current()); };
    if (media.addEventListener) media.addEventListener("change", onChange);
    else if (media.addListener) media.addListener(onChange);
  }

  function start() {
    var btns = document.querySelectorAll(".theme-toggle");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        try { localStorage.setItem("dictra-theme", next); } catch (e) {}
        set(next);
      });
    }
    syncButtons();
    // i18n.js switches <html lang>; keep the button's label in that language.
    if (window.MutationObserver) {
      new MutationObserver(syncButtons).observe(root, { attributes: true, attributeFilter: ["lang"] });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
