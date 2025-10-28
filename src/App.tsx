import React, { useState, useEffect, createContext } from "react";
import "./App.css";
import Intro from "./components/Intro";
import Portfolio from "./components/Portfolio/Portfolio";
import Timeline from "./components/Timeline/Timeline";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SunIcon from "./assets/icons/SunIcon";
import MoonIcon from "./assets/icons/MoonIcon";

export const OnContext = createContext(null);

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setDarkMode(true);
    } else {
      setDarkMode(false);
    }
  }, []);

  const handleThemeSwitch = () => {
    setDarkMode(darkMode);
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <OnContext.Provider value={darkMode}>
      <button
        type="button"
        onClick={() => setDarkMode((prev) => !prev)}
        className="fixed p-2 z-10 right-20 top-4 text-lg rounded-md dark-mode-toggle"
        style={{ backgroundColor: `${darkMode ? "#ffc183ff" : "#CBC3E3"}` }}
      >
        {darkMode ? <MoonIcon /> : <SunIcon />}
      </button>
      <div
        className="text-stone-900 min-h-screen font-inter"
        style={{
          backgroundColor: `${darkMode ? "#212121" : "#FFF"}`,
          color: `${darkMode ? "#fff" : "#000"}`,
          width: "100vw",
        }}
      >
        <div className="max-w-5x1 w-11/12 mx-auto">
          <Intro />
          <Portfolio />
          <Timeline />
          <Contact />
          <Footer />
        </div>
      </div>
    </OnContext.Provider>
  );
}

export default App;
