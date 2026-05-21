import React from "react";
import Home from "./components/Home";
import About from "./components/About";
import Education from "./components/Education";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import Project from "./components/Project";
import "./App.css";

function App() {
  return (
    <div>
      <Navbar />

      <main>
        <section id="home">
          <Home />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="education">
          <Education />
        </section>

        <section id="contact">
          <Contact />
        </section>

      <section id="projects">
          <Project />
        </section>

        <Footer />
      </main>
    </div>
  );
}

export default App;