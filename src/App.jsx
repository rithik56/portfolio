import React from "react";
import Header from "./components/Header";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import EducationExperience from "./components/EducationExperience";
import AnimatedBackground from "./components/AnimatedBackground";
import "./App.css";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

function App() {
  return (
    <>
     <div className="App" style={{ backgroundColor: "#121212", color: "#ffffff" }}>
      <AnimatedBackground />
      <Header />
      <main>
        <About />
        <Skills />
        {/* <Projects /> */}
        <EducationExperience />
        <Contact />
      </main>
    </div>
    <Analytics />
    <SpeedInsights />
    </>
   );
}

export default App;
