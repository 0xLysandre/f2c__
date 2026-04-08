/* F2C — main.js
   Mobile menu, FAQ accordion, contact form feedback, year update */

(function () {
  "use strict";

  // ----- Mobile drawer -----
  const toggle = document.querySelector(".menu-toggle");
  const drawer = document.querySelector(".mobile-drawer");
  const closeBtn = document.querySelector(".close-drawer");
  const body = document.body;

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add("open");
    body.classList.add("menu-open");
    drawer.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove("open");
    body.classList.remove("menu-open");
    drawer.setAttribute("aria-hidden", "true");
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      if (drawer.classList.contains("open")) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", closeDrawer);
  }

  if (drawer) {
    drawer.addEventListener("click", function (e) {
      if (e.target === drawer) closeDrawer();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeDrawer();
  });

  // ----- FAQ accordion -----
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    const btn = item.querySelector(".faq-q");
    if (!btn) return;
    btn.addEventListener("click", function () {
      const isOpen = item.classList.contains("open");
      // Close all
      faqItems.forEach(function (other) {
        other.classList.remove("open");
        const q = other.querySelector(".faq-q");
        if (q) q.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // ----- Contact form (simple client-side feedback) -----
  const form = document.querySelector("form.contact-form");
  if (form) {
    const feedback = form.querySelector(".form-feedback");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const required = form.querySelectorAll("[required]");
      let ok = true;
      required.forEach(function (input) {
        if (!input.value.trim()) {
          ok = false;
        }
      });
      if (!ok) {
        if (feedback) {
          feedback.textContent =
            "Merci de remplir tous les champs obligatoires.";
          feedback.className = "form-feedback error";
        }
        return;
      }
      if (feedback) {
        feedback.textContent =
          "Merci ! Votre demande a bien été enregistrée. Nous vous recontactons rapidement.";
        feedback.className = "form-feedback success";
      }
      form.reset();
    });
  }

  // ----- Year auto-update -----
  const year = document.querySelector("[data-year]");
  if (year) {
    year.textContent = new Date().getFullYear();
  }
})();
