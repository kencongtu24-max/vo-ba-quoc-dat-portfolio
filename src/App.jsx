import { useCallback, useEffect, useRef, useState } from "react";
import Welcome from "./components/Welcome.jsx";
import Topbar from "./components/Topbar.jsx";
import Hero from "./components/Hero.jsx";
import Ticker from "./components/Ticker.jsx";
import About from "./components/About.jsx";
import ProjectGallery from "./components/ProjectGallery.jsx";
import Stack from "./components/Stack.jsx";
import ProjectPeek from "./components/ProjectPeek.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import "./App.css";

export default function App() {
  const [project, setProject] = useState(null);
  const openerRef = useRef(null);

  // The page renders after the browser looks for the #anchor, so jump to it once mounted (e.g. a shared #du-an link).
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  const openProject = useCallback((p, opener) => {
    openerRef.current = opener;
    setProject(p);
  }, []);

  const closeProject = useCallback(() => {
    setProject(null);
    openerRef.current?.focus();
  }, []);

  return (
    <>
      <Welcome />
      <Topbar />
      <main>
        <Hero onOpen={openProject} />
        <Ticker />
        <About />
        <ProjectGallery onOpen={openProject} />
        <Stack />
        <Contact />
      </main>
      <Footer />
      <ProjectPeek project={project} onClose={closeProject} />
    </>
  );
}
