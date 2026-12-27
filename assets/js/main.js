(() => {
  "use strict";

  const header = document.querySelector("[data-header]");
  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));
  const navToggle = document.querySelector("[data-nav-toggle]");
  const siteNav = document.querySelector("[data-site-nav]");

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 16);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if (navToggle && siteNav) {
    const setMenu = (open) => {
      navToggle.setAttribute("aria-expanded", String(open));
      siteNav.classList.toggle("is-open", open);
    };

    navToggle.addEventListener("click", () => {
      setMenu(navToggle.getAttribute("aria-expanded") !== "true");
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        navToggle.getAttribute("aria-expanded") === "true" &&
        !siteNav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMenu(false);
      }
    });
  }

  document.querySelectorAll("[data-print-cv]").forEach((button) => {
    button.addEventListener("click", () => window.print());
  });

  const techWall = document.querySelector("[data-tech-wall]");
  if (techWall) {
    const toggle = techWall.querySelector("[data-tech-toggle]");
    const label = techWall.querySelector("[data-tech-toggle-label]");

    if (toggle && label) {
      toggle.addEventListener("click", () => {
        const paused = techWall.classList.toggle("is-paused");
        toggle.setAttribute("aria-pressed", String(paused));
        label.textContent = paused ? toggle.dataset.labelPlay : toggle.dataset.labelPause;
      });
    }
  }

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, instance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        instance.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px 0px -8% 0px",
      threshold: 0.08,
    }
  );

  revealItems.forEach((item) => observer.observe(item));
})();
