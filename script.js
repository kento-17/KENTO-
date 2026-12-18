(function () {
  "use strict";

  // Vercel Web Analytics registra la visita automáticamente al cargar.
  const analyticsPath = "/_vercel/insights/script.js";
  if (location.origin === "https://kento17.vercel.app" &&
      !document.querySelector(`script[src="${analyticsPath}"]`)) {
    window.va = window.va || function () {
      (window.vaq = window.vaq || []).push(arguments);
    };
    const analytics = document.createElement("script");
    analytics.src = analyticsPath;
    analytics.defer = true;
    document.head.append(analytics);
  }

  const root = document.documentElement;
  const filters = document.querySelector(".shirt-filters");
  if (filters) {
    const collections = filters.parentElement.querySelectorAll("[data-collection]");
    const addFilter = (label, selected) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.setAttribute("aria-pressed", String(!selected));
      button.addEventListener("click", () => {
        if (button.getAttribute("aria-pressed") === "true") return;
        for (const option of filters.children) {
          option.setAttribute("aria-pressed", String(option === button));
        }
        for (const section of collections) {
          section.hidden = Boolean(selected && section !== selected);
          if (!section.hidden && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            section.animate?.([{ opacity: 0.45 }, { opacity: 1 }], 280);
          }
        }
      });
      filters.append(button);
    };
    addFilter("Todas");
    collections.forEach((section) => addFilter(section.dataset.collection, section));
    filters.hidden = false;
  }

  const viewer = document.querySelector(".shirt-viewer");
  if (viewer && typeof viewer.showModal === "function") {
    const preview = new Image();
    document.querySelectorAll(".shirt-card, .studio-view").forEach((card) => {
      card.setAttribute("aria-haspopup", "dialog");
      card.addEventListener("click", (event) => {
        if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const image = card.querySelector("img");
        preview.alt = image.alt;
        preview.src = image.src;
        viewer.append(preview);
        viewer.showModal();
        event.preventDefault();
      });
    });
    viewer.addEventListener("click", (event) => {
      if (event.target !== preview) viewer.close();
    });
  }

  const body = document.body;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // WHITE IGNITION: una vuelta por perímetro, con una estela fija de 36 px.
  const frame = document.querySelector(".frame-line");
  if (frame) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    const segments = [];
    for (let i = 9; i > 0; i--) {
      const rect = document.createElementNS(ns, "rect");
      rect.setAttribute("x", "1");
      rect.setAttribute("y", "1");
      rect.setAttribute("rx", "10");
      rect.style.setProperty("--trail", i * 4 + "px");
      rect.style.opacity = ((10 - i) / 9) ** 1.5;
      segments.push(rect);
      svg.append(rect);
    }

    const resize = () => {
      const { width, height } = frame.getBoundingClientRect();
      if (width <= 2 || height <= 2) return;
      for (const rect of segments) {
        rect.setAttribute("width", width - 2);
        rect.setAttribute("height", height - 2);
      }
      svg.style.setProperty("--perimeter", segments[0].getTotalLength() + "px");
    };

    frame.append(svg);
    const resizeSafely = () => {
      try {
        resize();
      } catch {
        svg.remove();
      }
    };
    resizeSafely();
    try {
      const observer = new ResizeObserver(resizeSafely);
      observer.observe(frame);
    } catch {
      window.addEventListener("resize", resizeSafely);
      window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener?.("change", resizeSafely);
    }
  }

  /* --------------------------------------------------------------------------
     1. Menú móvil accesible
     -------------------------------------------------------------------------- */
  const toggle = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-nav]");
  const main = document.querySelector("main");
  const footer = document.querySelector("footer");
  const mobileMq = window.matchMedia("(max-width: 760px)");

  const setMenuState = (open, restoreFocus = false) => {
    body.classList.toggle("is-open", open);

    if (toggle) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    }

    if ("inert" in HTMLElement.prototype) {
      if (main) main.inert = open;
      if (footer) footer.inert = open;
    }

    if (open && nav) {
      const firstLink = nav.querySelector("a");
      if (firstLink) firstLink.focus();
    } else if (!open && restoreFocus && toggle) {
      toggle.focus();
    }
  };

  if (toggle && nav) {
    const navLinks = Array.from(nav.querySelectorAll("a"));

    toggle.addEventListener("click", () => {
      const nextOpen = !body.classList.contains("is-open");
      setMenuState(nextOpen, !nextOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("keydown", (event) => {
      if (!body.classList.contains("is-open")) return;

      if (event.key === "Escape") {
        event.preventDefault();
        setMenuState(false, true);
        return;
      }

      if (event.key === "Tab" && mobileMq.matches) {
        const focusables = [toggle, ...navLinks];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    mobileMq.addEventListener?.("change", (event) => {
      if (!event.matches && body.classList.contains("is-open")) {
        setMenuState(false);
      }
    });
    body.classList.add("menu-ready");
  }

  /* --------------------------------------------------------------------------
     2. Revelado progresivo de secciones
     -------------------------------------------------------------------------- */
  const revealNodes = document.querySelectorAll("[data-reveal]");

  if (revealNodes.length && !reduceMotion && "IntersectionObserver" in window) {
    let observer;
    try {
      observer = new IntersectionObserver(
        (entries, current) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              current.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
      );

      revealNodes.forEach((node) => observer.observe(node));
    } catch {
      observer?.disconnect?.();
    }
  }

  /* --------------------------------------------------------------------------
     3. Indicador de progreso de lectura (divisiones)
     -------------------------------------------------------------------------- */
  const progressBar = document.querySelector(".scroll-progress");

  if (progressBar) {
    let ticking = false;

    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      root.style.setProperty("--scroll-progress", ratio.toFixed(4));
      ticking = false;
    };

    updateProgress();
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateProgress);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  /* --------------------------------------------------------------------------
     4. Microinteracción metálica reactiva al puntero
     -------------------------------------------------------------------------- */
  if (canHover && !reduceMotion) {
    const reactiveNodes = document.querySelectorAll(".portal");

    reactiveNodes.forEach((el) => {
      el.addEventListener("pointermove", (event) => {
        const rect = el.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        el.style.setProperty("--mx", `${x.toFixed(1)}%`);
        el.style.setProperty("--my", `${y.toFixed(1)}%`);
      });
    });
  }

  /* --------------------------------------------------------------------------
     5. Transición suave entre páginas internas (con soporte bfcache)
     -------------------------------------------------------------------------- */
  window.addEventListener("pageshow", () => {
    body.classList.remove("is-leaving");
  });

  if (!reduceMotion) {
    document.addEventListener("click", (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const link = event.target.closest("a[href]");
      if (!link) return;

      if (link.target && link.target !== "_self") return;
      if (link.hasAttribute("download")) return;

      const rawHref = link.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#")) return;

      const destination = new URL(link.href, window.location.href);
      if (destination.origin !== window.location.origin) return;
      if (destination.href === window.location.href) return;

      event.preventDefault();
      body.classList.add("is-leaving");

      window.setTimeout(() => {
        window.location.href = destination.href;
      }, 180);
    });
  }
})();
