import { routes } from "../routes";
import { channels, Icon } from "./ProfileParts";
export default function Footer({ page }) {
  return (
    <footer className="w">
      <div>© 2026 Saptarshi Dhibar</div>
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
    </footer>
  );
}
