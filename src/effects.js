import { useLayoutEffect } from "react";

// Visual-only DOM effects. React owns pages, project data and interactive state.
export function useVisualEffects(page) {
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
    const scroll = () => {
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
    const cursor = document.querySelector(".cur"),
      dot = document.querySelector(".cdot"),
      glow = document.querySelector(".cg");
    if (fine && !reduce) {
      let mx = innerWidth / 2,
        my = innerHeight / 2,
        rx = mx,
        ry = my,
        lastTime = 0,
        following = false;
      on(window, "pointermove", (event) => {
        if (event.pointerType === "touch") return;
        if (!following) {
          following = true;
          frame(tick);
        }
        mx = event.clientX;
        my = event.clientY;
        cursor.classList.add("on");
        dot.classList.add("on");
        dot.style.transform = `translate(${mx}px,${my}px)`;
        const target = event.target.closest?.("a,button,label,.card");
        cursor.classList.toggle("hv", !!target?.matches("a,button,label"));
        cursor.classList.toggle("cd", !!target?.matches(".card"));
        const inHeader = !!event.target.closest?.("header,.mdl");
        cursor.classList.toggle("nv", inHeader);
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
      on(window, "pointerdown", () => cursor.classList.add("dn"));
      on(window, "pointerup", () => cursor.classList.remove("dn"));
      on(document.documentElement, "pointerleave", () => {
        cursor.classList.remove("on");
        dot.classList.remove("on");
      });
      const tick = () => {
        rx += (mx - rx) * 0.16;
        ry += (my - ry) * 0.16;
        cursor.style.transform = `translate(${rx}px,${ry}px)`;
        glow.style.setProperty("--gx", `${rx}px`);
        glow.style.setProperty("--gy", `${ry}px`);
        following = Math.abs(rx - mx) + Math.abs(ry - my) > 0.1;
        if (following) frame(tick);
      };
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
      cursor.classList.remove("on", "dn");
      dot.classList.remove("on");
    };
  }, [page]);
}
