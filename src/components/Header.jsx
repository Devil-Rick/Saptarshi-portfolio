import { Icon, resume } from "./ProfileParts";
import { routes } from "../routes";
export default function Header({
  theme,
  toggleTheme,
  menuOpen,
  setMenuOpen,
  page,
}) {
  return (
    <header
      onBlur={(event) => {
        if (
          menuOpen &&
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          setMenuOpen(false);
      }}
    >
      <div className="w">
        <nav aria-label="Main">
          <a className="lg" href="/" aria-label="Saptarshi Dhibar home">
            <img src="/logo-monogram.svg" alt="" width="46" height="39" />
            <span>Saptarshi Dhibar</span>
          </a>
          <ul className={"nl" + (menuOpen ? " open" : "")} id="nl">
            <li className="ind" aria-hidden="true"></li>
            {Object.entries(routes).map(([key, [path, label]]) => (
              <li key={key}>
                <a
                  className={"nk" + (page === key ? " on" : "")}
                  aria-current={page === key ? "page" : undefined}
                  href={path}
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="mobile-resume">
              <a
                className="nk"
                href={resume}
                download
                onClick={() => setMenuOpen(false)}
              >
                Resume <Icon name="download" />
              </a>
            </li>
          </ul>
          <div className="rt">
            <button
              className="tgl"
              id="tgl"
              onClick={toggleTheme}
              aria-pressed={theme === "daylight"}
              aria-label="Switch between dark and light mode"
              title="Dark / light"
            >
              <Icon name={theme === "daylight" ? "moon" : "sun"} />
            </button>
            <a className="btn cv" href={resume} download>
              Resume <Icon name="download" />
            </a>
            <button
              className={"mb" + (menuOpen ? " on" : "")}
              id="mb"
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-controls="nl"
            >
              <i></i>
              <i></i>
              <i></i>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
