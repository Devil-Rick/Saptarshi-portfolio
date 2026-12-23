import { Icon, resume } from "./ProfileParts";
import { routes } from "../routes";
export default function Header({
  theme,
  toggleTheme,
  menuOpen,
  setMenuOpen,
  page,
}) {
  const profile = ["about", "contact", "experience"].includes(page);
  return (
    <header>
      <div className="w">
        <nav aria-label="Main">
          <a className="lg" href="/">
            {profile ? (
              <>
                <b className="signature">
                  S<span>D</span>
                </b>
                {page !== "contact" && (
                  <div>
                    Saptarshi Dhibar
                    {page === "experience" && (
                      <small>Python & AI Engineer</small>
                    )}
                  </div>
                )}
              </>
            ) : (
              <>
                <i>SD</i>
                <span>Saptarshi Dhibar</span>
              </>
            )}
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
              {profile ? (
                <Icon name={theme === "daylight" ? "moon" : "sun"} />
              ) : (
                "◐"
              )}
            </button>
            {profile ? (
              <a className="btn cv" href={resume} download>
                Resume <Icon name={page === "experience" ? "download" : "up"} />
              </a>
            ) : (
              <a className="btn p hire" href="/contact/">
                {"Hire me"}
              </a>
            )}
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
