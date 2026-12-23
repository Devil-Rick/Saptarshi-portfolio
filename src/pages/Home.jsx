import {
  MapPin,
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Network,
  FlaskConical,
} from "lucide-react";
import { Resume } from "../components/Header";
export const github = "https://github.com/Devil-Rick",
  linkedin = "https://www.linkedin.com/in/saptarshi-dhibar-28a182328/";
export function Social() {
  return (
    <div className="social">
      {[
        [github, "GitHub"],
        [linkedin, "LinkedIn"],
      ].map(([url, label]) => (
        <a key={label} href={url}>
          {label}
          <ArrowUpRight />
        </a>
      ))}
    </div>
  );
}
function tilt(e) {
  if (
    !matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)")
      .matches
  )
    return;
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.firstChild.style.translate =
    (e.clientX - box.left - box.width / 2) * 0.035 +
    "px " +
    (e.clientY - box.top - box.height / 2) * 0.035 +
    "px";
}
export default function Home() {
  return (
    <>
      <section id="home" tabIndex={-1}>
        <div className="intro">
          <small>
            <MapPin /> Pune, India
          </small>
          <h1>
            Saptarshi Dhibar<span>.</span>
          </h1>
          <h2>
            AI Engineer <span>&amp;</span> Python Developer
          </h2>
          <p>
            Building reliable AI infrastructure, intelligent agents and scalable
            LLM-powered systems.
          </p>
          <div className="actions">
            <a className="btn primary" href="#projects">
              Explore my work <ArrowDownRight />
            </a>
            <Resume />
          </div>
          <Social />
        </div>
        <div
          className="core"
          onPointerMove={tilt}
          onPointerLeave={(e) =>
            (e.currentTarget.firstChild.style.translate = "")
          }
        >
          <img
            fetchPriority="high"
            width="1280"
            height="1280"
            src="/art/core-1280.webp"
            srcSet="/art/core-640.webp 640w, /art/core-1280.webp 1280w"
            sizes="(max-width:760px) 95vw, 48vw"
            alt="Exploded graphite processor with a luminous core connected to satellite chips"
          />
        </div>
      </section>
      <div className="proof">
        {[
          [
            BriefcaseBusiness,
            "Professional experience",
            "~4 years in engineering & QA",
          ],
          [Network, "Current focus", "LLM gateways & agent systems"],
          [
            FlaskConical,
            "Automation at Infosys",
            "30% less manual verification",
          ],
        ].map(([Icon, label, text]) => (
          <div key={label}>
            <Icon />
            <div>
              <small>{label}</small>
              <strong>{text}</strong>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
