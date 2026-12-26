import { useLayoutEffect } from "react";

// Visual-only DOM effects. React owns pages, project data and interactive state.
export function useVisualEffects(page) {
  useLayoutEffect(trackCursor, []);
  useLayoutEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
    const controller = new AbortController();
    const frames = new Set(),
      timers = new Set(),
      particles = new Set();
    let disposed = false;
    const on = (target, event, handler, options = {}) =>
      target.addEventListener(event, handler, {
        ...options,
        signal: controller.signal,
      });
    const frame = (fn) => {
      if (disposed) return;
      const id = requestAnimationFrame((time) => {
        frames.delete(id);
        fn(time);
      });
      frames.add(id);
    };
    const header = document.querySelector("header");
    const nav = document.getElementById("nl");
    const indicator = nav.querySelector(".ind");
    const moveNav = (link = nav.querySelector("a.on")) => {
      if (!link || disposed) return;
      const li = link.parentElement;
      indicator.style.width = `${li.offsetWidth}px`;
      indicator.style.transform = `translateX(${li.offsetLeft}px)`;
      indicator.style.opacity = "1";
    };
    const measure = () => {
      document.documentElement.style.setProperty(
        "--hh",
        `${header.offsetHeight}px`,
      );
      moveNav();
      if (hero && innerWidth <= 768) {
        scene.style.setProperty(
          "--orbit-end",
          hero.offsetTop + hero.offsetHeight + "px",
        );
      }
    };
    on(nav, "pointerover", (event) => {
      const a = event.target.closest("a");
      if (a) moveNav(a);
    });
    on(nav, "pointerleave", () => moveNav());
    on(nav, "focusin", (event) => {
      const a = event.target.closest("a");
      if (a) moveNav(a);
    });
    on(nav, "focusout", () => moveNav());
    const resize = new ResizeObserver(measure);
    resize.observe(header);
    resize.observe(nav);
    document.fonts?.ready.then(() => {
      if (!disposed) measure();
    });
    frame(measure);
    const scene = document.querySelector(".environment");
    const hero = document.querySelector(".orbit");
    if (hero) resize.observe(hero);
    const scroll = () => {
      if (hero)
        scene.classList.toggle("dimmed", scrollY > hero.offsetHeight * 0.48);
      header.classList.toggle("sc", scrollY > 24);
      if (!CSS.supports("animation-timeline:scroll()")) {
        const range = document.documentElement.scrollHeight - innerHeight;
        document.querySelector(".bar").style.transform =
          `scaleX(${range > 0 ? scrollY / range : 0})`;
      }
    };
    on(window, "scroll", scroll, { passive: true });
    scroll();
    on(document, "pointermove", (event) => {
      const card = event.target.closest?.(".card");
      if (card && fine && !reduce) {
        const rect = card.getBoundingClientRect();
        if (card.classList.contains("pc")) {
          card.style.setProperty(
            "--tilt",
            ((event.clientX - rect.left) / rect.width - 0.5) * 5 + "deg",
          );
          card.style.setProperty(
            "--pitch",
            (0.5 - (event.clientY - rect.top) / rect.height) * 4 + "deg",
          );
        }
        card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        card.style.setProperty("--my", `${event.clientY - rect.top}px`);
      }
    });
    const counter = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          counter.unobserve(entry.target);
          const target = entry.target;
          const original = target.dataset.original || target.textContent;
          target.dataset.original = original;
          const match = /^([\d.,]+)(.*)$/.exec(original.trim());
          if (!match || reduce) return;
          const end = Number(match[1].replaceAll(",", ""));
          const decimals = (match[1].split(".")[1] || "").length;
          let start;
          const tick = (time) => {
            start ??= time;
            const progress = Math.min((time - start) / 1300, 1);
            let value = (end * (1 - (1 - progress) ** 3)).toFixed(decimals);
            if (match[1].includes(","))
              value = Number(value).toLocaleString("en-US");
            target.textContent = value + match[2];
            if (progress < 1) frame(tick);
          };
          frame(tick);
        }),
      { threshold: 0.6 },
    );
    document.querySelectorAll(".sbar b").forEach((b) => counter.observe(b));

    const marquee = document.querySelector(".mq");
    let lastY = scrollY,
      skew = 0;
    if (marquee && !reduce) {
      let scrolling = false;
      const tick = () => {
        const delta = scrollY - lastY;
        lastY = scrollY;
        skew += (Math.max(-12, Math.min(12, delta * -0.35)) - skew) * 0.12;
        marquee.style.transform = `skewX(${skew.toFixed(2)}deg)`;
        scrolling = Math.abs(skew) > 0.01;
        if (scrolling) frame(tick);
      };
      on(
        window,
        "scroll",
        () => {
          if (!scrolling) {
            scrolling = true;
            frame(tick);
          }
        },
        { passive: true },
      );
    }
    if (fine && !reduce) {
      let lastTime = 0;
      on(window, "pointermove", (event) => {
        if (event.pointerType === "touch") return;
        const { clientX: mx, clientY: my } = event;
        if (hero) {
          for (const node of [hero, scene]) {
            node.style.setProperty("--x", (mx / innerWidth - 0.5) * 10 + "px");
            node.style.setProperty("--y", (my / innerHeight - 0.5) * 8 + "px");
          }
        }
        const inHeader = !!event.target.closest?.("header,.mdl");
        const now = performance.now();
        if (!inHeader && now - lastTime > 50) {
          lastTime = now;
          const particle = document.createElement("i");
          particle.className = "sp";
          particle.setAttribute("aria-hidden", "true");
          particle.style.left = `${mx}px`;
          particle.style.top = `${my}px`;
          particle.style.setProperty(
            "--c",
            Math.random() > 0.5 ? "var(--blue)" : "var(--gold)",
          );
          particle.style.setProperty("--dx", `${Math.random() * 30 - 15}px`);
          document.body.append(particle);
          particles.add(particle);
          const timer = setTimeout(() => {
            particle.remove();
            particles.delete(particle);
            timers.delete(timer);
          }, 800);
          timers.add(timer);
        }
        const button = !inHeader && event.target.closest?.(".btn");
        if (button) {
          const r = button.getBoundingClientRect();
          button.style.transform = `translate(${Math.max(-5, Math.min(5, (mx - r.left - r.width / 2) * 0.2))}px,${Math.max(-5, Math.min(5, (my - r.top - r.height / 2) * 0.3))}px)`;
        }
      });
      on(window, "pointerout", (event) => {
        const button = event.target.closest?.(".btn");
        if (button) button.style.transform = "";
      });
    }
    return () => {
      disposed = true;
      controller.abort();
      resize.disconnect();
      counter.disconnect();
      frames.forEach(cancelAnimationFrame);
      timers.forEach(clearTimeout);
      particles.forEach((p) => p.remove());
      document.querySelectorAll(".sbar b[data-original]").forEach((b) => {
        b.textContent = b.dataset.original;
      });
    };
  }, [page]);
}

// The shell survives route changes. Keep a single viewport tracker for its lifetime.
function trackCursor() {
  const ring = document.querySelector(".cur");
  const dot = document.querySelector(".cdot");
  const glow = document.querySelector(".cg");
  const enabled = matchMedia(
    "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
  );
  const controller = new AbortController();
  const listen = (node, type, fn, capture = false) =>
    node.addEventListener(type, fn, {
      signal: controller.signal,
      capture,
      passive: true,
    });
  let x,
    y,
    rx,
    ry,
    frame = null,
    refresh = false;

  function hover(target) {
    ring.classList.toggle(
      "cursor--interactive",
      !!target?.closest("a,button,label,input,select,textarea,summary"),
    );
    ring.classList.toggle("cursor--card", !!target?.closest(".card"));
    ring.classList.toggle(
      "cursor--navigation",
      !!target?.closest("header,.mdl"),
    );
  }
  function hide() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    refresh = false;
    x = undefined;
    hover(null);
    ring.classList.remove("cursor--visible", "cursor--pressed");
  }
  function placeRing() {
    ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
    glow.style.setProperty("--gx", rx + "px");
    glow.style.setProperty("--gy", ry + "px");
  }
  function schedule() {
    if (frame === null) frame = requestAnimationFrame(tick);
  }
  function tick() {
    frame = null;
    if (refresh) {
      refresh = false;
      hover(document.elementFromPoint(x, y));
    }
    const remaining = Math.hypot(x - rx, y - ry) > 0.25;
    rx = remaining ? rx + (x - rx) * 0.38 : x;
    ry = remaining ? ry + (y - ry) * 0.38 : y;
    placeRing();
    if (remaining) schedule();
  }
  function move(event) {
    if (!enabled.matches || event.pointerType === "touch") return hide();
    const first = x === undefined;
    x = event.clientX;
    y = event.clientY;
    dot.style.transform = `translate3d(${x}px,${y}px,0)`;
    // Cap lag synchronously, including when multiple moves arrive in one frame.
    const distance = first ? 0 : Math.hypot(x - rx, y - ry);
    if (first || distance > 12) {
      rx = first ? x : x + ((rx - x) * 12) / distance;
      ry = first ? y : y + ((ry - y) * 12) / distance;
      placeRing();
    }
    hover(event.target);
    ring.classList.add("cursor--visible");
    if (distance) schedule();
  }
  function updateTarget() {
    if (x === undefined) return;
    if (x >= innerWidth || y >= innerHeight) return hide();
    refresh = true;
    schedule();
  }
  listen(document.documentElement, "pointerenter", move);
  listen(document.documentElement, "pointerleave", hide);
  listen(window, "pointermove", move);
  listen(window, "pointerdown", (event) => {
    move(event);
    if (x !== undefined) ring.classList.add("cursor--pressed");
  });
  listen(window, "pointerup", () => ring.classList.remove("cursor--pressed"));
  listen(window, "pointercancel", hide);
  listen(window, "blur", hide);
  listen(document, "visibilitychange", hide);
  listen(enabled, "change", () => {
    // A move can arrive before the queued media change notification.
    if (!enabled.matches) hide();
  });
  listen(window, "scroll", updateTarget, true);
  listen(window, "resize", updateTarget);
  // Hit-test after a filter, modal or page replaces the stationary pointer's target.
  const changes = new MutationObserver((records) => {
    // Counter text updates cannot replace a hover target.
    if (records.some(({ target }) => !target.matches(".sbar b")))
      updateTarget();
  });
  changes.observe(document.querySelector(".shell"), {
    childList: true,
    subtree: true,
  });
  return () => {
    changes.disconnect();
    controller.abort();
    hide();
  };
}
