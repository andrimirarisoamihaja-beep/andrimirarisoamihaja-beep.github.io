/* =========================================
   01. DOM ELEMENTS
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const navItems = document.querySelectorAll(".nav-link");

  const currentYear = document.getElementById("current-year");

  const themeToggle = document.getElementById("theme-toggle");
  const html = document.documentElement;

  const cursorDot = document.getElementById("cursor-dot");
  const cursorRing = document.getElementById("cursor-ring");
  const scrollProgress = document.getElementById("scroll-progress");

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  /* =========================================
     02. THEME TOGGLE (DARK / LIGHT)
  ========================================= */

  function setTheme(theme) {
    if (theme === "dark") {
      html.classList.add("dark");
      themeToggle?.setAttribute("aria-pressed", "true");
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", "#0a0a0f");
    } else {
      html.classList.remove("dark");
      themeToggle?.setAttribute("aria-pressed", "false");
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", "#ffffff");
    }
    localStorage.setItem("theme", theme);
  }

  function initTheme() {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    if (stored === "dark" || (!stored && prefersDark)) {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }

  initTheme();

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = html.classList.contains("dark");
      setTheme(isDark ? "light" : "dark");
    });
  }

  // Suivre les préférences système si l'utilisateur n'a rien choisi manuellement
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (e) => {
      if (!localStorage.getItem("theme")) {
        setTheme(e.matches ? "dark" : "light");
      }
    });

  /* =========================================
     03. MOBILE NAVIGATION
  ========================================= */

  function openMenu() {
    navLinks.classList.add("open");
    menuToggle.classList.add("active");
    document.body.classList.add("menu-open");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Fermer le menu");
  }

  function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");
    document.body.classList.remove("menu-open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.contains("open");
      isOpen ? closeMenu() : openMenu();
    });

    navItems.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) closeMenu();
    });
  }

  /* =========================================
     04. CURRENT YEAR
  ========================================= */

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  /* =========================================
     05. ACTIVE NAVIGATION LINK
  ========================================= */

  const sections = document.querySelectorAll("main section[id]");

  function updateActiveLink() {
    let currentSection = "";
    const scrollPosition = window.scrollY + 150;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        currentSection = section.getAttribute("id");
      }
    });

    navItems.forEach((link) => {
      link.classList.remove("active");
      const href = link.getAttribute("href");
      if (href === `#${currentSection}`) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  updateActiveLink();

  /* =========================================
     06. SCROLL PROGRESS BAR
  ========================================= */

  function updateScrollProgress() {
    if (!scrollProgress) return;

    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    scrollProgress.style.width = `${percent}%`;
  }

  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();

  /* =========================================
     07. SCROLL REVEAL ANIMATIONS
  ========================================= */

  const revealElements = document.querySelectorAll(
    ".section-heading, " +
      ".about-text, " +
      ".detail-card, " +
      ".skill-card, " +
      ".featured-project, " +
      ".project-card, " +
      ".hackathons-intro, " +
      ".hackathon-card, " +
      ".hackathons-footer, " +
      ".timeline-item, " +
      ".contact-box",
  );

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    revealElements.forEach((el) => el.classList.add("js-reveal"));

    const observer = new IntersectionObserver(
      (entries, observerInstance) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observerInstance.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  /* =========================================
     08. SMOOTH SCROLL
  ========================================= */

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: prefersReducedMotion ? "instant" : "smooth",
          block: "start",
        });
      }
    });
  });

  /* =========================================
     09. ANIME.JS — HERO SUBTITLE LETTER ANIMATION
  ========================================= */

  const ml11 = document.querySelector(".ml11 .letters");

  if (ml11 && typeof anime !== "undefined" && !prefersReducedMotion) {
    // Wrap every letter in a span
    ml11.innerHTML = ml11.textContent.replace(
      /([^\x00-\x80]|\w)/g,
      "<span class='letter'>$&</span>",
    );

    const lettersEl = document.querySelector(".ml11 .letters");

    anime
      .timeline({ loop: false })
      .add({
        targets: ".ml11 .line",
        scaleY: [0, 1],
        opacity: [0.5, 1],
        easing: "easeOutExpo",
        duration: 700,
      })
      .add({
        targets: ".ml11 .line",
        translateX: [0, (lettersEl?.getBoundingClientRect().width || 0) + 10],
        easing: "easeOutExpo",
        duration: 700,
        delay: 100,
      })
      .add({
        targets: ".ml11 .letter",
        opacity: [0, 1],
        easing: "easeOutExpo",
        duration: 600,
        offset: "-=775",
        delay: (el, i) => 34 * (i + 1),
      });
    // Note : pas de fade-out final ici pour que le texte reste visible.
    // Ajoute le bloc `.add({ targets: '.ml11', opacity: 0, ... })`
    // si tu veux l'effet "Hello Goodbye" en boucle.
  } else if (ml11) {
    // Fallback : rendre le texte visible sans animation
    ml11.style.opacity = "1";
  }

  /* =========================================
     10. CUSTOM CURSOR (MICRO-INTERACTION)
  ========================================= */

  const isFinePointer = window.matchMedia("(pointer: fine)").matches;

  if (cursorDot && cursorRing && isFinePointer && !prefersReducedMotion) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    // Suivi de la souris
    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    });

    // Anneau avec inertie (lerp)
    function animateRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Agrandir l'anneau sur les éléments interactifs
    const interactiveSelectors =
      "a, button, .btn, .nav-link, .skill-card, .project-card, .detail-card, .social-links a, .tech-marquee, .magnetic, .tilt";

    document.querySelectorAll(interactiveSelectors).forEach((el) => {
      el.addEventListener("mouseenter", () =>
        cursorRing.classList.add("cursor-hover"),
      );
      el.addEventListener("mouseleave", () =>
        cursorRing.classList.remove("cursor-hover"),
      );
    });

    // Cacher le curseur custom quand on quitte la fenêtre
    document.addEventListener("mouseleave", () => {
      cursorDot.style.opacity = "0";
      cursorRing.style.opacity = "0";
    });
    document.addEventListener("mouseenter", () => {
      cursorDot.style.opacity = "1";
      cursorRing.style.opacity = "1";
    });
  }

  /* =========================================
     11. MAGNETIC BUTTONS
  ========================================= */

  if (isFinePointer && !prefersReducedMotion) {
    const magneticEls = document.querySelectorAll(".magnetic");

    magneticEls.forEach((el) => {
      const strength = 0.35; // intensité de l'attraction

      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
      });

      el.addEventListener("mouseleave", () => {
        el.style.transform = "translate(0, 0)";
      });
    });
  }

  /* =========================================
     12. TILT 3D ON PROFILE CARD
  ========================================= */

  const tiltEl = document.querySelector(".tilt");

  if (tiltEl && isFinePointer && !prefersReducedMotion) {
    const maxTilt = 12; // degrés

    tiltEl.addEventListener("mousemove", (e) => {
      const rect = tiltEl.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width; // 0 → 1
      const y = (e.clientY - rect.top) / rect.height; // 0 → 1

      const rotateY = (x - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - y) * maxTilt * 2;

      tiltEl.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    tiltEl.addEventListener("mouseleave", () => {
      tiltEl.style.transform =
        "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";
    });
  }

  /* =========================================
     13. PARALLAX LÉGER SUR LES FLOATING TAGS
  ========================================= */

  if (isFinePointer && !prefersReducedMotion) {
    const tagOne = document.querySelector(".tag-one");
    const tagTwo = document.querySelector(".tag-two");

    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;

        if (tagOne) {
          tagOne.style.transform = `translateY(${y * 0.02}px)`;
        }
        if (tagTwo) {
          tagTwo.style.transform = `translateY(${y * -0.03}px)`;
        }
      },
      { passive: true },
    );
  }
});
