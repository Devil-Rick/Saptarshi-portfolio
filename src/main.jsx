import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { current } from "./routes";
import "./styles.css";
import "./tokens.css";
import "./home.css";
import "./gallery.css";
import "./profile.css";
import "./environment.css";
import "./editorial.css";
import "./entrance.css";
import "./mobile.css";
const root = document.getElementById("root");
if (root.dataset.page)
  hydrateRoot(root, <App initialPage={root.dataset.page} />);
else createRoot(root).render(<App initialPage={current()} />);
