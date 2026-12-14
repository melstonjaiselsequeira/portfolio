import React from 'react';
import { MotionConfig } from 'framer-motion';
import { CustomCursor } from './animations/CustomCursor';
import { InteractiveGridCanvas } from './animations/InteractiveGridCanvas';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HeroSection } from './components/hero/HeroSection';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { ExperienceActivities } from './sections/ExperienceActivities';
import { Certifications } from './sections/Certifications';
import { Education } from './sections/Education';
import { Contact } from './sections/Contact';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-obsidian text-ivory">
        {/* Keyboard accessibility skip link (Vercel Web Design Guidelines) */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-ivory focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-obsidian"
        >
          Skip to main content
        </a>

        {/* Spring-smoothed top scroll progress bar (Motion Primitives) */}
        <ScrollProgress />

        {/* Interactive architectural dot-matrix field (React Bits / Active Theory inspired) */}
        <InteractiveGridCanvas />

        {/* Subtle global grain overlay */}
        <div className="bg-noise-overlay pointer-events-none fixed inset-0 z-0 opacity-25" />

        {/* Desktop magnetic cursor */}
        <CustomCursor />

        {/* Sticky Editorial Navbar */}
        <Navbar />

        {/* Main Content */}
        <main id="main-content" className="relative z-10">
          <HeroSection />
          <div className="relative z-20 bg-obsidian">
            <About />
            <Skills />
            <Projects />
            <ExperienceActivities />
            <Certifications />
            <Education />
            <Contact />
          </div>
        </main>

        {/* Minimal Editorial Footer */}
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
