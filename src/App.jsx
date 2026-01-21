import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Automation from './components/Automation';
import OtherProjects from './components/OtherProjects';
import Education from './components/Education';
import Skills from './components/Skills';
import AboutContact from './components/AboutContact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      <Hero />
      <Projects />
      <Automation />
      <OtherProjects />
      <Education />
      <Skills />
      <AboutContact />
      <Footer />
    </div>
  );
}

export default App;
