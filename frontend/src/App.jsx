import React from 'react';
import StarsCanvas from './components/StarsCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-[#030712] text-zinc-300 font-sans min-h-screen relative selection:bg-cyan-500/30 selection:text-white">
      {/* Twinkling Stars Background Canvas */}
      <StarsCanvas />

      {/* Decorative Cyber Space Grid */}
      <div className="fixed inset-0 space-grid pointer-events-none z-0" />

      {/* Main Page Layout Wrapper */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation Header */}
        <Navbar />

        {/* Section Content */}
        <main className="flex-grow">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Resume />
          <Achievements />
          <Certifications />
          <Contact />
        </main>

        {/* Footer Area */}
        <Footer />
      </div>
    </div>
  );
}

export default App;
