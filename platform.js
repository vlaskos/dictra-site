/* Dictra site — iOS/macOS switch. Loaded in <head> so the right version is there
   before the first paint. style.css hides the other one by data-platform on <html>.
   #macos in the address opens the Mac version; the choice is kept in localStorage.
   Without JavaScript the page shows the iOS version. */
(function () {
  "use strict";

  var root = document.documentElement;

  function fromHash() {
    var h = location.hash;
    if (h === "#macos" || h === "#mac-install") return "macos";
    return h === "#ios" ? "ios" : null;
  }

  function saved() {
    try {
      var v = localStorage.getItem("dictra-platform");
      return v === "macos" || v === "ios" ? v : null;
    } catch (e) { return null; }
  }

  function set(platform) {
    root.setAttribute("data-platform", platform);
    var btns = document.querySelectorAll("[data-setplatform]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-pressed", btns[i].getAttribute("data-setplatform") === platform ? "true" : "false");
    }
  }

  function keep(platform) { try { localStorage.setItem("dictra-platform", platform); } catch (e) {} }

  // A link to one version counts as a choice, so Privacy and Support open the same one.
  if (fromHash()) keep(fromHash());
  set(fromHash() || saved() || "ios");

  function start() {
    var btns = document.querySelectorAll("[data-setplatform]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        var next = this.getAttribute("data-setplatform");
        keep(next);
        history.replaceState(null, "", "#" + next);
        set(next);
      });
    }
    window.addEventListener("hashchange", function () { if (fromHash()) { keep(fromHash()); set(fromHash()); } });
    set(root.getAttribute("data-platform"));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
