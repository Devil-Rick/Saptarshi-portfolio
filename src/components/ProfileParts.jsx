import { routes } from "../routes";

export const resume = "/Saptarshi_Dhibar_Resume.pdf";
export const channels = [
  ["Email", "mailto:saptarshidhibar422@gmail.com", "mail"],
  [
    "LinkedIn",
    "https://www.linkedin.com/in/saptarshi-dhibar-28a182328/",
    "linkedin",
  ],
  ["GitHub", "https://github.com/Devil-Rick", "github"],
  ["Resume", resume, "document"],
];
const paths = {
  mail: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="m3 7 9 7 9-7" />
    </>
  ),
  linkedin: (
    <path
      fill="currentColor"
      stroke="none"
      d="M2 8h4v13H2zM4 2a2.3 2.3 0 1 0 0 4.6A2.3 2.3 0 0 0 4 2M9 8h4v2c2-3.8 9-3.1 9 3v8h-4v-7c0-4-5-4-5 0v7H9z"
    />
  ),
  github: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 1A11 11 0 0 0 8.5 22.44c.55.1.75-.23.75-.53V20c-3 .65-3.64-1.25-3.64-1.25-.5-1.26-1.23-1.6-1.23-1.6-1-.68.08-.67.08-.67 1.1.08 1.68 1.14 1.68 1.14.98 1.67 2.56 1.19 3.18.9.1-.7.38-1.19.7-1.46-2.44-.28-5-1.22-5-5.43 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.9 0 0 .93-.3 3 1.12A10.5 10.5 0 0 1 12 6.54c.94 0 1.87.13 2.75.37 2.09-1.42 3-1.12 3-1.12.6 1.5.23 2.62.12 2.9.7.77 1.13 1.75 1.13 2.95 0 4.22-2.56 5.15-5.01 5.42.4.34.75 1 .75 2.04v2.8c0 .3.2.64.76.54A11 11 0 0 0 12 1"
    />
  ),
  document: <path d="M5 2h10l4 4v16H5zM14 2v5h5M8 11h8m-8 4h8m-8 4h4" />,
  degree: <path d="m1 9 11-5 11 5-11 5zM6 12v6q6 4 12 0v-6M23 9v7" />,
  award: (
    <>
      <circle cx="12" cy="9" r="7" />
      <path d="M8 15v7l4-3 4 3v-7" />
    </>
  ),
  pin: (
    <>
      <path d="M12 22C9 17 4 14 4 9a8 8 0 1 1 16 0c0 5-5 8-8 13Z" />
      <circle cx="12" cy="9" r="2.5" />
    </>
  ),
  arrow: <path d="M3 12h18m-7-7 7 7-7 7" />,
  up: <path d="M5 19 19 5M6 5h13v13" />,
  download: <path d="M12 2v14m-6-6 6 6 6-6M3 15v5h18v-5" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="6" />
      <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" />
    </>
  ),
  moon: <path d="M20 15A9 9 0 0 1 9 3a9.6 9.6 0 1 0 11 12Z" />,
};
export function Icon({ name }) {
  return (
    <svg
      className="glyph"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}
export function ProfileFooter({ page }) {
  if (page === "contact")
    return (
      <footer className="profile-end">
        <b>Saptarshi Dhibar</b>
        <span>Python & AI Engineer</span>
        <span>
          <Icon name="pin" /> Pune, India
        </span>
        <span>© 2026 Saptarshi Dhibar. All rights reserved.</span>
      </footer>
    );
  return (
    <footer className="profile-end">
      <a href="/" className="signature">
        S<span>D</span>
      </a>
      <div>
        <b>Saptarshi Dhibar</b>
        <span>
          {page === "about"
            ? "AI Engineer & Python Developer"
            : "Python & AI Engineer"}
        </span>
      </div>
      <div className="end-links">
        {Object.entries(routes).map(([id, [href, name]]) => (
          <a
            key={id}
            href={href}
            aria-current={id === page ? "page" : undefined}
          >
            {name}
          </a>
        ))}
      </div>
      {page === "about" ? (
        <em>Building reliable AI systems with Python.</em>
      ) : (
        <div className="socials">
          {channels
            .slice(0, 3)
            .reverse()
            .map(([name, url, icon]) => (
              <a href={url} aria-label={name} key={name}>
                <Icon name={icon} />
              </a>
            ))}
        </div>
      )}
    </footer>
  );
}
