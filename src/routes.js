export const routes = {
  home: [
    "/",
    "Home",
    "Saptarshi Dhibar Portfolio | AI Engineer & Python Developer",
    "Explore Saptarshi Dhibar’s portfolio, an AI Engineer in Pune building LLM gateways, RAG pipelines, agentic AI solutions and Python applications.",
  ],
  work: [
    "/projects/",
    "Projects",
    "AI and Python Projects | Saptarshi Dhibar",
    "Explore PostWave AI, enterprise gateway routing, RAG prototypes, agent connectivity and Python automation projects by Saptarshi Dhibar.",
  ],
  lab: [
    "/ai-lab/",
    "AI Lab",
    "Interactive AI Lab | Saptarshi Dhibar",
    "Experiment with model routing, document retrieval and agent workflows in three interactive AI simulations by Saptarshi Dhibar.",
  ],
  about: [
    "/about/",
    "About",
    "About Saptarshi Dhibar | AI Engineer in Pune",
    "Meet Saptarshi Dhibar and explore his background in Python, LLM integration, automation, technical education and certifications.",
  ],
  experience: [
    "/experience/",
    "Experience",
    "Engineering Experience | Saptarshi Dhibar",
    "Follow Saptarshi Dhibar’s engineering career from data science and QA automation to enterprise AI infrastructure.",
  ],
  contact: [
    "/contact/",
    "Contact",
    "Contact Saptarshi Dhibar | AI Engineering",
    "Contact Saptarshi Dhibar in Pune for AI engineering opportunities, Python development and collaboration.",
  ],
};
export const byPath = Object.fromEntries(
  Object.entries(routes).map(([k, [path]]) => [path, k]),
);
export function current() {
  const hash = location.hash.slice(1);
  if (Object.hasOwn(routes, hash)) return hash;
  return (
    byPath["/" + hash + "/"] ||
    byPath[location.pathname.replace(/\/?$/, "/")] ||
    "home"
  );
}
export function syncMetadata(page) {
  const [path, , title, description] = routes[page];
  document.title = title;
  const link = document.querySelector("link[rel=canonical]");
  if (!link) return;
  link.href = new URL(path, link.href).href;
  for (const el of document.querySelectorAll("meta[name],meta[property]")) {
    const name = el.name || el.getAttribute("property");
    if (name.endsWith(":title")) el.content = title;
    if (name.endsWith("description")) el.content = description;
    if (name === "og:url") el.content = link.href;
  }
  const json = document.querySelector('script[type="application/ld+json"]');
  const data = JSON.parse(json.textContent);
  data.url = link.href;
  data.name = title;
  data.description = description;
  data["@type"] = ["home", "about"].includes(page) ? "ProfilePage" : "WebPage";
  json.textContent = JSON.stringify(data);
}
