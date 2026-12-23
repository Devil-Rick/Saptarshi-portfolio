import Header from "./components/Header";
import Home from "./pages/Home";
import Projects from "./components/Projects";
import Lab from "./pages/Lab";
import Experience from "./pages/Experience";
import Contact from "./pages/Contact";
export default function App() {
  return (
    <>
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Home />
        <Projects />
        <Lab />
        <Experience />
        <Contact />
      </main>
      <footer className="spread">
        © Saptarshi Dhibar<a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
