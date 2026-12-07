/* Toggle reviewer notes so a mockup can be previewed clean.
   Notes use .review-note and are wrapped in <!-- REVIEW-NOTE START/END -->.
   This control stays visible when notes are hidden. */
(function () {
  "use strict";
  var STORAGE_KEY = "lh-hide-review-notes";

  function apply(hidden) {
    document.body.classList.toggle("review-notes-hidden", hidden);
    var btn = document.getElementById("review-notes-toggle");
    if (!btn) return;
    btn.setAttribute("aria-pressed", hidden ? "true" : "false");
    btn.textContent = hidden ? "Show reviewer notes" : "Hide reviewer notes";
  }

  function init() {
    if (document.getElementById("review-notes-toggle")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "review-notes-toggle";
    btn.className = "review-notes-toggle";
    btn.setAttribute("aria-pressed", "false");
    btn.textContent = "Hide reviewer notes";
    btn.addEventListener("click", function () {
      var hidden = !document.body.classList.contains("review-notes-hidden");
      try { sessionStorage.setItem(STORAGE_KEY, hidden ? "1" : "0"); } catch (e) {}
      apply(hidden);
    });
    document.body.appendChild(btn);
    var startHidden = false;
    try { startHidden = sessionStorage.getItem(STORAGE_KEY) === "1"; } catch (e) {}
    apply(startHidden);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
