(function () {
  "use strict";

  const root = document.documentElement;
  const viewer = document.querySelector(".shirt-viewer");
  if (viewer) {
    const preview = new Image();
    document.querySelectorAll(".shirt-card, .studio-view").forEach((card) => {
      card.addEventListener("click", () => {
        const image = card.querySelector("img");
        preview.alt = image.alt;
        preview.src = image.src;
        viewer.append(preview);
        viewer.showModal();
      });
    });
    viewer.addEventListener("click", (event) => {
      if (event.target !== preview) viewer.close();
    });
  }

  const body = document.body;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // WHITE IGNITION: separación fija para que la estela conserve su longitud al girar.
  const frame = document.querySelector(".frame-line");
  if (frame) {
    const length = 34;
    for (let distance = 0; distance < length; distance += 2) {
      const segment = document.createElement("span");
      segment.style.setProperty("--trail", distance + "px");
      segment.style.opacity = (1 - distance / length) ** 1.5;
      frame.append(segment);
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

    mobileMq.addEventListener("change", (event) => {
      if (!event.matches && body.classList.contains("is-open")) {
        setMenuState(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     2. Revelado progresivo de secciones
     -------------------------------------------------------------------------- */
  const revealNodes = document.querySelectorAll("[data-reveal]");

  if (revealNodes.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealNodes.forEach((node) => node.classList.add("is-in"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
      );

      revealNodes.forEach((node) => observer.observe(node));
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
