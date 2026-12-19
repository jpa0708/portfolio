/* ==========================================================================
   John Paul R. Abrea — Portfolio interactions
   Small, dependency-free enhancements: mobile navigation, active section
   highlighting, scroll reveals, header state, and the footer year.
   ========================================================================== */
(() => {
  "use strict";

  const doc = document;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const supportsObserver = "IntersectionObserver" in window;

  /* ------------------------------------------------------------------------
     Footer year
     ------------------------------------------------------------------------ */
  const yearEl = doc.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Header background on scroll
     ------------------------------------------------------------------------ */
  const header = doc.getElementById("site-header");

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 16);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ------------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------------ */
  const nav = doc.getElementById("primary-nav");
  const navToggle = doc.querySelector(".nav-toggle");
  const mobileQuery = window.matchMedia("(max-width: 860px)");

  const closeMenu = (returnFocus = false) => {
    if (!nav || !navToggle) return;
    const wasOpen = nav.classList.contains("is-open");

    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    if (header) header.classList.remove("menu-open");

    if (returnFocus && wasOpen) {
      navToggle.focus();
    }
  };

  const openMenu = () => {
    if (!nav || !navToggle) return;

    nav.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    if (header) header.classList.add("menu-open");
  };

  if (nav && navToggle) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => closeMenu());
    });

    doc.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeMenu(true);
      }
    });

    doc.addEventListener("click", (event) => {
      if (!nav.classList.contains("is-open")) return;
      if (!nav.contains(event.target) && !navToggle.contains(event.target)) {
        closeMenu();
      }
    });

    const handleBreakpointChange = (event) => {
      if (!event.matches) closeMenu();
    };

    if (typeof mobileQuery.addEventListener === "function") {
      mobileQuery.addEventListener("change", handleBreakpointChange);
    } else if (typeof mobileQuery.addListener === "function") {
      mobileQuery.addListener(handleBreakpointChange);
    }
  }

  /* ------------------------------------------------------------------------
     Active navigation link
     A thin horizontal band near the middle of the viewport decides which
     section is "current" as the visitor scrolls.
     ------------------------------------------------------------------------ */
  const navLinks = nav ? Array.from(nav.querySelectorAll(".nav-link")) : [];
  const observedSections = navLinks
    .map((link) => {
      const href = link.getAttribute("href") || "";
      return href.charAt(0) === "#" ? doc.querySelector(href) : null;
    })
    .filter(Boolean);

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const isActive = id !== null && link.getAttribute("href") === "#" + id;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  if (supportsObserver && observedSections.length > 0) {
    const visibleSections = new Set();

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.add(entry.target.id);
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        const active = observedSections
          .filter((section) => visibleSections.has(section.id))
          .pop();

        setActiveLink(active ? active.id : null);
      },
      { rootMargin: "-38% 0px -55% 0px", threshold: 0 }
    );

    observedSections.forEach((section) => navObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     Reveal on scroll
     Content is only hidden when JavaScript is available (see the inline
     "js" class in index.html), so the page stays readable without JS.
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(doc.querySelectorAll(".reveal"));
  const revealAll = () => {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  };

  if (revealEls.length > 0) {
    if (reduceMotion.matches || !supportsObserver) {
      revealAll();
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
      );

      revealEls.forEach((el) => revealObserver.observe(el));

      // Failsafe: if nothing was revealed shortly after load, show everything.
      window.setTimeout(() => {
        const anyRevealed = revealEls.some((el) => el.classList.contains("is-visible"));
        if (!anyRevealed) {
          revealObserver.disconnect();
          revealAll();
        }
      }, 1600);

      const handleMotionPreference = (event) => {
        if (event.matches) {
          revealObserver.disconnect();
          revealAll();
        }
      };

      if (typeof reduceMotion.addEventListener === "function") {
        reduceMotion.addEventListener("change", handleMotionPreference);
      } else if (typeof reduceMotion.addListener === "function") {
        reduceMotion.addListener(handleMotionPreference);
      }
    }
  }
})();
