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

  const visitCounter = document.querySelector("[data-visit-counter]");
  if (visitCounter) {
    const digits = visitCounter.querySelector("[data-visit-digits]");
    const liveText = visitCounter.querySelector("[data-visit-text]");
    const label = visitCounter.dataset.visitLabel || "Visits";
    const locale = document.documentElement.lang || "en";

    const renderVisits = (value) => {
      const count = Number.isFinite(Number(value))
        ? Math.max(0, Math.floor(Number(value)))
        : 0;
      if (digits) {
        digits.textContent = "";
        String(count)
          .padStart(6, "0")
          .split("")
          .forEach((digit) => {
            const cell = document.createElement("span");
            cell.className = "visit-digit";
            cell.textContent = digit;
            digits.append(cell);
          });
      }
      if (liveText) {
        liveText.textContent = `${label}: ${count.toLocaleString(locale)}`;
      }
    };

    let counted = false;
    try {
      counted = window.sessionStorage.getItem("gb-visit-counted") === "1";
    } catch (error) {
      counted = false;
    }

    const request = {
      headers: { Accept: "application/json" },
      cache: "no-store",
    };
    if (!counted) request.method = "POST";

    fetch("/api/visits", request)
      .then((response) => {
        if (!response.ok) throw new Error(`visits: ${response.status}`);
        return response.json();
      })
      .then((data) => {
        renderVisits(data.visits);
        if (!counted) {
          try {
            window.sessionStorage.setItem("gb-visit-counted", "1");
          } catch (error) {
            // Private mode or storage disabled: the counter still works per load.
          }
        }
      })
      .catch(() => {
        visitCounter.classList.add("is-unavailable");
        if (liveText) liveText.textContent = `${label}: unavailable`;
      });
  }

  document.querySelectorAll("[data-copy-link]").forEach((button) => {
    button.hidden = false;
    const labelNode = button.querySelector("[data-copy-label]");
    const statusNode = button.querySelector("[data-copy-status]");
    const original = button.dataset.copyLabel || (labelNode && labelNode.textContent) || "Copy link";
    const copied = button.dataset.copiedLabel || "Link copied";
    let resetTimer;

    const showCopied = () => {
      button.classList.add("is-copied");
      if (labelNode) labelNode.textContent = copied;
      if (statusNode) statusNode.textContent = copied;
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        button.classList.remove("is-copied");
        if (labelNode) labelNode.textContent = original;
        if (statusNode) statusNode.textContent = "";
      }, 2200);
    };

    const fallbackCopy = () => {
      const area = document.createElement("textarea");
      area.value = window.location.href;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.append(area);
      area.select();
      const copiedOk = document.execCommand("copy");
      area.remove();
      if (!copiedOk) throw new Error("copy command failed");
    };

    button.addEventListener("click", () => {
      const copyPromise =
        navigator.clipboard && window.isSecureContext
          ? navigator.clipboard.writeText(window.location.href)
          : Promise.reject(new Error("clipboard unavailable"));
      copyPromise.then(showCopied).catch(() => {
        try {
          fallbackCopy();
          showCopied();
        } catch (error) {
          if (statusNode) statusNode.textContent = "Copy failed";
        }
      });
    });
  });

  const nativeShare = document.querySelector("[data-native-share]");
  if (nativeShare && typeof navigator.share === "function") {
    nativeShare.hidden = false;
    nativeShare.addEventListener("click", () => {
      navigator
        .share({
          title: document.title,
          text: nativeShare.dataset.shareText || document.title,
          url: window.location.href,
        })
        .catch(() => {});
    });
  }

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
