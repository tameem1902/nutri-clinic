/* =========================================================
   Dr. Eman Nutri Clinic — Main Application Script
   Preloader Assembly + Bilingual Switcher + UI Interactions
   ========================================================= */

(function () {
  let currentLang = "ar";
  let preloaderTimer = null;

  /* -------- PRELOADER LOGO ASSEMBLY -------- */
  function finishPreloader() {
    const preloader = document.getElementById("preloader");
    if (!preloader) return;
    preloader.classList.add("preloader-done");
    document.body.classList.remove("preloading");
    if (preloaderTimer) {
      clearTimeout(preloaderTimer);
      preloaderTimer = null;
    }
  }

  function startPreloader() {
    const preloader = document.getElementById("preloader");
    const inner = document.querySelector(".preloader-inner");
    if (!preloader || !inner) return;

    // Reset CSS keyframe animations cleanly when replayed
    const clone = inner.cloneNode(true);
    inner.parentNode.replaceChild(clone, inner);

    const skipBtn = document.getElementById("skipPreloaderBtn");
    if (skipBtn) {
      skipBtn.addEventListener("click", finishPreloader);
      const dict = window.CLINIC_TRANSLATIONS[currentLang];
      if (dict && dict.skipIntro) skipBtn.textContent = dict.skipIntro;
    }

    const tagline = preloader.querySelector("[data-i18n='preloaderTagline']");
    if (tagline && window.CLINIC_TRANSLATIONS[currentLang]) {
      tagline.textContent = window.CLINIC_TRANSLATIONS[currentLang].preloaderTagline;
    }

    document.body.classList.add("preloading");
    preloader.classList.remove("preloader-done");

    if (preloaderTimer) clearTimeout(preloaderTimer);
    preloaderTimer = setTimeout(finishPreloader, 3150);
  }

  /* -------- BILINGUAL I18N ENGINE -------- */
  function applyLanguage(lang) {
    currentLang = lang;
    const dict = window.CLINIC_TRANSLATIONS[lang];
    if (!dict) return;

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = dict.pageTitle;

    // Update static text keys
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    // Update form placeholders
    const nameInput = document.getElementById("patientName");
    const notesInput = document.getElementById("patientNotes");
    if (nameInput && dict.placeholderName) nameInput.placeholder = dict.placeholderName;
    if (notesInput && dict.placeholderNotes) notesInput.placeholder = dict.placeholderNotes;

    // Toggle button label shows the OTHER language
    const toggleText = document.getElementById("langToggleText");
    if (toggleText) {
      toggleText.textContent = lang === "ar" ? "EN" : "عربي";
    }

    // Update Online & Book WhatsApp prefilled URL language
    const onlineWaBtn = document.getElementById("onlineWhatsappBtn");
    if (onlineWaBtn) {
      const msg = lang === "ar"
        ? "أهلاً Dr. Eman Nutri Clinic، حابب أعرف تفاصيل برنامج المتابعة الأونلاين"
        : "Hello Dr. Eman Nutri Clinic, I would like to know more about the Online Follow-up Program";
      onlineWaBtn.href = `https://wa.me/201092896839?text=${encodeURIComponent(msg)}`;
    }

    const bookWaBtn = document.getElementById("bookWhatsappBtn");
    if (bookWaBtn) {
      const bookMsg = lang === "ar"
        ? "أهلاً Dr. Eman Nutri Clinic، حابب أحصل على نسختي من كتاب Healthy Sips & Sweet Bites (PDF)"
        : "Hello Dr. Eman Nutri Clinic, I would like to get my PDF copy of Healthy Sips & Sweet Bites";
      bookWaBtn.href = `https://wa.me/201092896839?text=${encodeURIComponent(bookMsg)}`;
    }

    // Sync game language
    if (window.ClinicGame) {
      window.ClinicGame.setLanguage(lang);
    }

    try {
      localStorage.setItem("clinic_lang", lang);
    } catch (e) {
      // Ignore storage restrictions
    }
  }

  /* -------- UI INTERACTIONS -------- */
  function initUI() {
    // Navbar scroll shadow
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
      if (window.scrollY > 18) navbar.classList.add("scrolled");
      else navbar.classList.remove("scrolled");
    });

    // Mobile menu drawer
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    if (mobileBtn && navLinks) {
      mobileBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        mobileBtn.setAttribute("aria-expanded", String(isOpen));
      });
      navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("open");
          mobileBtn.setAttribute("aria-expanded", "false");
        });
      });
      document.addEventListener("click", (e) => {
        if (navLinks.classList.contains("open") && !navbar.contains(e.target)) {
          navLinks.classList.remove("open");
          mobileBtn.setAttribute("aria-expanded", "false");
        }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && navLinks.classList.contains("open")) {
          navLinks.classList.remove("open");
          mobileBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    // Language toggle button
    const langBtn = document.getElementById("langToggleBtn");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLanguage(currentLang === "ar" ? "en" : "ar");
      });
    }

    // Stories & Tips tabs
    const tabBtns = document.querySelectorAll(".story-tab-btn");
    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabBtns.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        const target = btn.getAttribute("data-story-tab");
        document.getElementById("panel-tips").classList.toggle("active", target === "tips");
        document.getElementById("panel-story").classList.toggle("active", target === "story");
      });
    });

    // FAQ accordion
    document.querySelectorAll(".faq-question").forEach((qBtn) => {
      qBtn.addEventListener("click", () => {
        const item = qBtn.closest(".faq-item");
        const isOpen = item.classList.toggle("open");
        qBtn.setAttribute("aria-expanded", String(isOpen));
      });
    });

    // WhatsApp Booking Form submission
    const bookingForm = document.getElementById("bookingForm");
    if (bookingForm) {
      bookingForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("patientName").value.trim();
        const phone = document.getElementById("patientPhone").value.trim();
        const serviceSel = document.getElementById("serviceType");
        const daySel = document.getElementById("preferredDay");
        const notes = document.getElementById("patientNotes").value.trim();

        const serviceText = serviceSel.options[serviceSel.selectedIndex].text;
        const dayText = daySel.options[daySel.selectedIndex].text;

        const message = currentLang === "ar"
          ? `أهلاً Dr. Eman Nutri Clinic 🌿\nأرغب في حجز موعد / استفسار:\n• الاسم: ${name}\n• رقم الموبايل: ${phone}\n• الخدمة: ${serviceText}\n• الموعد المفضل: ${dayText}${notes ? `\n• ملاحظات: ${notes}` : ""}`
          : `Hello Dr. Eman Nutri Clinic 🌿\nI would like to book / inquire:\n• Name: ${name}\n• Phone: ${phone}\n• Service: ${serviceText}\n• Preferred Time: ${dayText}${notes ? `\n• Notes: ${notes}` : ""}`;

        window.open(`https://wa.me/201092896839?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
      });
    }

    // Replay Preloader button in footer
    const replayBtn = document.getElementById("replayIntroBtn");
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        startPreloader();
      });
    }

    // Intersection Observer for scroll reveals
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      reveals.forEach((el) => observer.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("visible"));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    let savedLang = "ar";
    try {
      const stored = localStorage.getItem("clinic_lang");
      if (stored === "ar" || stored === "en") savedLang = stored;
    } catch (e) {
      // ignore
    }

    if (window.ClinicGame) window.ClinicGame.init();
    initUI();
    applyLanguage(savedLang);
    startPreloader();
  });
})();
