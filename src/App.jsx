import React from "react";
import Hero from "./Hero";
import About from "./components/About";
import AboutTest from "./components/AboutTest";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";





const useTestVersion = false; // change to true to test AboutTest

function App() {
  return (
    <>
      <Hero />
      {useTestVersion ? <AboutTest /> : <About />}
      <Skills />
      <Projects />
      <Contact />

    </>
  );
}

export default App;
