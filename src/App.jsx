import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { PageEntrance } from "./components/PageEntrance";
import PortfolioEntrance from "./components/PortfolioEntrance";
import Environment from "./components/Environment";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProjectModal from "./components/ProjectModal";
import Home from "./pages/Home";
import Work from "./pages/Work";
import About from "./pages/About";
import Experience from "./pages/Experience";
import Contact from "./pages/Contact";
import { useVisualEffects } from "./effects";

const pages = {
  home: Home,
  work: Work,
  about: About,
  experience: Experience,
  contact: Contact,
};
import { byPath, current, syncMetadata } from "./routes";
const readTheme = () => {
  try {
    const saved = localStorage.getItem("pal");
    if (saved) return saved === "daylight" ? "daylight" : "graphite";
  } catch {}
  return "graphite";
};

export default function App({ initialPage = "home" }) {
  const [page, setPage] = useState(initialPage);
  const [theme, setTheme] = useState("graphite");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selection, setSelection] = useState(null);
  useVisualEffects(page);
  useEffect(() => {
    if (menuOpen) document.querySelector("#nl a")?.focus();
  }, [menuOpen]);
  useEffect(() => {
    setTheme(readTheme());
    setPage(current());
    const change = () => {
      setSelection(null);
      setMenuOpen(false);
      const update = () => setPage(current());
      if (
        document.startViewTransition &&
        !matchMedia("(prefers-reduced-motion:reduce)").matches
      ) {
        const transition = document.startViewTransition(() =>
          flushSync(update),
        );
        // Rapid navigation can legitimately skip an in-progress animation.
        transition.ready.catch(() => {});
      } else update();
    };
    const closeMenu = (event) => {
      if (
        event.key === "Escape" &&
        document.getElementById("mb").getAttribute("aria-expanded") === "true"
      ) {
        setMenuOpen(false);
        document.getElementById("mb")?.focus();
      }
    };
    const click = (event) => {
      if (!event.target.closest("header")) setMenuOpen(false);
      const a = event.target.closest("a[href]");
      if (
        !a ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey ||
        a.origin !== location.origin ||
        a.hash ||
        !byPath[a.pathname]
      )
        return;
      event.preventDefault();
      if (a.href !== location.href) history.pushState(null, "", a.href);
      change();
      document.getElementById("main-content").focus({ preventScroll: true });
    };
    const resize = () => {
      if (!document.getElementById("mb")?.getClientRects().length)
        setMenuOpen(false);
    };
    window.addEventListener("popstate", change);
    window.addEventListener("resize", resize);
    document.addEventListener("keydown", closeMenu);
    document.addEventListener("click", click);
    return () => {
      window.removeEventListener("popstate", change);
      window.removeEventListener("resize", resize);
      document.removeEventListener("keydown", closeMenu);
      document.removeEventListener("click", click);
    };
  }, []);
  useEffect(() => {
    document.documentElement.dataset.pal = theme;
  }, [theme]);
  useEffect(() => {
    syncMetadata(page);
    window.scrollTo(0, 0);
  }, [page]);
  const onOpen = (indices, index) =>
    setSelection({
      indices: page === "home" ? [index] : indices,
      position: page === "home" ? 0 : indices.indexOf(index),
    });
  const onSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.querySelector("#n").value.trim();
    const email = form.querySelector("#e").value.trim();
    const message = form.querySelector("#m").value.trim();
    const note = form.querySelector("#note");
    if (!name || !message) {
      note.textContent = "Please enter your name and a message.";
      return;
    }
    const topic = form.elements.namedItem("t")?.value || "";
    note.textContent = "Opening your email app to send this message.";
    window.location.href = `mailto:saptarshidhibar422@gmail.com?subject=${encodeURIComponent(`${topic} – ${name}`)}&body=${encodeURIComponent(`${message}\n\n${name}\n${email}`)}`;
  };
  const Page = pages[page];
  const profile = ["about", "contact", "experience"].includes(page);
  return (
    <div className={"shell " + (profile ? "folio " : "") + page}>
      <PortfolioEntrance page={page} />
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("main-content").focus();
        }}
      >
        Skip to content
      </a>
      <Environment key={page} page={page} />
      <div className="cg" aria-hidden="true" />
      <div className="cursor-layer" aria-hidden="true">
        <div className="cur">
          <span />
        </div>
        <div className="cdot">
          <span />
        </div>
      </div>
      <div className="bar" aria-hidden="true" />
      <Header
        page={page}
        theme={theme}
        toggleTheme={() => {
          const next = theme === "daylight" ? "graphite" : "daylight";
          setTheme(next);
          try {
            localStorage.setItem("pal", next);
          } catch {}
        }}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />
      <PageEntrance page={page}>
        <Page onOpen={onOpen} onSubmit={onSubmit} />
      </PageEntrance>
      {selection && (
        <ProjectModal
          selection={selection}
          setSelection={setSelection}
          onClose={() => setSelection(null)}
        />
      )}
      <Footer page={page} />
    </div>
  );
}
