import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './features/hero/Hero';
import { About } from './features/about/About';
import { Experience } from './features/experience/Experience';
import { Projects } from './features/projects/Projects';
import { Craft } from './features/craft/Craft';
import { Philosophy } from './features/philosophy/Philosophy';
import { Principles } from './features/principles/Principles';
import { Curiosity } from './features/curiosity/Curiosity';
import { Contact } from './features/contact/Contact';
import { Footer } from './components/layout/Footer';
import { InteractiveCanvas } from './components/ui/InteractiveCanvas';
import { JapaneseScrollRail } from './components/ui/JapaneseScrollRail';
import { CommandPalette } from './components/ui/CommandPalette';
import { ZenCursor } from './components/ui/ZenCursor';
import { AmbientAudioPlayer } from './components/ui/AmbientAudioPlayer';
import { ShojiEntrance } from './components/ui/ShojiEntrance';
import { CinematicSectionWindow } from './components/ui/CinematicSectionWindow';
import { zenAudio } from './utils/zenAudioEngine';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import './App.css';

function App() {
  useSmoothScroll();
  const [ambientEnabled, setAmbientEnabled] = useState(true);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioVolume, setAudioVolume] = useState(0.65);
  const [shojiTrigger, setShojiTrigger] = useState(0);

  // Always start from the very top of the page on refresh
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const handleToggleAudio = async () => {
    if (audioPlaying) {
      zenAudio.stop();
      setAudioPlaying(false);
    } else {
      await zenAudio.start();
      setAudioPlaying(true);
    }
  };

  const handleVolumeChange = (val) => {
    setAudioVolume(val);
    zenAudio.setVolume(val);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="portfolio-app">
      {/* Shoji Sliding Door House Entrance */}
      <ShojiEntrance openTrigger={shojiTrigger} />

      {/* Subtle Washi / Editorial Film Grain */}
      <div className="washi-grain-overlay" aria-hidden="true" />

      {/* Custom Zen Reticle Cursor */}
      <ZenCursor />

      {/* Interactive Sakura, Constellation & Ink Ripple Canvas */}
      <InteractiveCanvas ambientEnabled={ambientEnabled} />

      {/* Top Ink Progress Bar & Floating Kanji Section Rail */}
      <JapaneseScrollRail
        ambientEnabled={ambientEnabled}
        onToggleAmbient={() => setAmbientEnabled((prev) => !prev)}
      />

      {/* Interactive ⌘K Command Palette */}
      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        ambientEnabled={ambientEnabled}
        onToggleAmbient={() => setAmbientEnabled((prev) => !prev)}
        audioPlaying={audioPlaying}
        onToggleAudio={handleToggleAudio}
        onReplayEntrance={() => setShojiTrigger((prev) => prev + 1)}
      />

      {/* Floating Kyoto Ambient Synth Player */}
      <AmbientAudioPlayer
        isPlaying={audioPlaying}
        onToggle={handleToggleAudio}
        volume={audioVolume}
        onVolumeChange={handleVolumeChange}
      />

      {/* Editorial Sticky Header */}
      <Navbar onOpenCommand={() => setCmdOpen(true)} />

      {/* 9 Complete Sections Replicating Aditya Raj's Portfolio Architecture */}
      <main>
        {/* [ 01 / 09 ] Hero & Frontier Headline */}
        <Hero />

        {/* [ 02 / 09 ] Skills & Technical Toolkit */}
        <CinematicSectionWindow sectionId="skills" index={0} kanji="技">
          <About />
        </CinematicSectionWindow>

        {/* [ 03 / 09 ] My Journey & Milestones */}
        <CinematicSectionWindow sectionId="journey" index={1} kanji="軌">
          <Experience />
        </CinematicSectionWindow>

        {/* [ 04 / 09 ] Selected Projects & Work */}
        <CinematicSectionWindow sectionId="projects" index={2} kanji="作">
          <Projects />
        </CinematicSectionWindow>

        {/* [ 05 / 09 ] After Code & Craft Philosophy */}
        <CinematicSectionWindow sectionId="craft" index={3} kanji="匠">
          <Craft />
        </CinematicSectionWindow>

        {/* [ 06 / 09 ] Philosophy & 4-Phase Method */}
        <CinematicSectionWindow sectionId="philosophy" index={4} kanji="哲">
          <Philosophy />
        </CinematicSectionWindow>

        {/* [ 07 / 09 ] Principles (17 Rules) */}
        <CinematicSectionWindow sectionId="principles" index={5} kanji="則">
          <Principles />
        </CinematicSectionWindow>

        {/* [ 08 / 09 ] The Curiosity & Narrative */}
        <CinematicSectionWindow sectionId="curiosity" index={6} kanji="心">
          <Curiosity />
        </CinematicSectionWindow>

        {/* [ 09 / 09 ] Contact & Transmission */}
        <CinematicSectionWindow sectionId="contact" index={7} kanji="連">
          <Contact />
        </CinematicSectionWindow>
      </main>

      {/* Editorial Footer */}
      <Footer />
    </div>
  );
}

export default App;
