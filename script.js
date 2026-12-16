/* ==================================================
   EZEKIEL TANO — ACADEMIC WEBSITE
   script.js — JavaScript centralisé
   ================================================== */

document.addEventListener("DOMContentLoaded", function () {

  /* ==================================================
     1. MENU BURGER (mobile)
     ================================================== */
  const menuButton = document.getElementById("menuButton");
  const navigationLinks = document.getElementById("navigationLinks");

  if (menuButton && navigationLinks) {

    menuButton.addEventListener("click", function () {

      const isOpen = navigationLinks.classList.toggle("open");
      document.body.classList.toggle("menu-open", isOpen);

      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );

    });

    // Fermer le menu quand on clique sur un lien
    navigationLinks.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", function () {

        navigationLinks.classList.remove("open");
        document.body.classList.remove("menu-open");

        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
        menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';

      });

    });

  }

  /* ==================================================
     2. ANNÉE AUTOMATIQUE (footer)
     ================================================== */
  const currentYear = new Date().getFullYear();

  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = currentYear;

  const updatedEl = document.getElementById("lastUpdated");
  if (updatedEl) updatedEl.textContent = currentYear;

  /* ==================================================
     3. ANIMATIONS REVEAL AU SCROLL
     ================================================== */
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      function (entries) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }

        });

      },
      { threshold: 0.12 }
    );

    revealElements.forEach(function (element) {
      revealObserver.observe(element);
    });

  } else {

    // Fallback : tout afficher si IntersectionObserver n'est pas supporté
    revealElements.forEach(function (element) {
      element.classList.add("visible");
    });

  }

});

/* ==================================================
   4. FONCTIONS TOGGLE (Read more / Read less)
   ================================================== */

/* --------------------------------------------------
   Utilitaire commun : ouvre / ferme un bloc
   -------------------------------------------------- */
function toggleBlock(button, parentSelector, detailsSelector, extraHideSelector) {

  const parent = button.closest(parentSelector);
  if (!parent) return;

  const details = parent.querySelector(detailsSelector);
  if (!details) return;

  const icon = button.querySelector("i");
  const textSpan = button.querySelector(".toggle-text");

  const isHidden = details.style.display === "none" || details.style.display === "";

  if (isHidden) {

    // Ouvrir
    details.style.display = "block";
    details.style.maxHeight = "0px";
    details.style.overflow = "hidden";
    details.style.transition = "max-height 0.4s ease";

    requestAnimationFrame(function () {
      details.style.maxHeight = details.scrollHeight + "px";
    });

    if (extraHideSelector) {
      const extra = parent.querySelector(extraHideSelector);
      if (extra) extra.style.display = "none";
    }

    if (icon) icon.className = "fa-regular fa-eye-slash";
    if (textSpan) textSpan.textContent = "Read less";

  } else {

    // Fermer
    details.style.maxHeight = "0px";

    setTimeout(function () {
      details.style.display = "none";

      if (extraHideSelector) {
        const extra = parent.querySelector(extraHideSelector);
        if (extra) extra.style.display = "block";
      }

    }, 400);

    if (icon) icon.className = "fa-regular fa-eye";
    if (textSpan) textSpan.textContent = "Read more";

  }

}

/* --------------------------------------------------
   News (accueil)
   -------------------------------------------------- */
function toggleNews(button) {
  toggleBlock(button, ".news-content", ".news-full-content");
}

/* --------------------------------------------------
   Expériences (Teaching)
   -------------------------------------------------- */
function toggleExperience(button) {
  toggleBlock(button, ".experience-body", ".experience-full-details");
}

/* --------------------------------------------------
   Excellence Prépa — côté gauche (Teaching)
   -------------------------------------------------- */
function toggleInitiative(button) {
  toggleBlock(button, ".initiative-left", ".initiative-full-details");
}

/* --------------------------------------------------
   Excellence Prépa — côté droit (Teaching)
   -------------------------------------------------- */
function toggleInitiativeDetails(button) {
  toggleBlock(
    button,
    ".initiative-details",
    ".details-full",
    ".details-preview"
  );
}

/* --------------------------------------------------
   Cours (Teaching)
   -------------------------------------------------- */
function toggleCourse(button) {
  toggleBlock(button, ".course-block", ".course-full-details");
}