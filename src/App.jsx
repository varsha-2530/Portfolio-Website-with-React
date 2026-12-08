import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/Hero/About";
import Skills from "./components/Hero/Skills";
import Certificates from "./components/Hero/Certificates";
import Projects from "./components/Hero/Projects";
import Contact from "./components/Hero/Contact";
import Footer from "./components/Hero/Footer";
const App = () => {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
    document.documentElement.classList.add("dark");
  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [darkMode]);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.documentElement.classList.toggle("dark");
  };
  return (
    <>
      <div
        className={
          darkMode
            ? `bg-linear-to-br from-gray-900 via-[#2e0d10] 
      to-red-900  min-h-screen`
            : `bg-linear-to-br from-gray-50 to-red-50 min-h-screen`
        }
      >
        <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <Hero  />
       <About />
       <Skills />
       <Certificates />
       <Projects />
       <Contact />
       <Footer />
      </div>
    </>
  );
};

export default App;
