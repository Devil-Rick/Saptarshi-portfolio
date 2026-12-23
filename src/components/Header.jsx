export default function Header({
  theme,
  toggleTheme,
  menuOpen,
  setMenuOpen,
  page,
}) {
  return (
    <header>
      <div className="w">
        <nav aria-label="Main">
          <a className="lg" href="#home">
            <i>{"SD"}</i>
            <span>{"Saptarshi Dhibar"}</span>
          </a>
          <ul className={"nl" + (menuOpen ? " open" : "")} id="nl">
            <li className="ind" aria-hidden="true"></li>
            <li>
              <a className="nk" href="#home">
                {"Home"}
              </a>
            </li>
            <li>
              <a className="nk" href="#work">
                {"Projects"}
              </a>
            </li>
            <li>
              <a className="nk" href="#lab">AI Lab</a>
            </li><li>
              <a className="nk" href="#about">
                {"About"}
              </a>
            </li>
            <li>
              <a className="nk" href="#experience">
                {"Experience"}
              </a>
            </li>
            <li>
              <a className="nk" href="#contact">
                {"Contact"}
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
              {"◐"}
            </button>
            <a className="btn p hire" href="#contact">
              {"Hire me"}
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
