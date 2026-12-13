(() => {
  "use strict";

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const backToTop = document.getElementById("backToTop");
  const toggleBackToTop = () => {
    if (!backToTop) return;
    backToTop.classList.toggle("visible", window.scrollY > 500);
  };
  window.addEventListener("scroll", toggleBackToTop, { passive: true });
  toggleBackToTop();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
  }

  // Close the mobile navigation after a section link is selected.
  const navCollapse = document.getElementById("mainNav");
  if (navCollapse && window.bootstrap) {
    navCollapse.querySelectorAll("a.nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.matchMedia("(max-width: 991.98px)").matches) {
          const instance = window.bootstrap.Collapse.getInstance(navCollapse);
          if (instance) instance.hide();
        }
      });
    });
  }
})();

/* =================================
   DARK / LIGHT MODE FUNCTIONALITY
================================= */

document.addEventListener("DOMContentLoaded", function () {
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");

  if (!themeToggle || !themeIcon) return;

  const savedTheme = localStorage.getItem("portfolio-theme");

  const preferredTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches ? "dark" : "light";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    if (theme === "dark") {
      themeIcon.className = "bi bi-sun-fill";
      themeToggle.setAttribute("aria-label", "Switch to light mode");
    } else {
      themeIcon.className = "bi bi-moon-stars-fill";
      themeToggle.setAttribute("aria-label", "Switch to dark mode");
    }
  }

  applyTheme(savedTheme || preferredTheme);

  themeToggle.addEventListener("click", function () {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);
    localStorage.setItem("portfolio-theme", newTheme);
  });
});
