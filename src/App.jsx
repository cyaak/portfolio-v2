import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Tools from "./components/tool/Tools";
import Projects from "./components/project/Projects";
import ProjectDetail from "./components/project/ProjectDetail";
import Contact from "./components/Contact";

function Home(){
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView();
  }, [hash]);

  return(
    <>
      <Hero />
      <Tools />
      <Projects />
      <Contact />
    </>
  );
}

function App(){
  return(
    <div className="min-h-screen bg-zinc-900 text-zinc-100">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
      </Routes>
    </div>
  );
}

export default App;