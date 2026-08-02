(function () {
  // ---- Theme (light/dark) ----
  var root = document.documentElement;
  var stored = localStorage.getItem("tahir-theme");
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  var theme = stored || (prefersDark ? "dark" : "light");
  root.setAttribute("data-theme", theme);

  function updateToggleLabel() {
    var btn = document.querySelector(".theme-toggle");
    if (!btn) return;
    var isDark = root.getAttribute("data-theme") === "dark";
    var icon = isDark ? "&#9788;" : "&#9790;";
    var label = isDark ? "Light" : "Dark";
    btn.innerHTML = icon + ' <span class="toggle-label">' + label + "</span>";
    btn.setAttribute("aria-pressed", isDark ? "true" : "false");
  }

  document.addEventListener("DOMContentLoaded", function () {
    updateToggleLabel();
    var btn = document.querySelector(".theme-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var current = root.getAttribute("data-theme");
        var next = current === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        localStorage.setItem("tahir-theme", next);
        updateToggleLabel();
      });
    }

    // ---- Mobile nav ----
    var navToggle = document.querySelector(".nav-toggle");
    var navLinks = document.querySelector(".nav-links");
    if (navToggle && navLinks) {
      navToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");
        var expanded = navLinks.classList.contains("open");
        navToggle.setAttribute("aria-expanded", expanded ? "true" : "false");
      });
    }
  });
})();
