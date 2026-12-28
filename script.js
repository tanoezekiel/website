/* ==================================================
   EZEKIEL TANO — script.js
   Dark/Light + FR/EN + année automatique
   ================================================== */

(function () {
  /* 1. Thème clair / sombre */
  var themeBtn = document.getElementById("themeToggle");

  function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    if (themeBtn) themeBtn.textContent = dark ? "Light" : "Dark";
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
  }

  if (themeBtn) {
    var savedTheme = null;
    try { savedTheme = localStorage.getItem("theme"); } catch (e) {}
    applyTheme(savedTheme === "dark");

    themeBtn.addEventListener("click", function () {
      applyTheme(!document.body.classList.contains("dark"));
    });
  }

  /* 2. Langue FR / EN */
  var langBtn = document.getElementById("langToggle");

  function applyLang(lang) {
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-en][data-fr]").forEach(function (el) {
      el.textContent = (lang === "fr")
        ? el.getAttribute("data-fr")
        : el.getAttribute("data-en");
    });

    if (langBtn) langBtn.textContent = (lang === "fr") ? "EN" : "FR";
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  if (langBtn) {
    var savedLang = "en";
    try { savedLang = localStorage.getItem("lang") || "en"; } catch (e) {}
    applyLang(savedLang);

    langBtn.addEventListener("click", function () {
      var current = document.documentElement.lang === "fr" ? "en" : "fr";
      applyLang(current);
    });
  }

  /* 3. Année automatique */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();