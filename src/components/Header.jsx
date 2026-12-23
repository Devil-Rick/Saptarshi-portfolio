import { useEffect, useRef, useState } from "react";
import { Sun, Moon, Menu, X, Download } from "lucide-react";
const links = {
  home: "Home",
  projects: "Projects",
  lab: "AI Lab",
  experience: "Experience",
  about: "About",
  contact: "Contact",
};
export function Resume({ short = false }) {
  return (
    <a className="btn resume" href="/Saptarshi_Dhibar_Resume.pdf" download>
      <Download />
      {short ? "Resume" : "Download resume"}
    </a>
  );
}
export default function Header() {
  const [light, setLight] = useState(false),
    [open, setOpen] = useState(false),
    [active, setActive] = useState("home");
  const toggle = useRef(),
    nav = useRef();
  useEffect(() => {
    setLight(document.documentElement.dataset.pal === "daylight");
    const track = () => {
      const last = Object.keys(links)
        .filter(
          (id) =>
            document.getElementById(id).getBoundingClientRect().top <
            innerHeight * 0.35,
        )
        .pop();
      setActive(
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2
          ? "contact"
          : last || "home",
      );
    };
    const resize = () => {
      track();
      if (innerWidth > 900) setOpen(false);
    };
    track();
    window.addEventListener("scroll", track);
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", resize);
    };
  }, []);
  useEffect(() => {
    if (open) nav.current.querySelector("a").focus();
  }, [open]);
  function theme() {
    const pal = light ? "graphite" : "daylight";
    document.documentElement.dataset.pal = pal;
    setLight(!light);
    try {
      localStorage.setItem("pal", pal);
    } catch {}
  }
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current.focus();
        }
      }}
    >
      <a
        href="#home"
        className="logo"
        aria-label="SD. Saptarshi Dhibar home"
        onClick={() => setOpen(false)}
      >
        SD<span>.</span>
      </a>
      <button
        className="menu"
        ref={toggle}
        aria-label="Navigation menu"
        aria-controls="navigation"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav id="navigation" ref={nav} className={open ? "open" : ""}>
        {Object.entries(links).map(([id, name]) => (
          <a
            href={"#" + id}
            key={id}
            aria-current={id === active ? "location" : undefined}
            onClick={() => {
              setOpen(false);
              document.getElementById(id).focus({ preventScroll: true });
            }}
          >
            {name}
          </a>
        ))}
      </nav>
      <button
        className="theme"
        onClick={theme}
        aria-label={"Switch to " + (light ? "dark" : "light") + " theme"}
      >
        {light ? <Moon /> : <Sun />}
      </button>
      <Resume short />
    </header>
  );
}
