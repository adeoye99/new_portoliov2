import React, { useEffect } from 'react';
import Aos from 'aos';
import 'aos/dist/aos.css';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutExperience } from './components/AboutExperience';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  useEffect(() => {
    Aos.init({ duration: 600, once: true, easing: 'ease-out-cubic' });
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen surface-primary antialiased">
        <Navbar />
        <main>
          <Hero />
          <AboutExperience />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
