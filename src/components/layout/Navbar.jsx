import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import { navigateThroughTorii } from '../../utils/toriiNav';
import { ArrowUpRight, Copy, Check, Command, Menu, X } from 'lucide-react';
import './Navbar.css';

const MOBILE_SECTIONS = [
  { id: 'hero', num: '01', kanji: '序', label: 'PROLOGUE' },
  { id: 'skills', num: '02', kanji: '技', label: 'SKILLS' },
  { id: 'journey', num: '03', kanji: '軌', label: 'JOURNEY' },
  { id: 'projects', num: '04', kanji: '作', label: 'PROJECTS' },
  { id: 'craft', num: '05', kanji: '匠', label: 'CRAFT' },
  { id: 'philosophy', num: '06', kanji: '哲', label: 'METHOD' },
  { id: 'principles', num: '07', kanji: '則', label: 'PRINCIPLES' },
  { id: 'curiosity', num: '08', kanji: '心', label: 'CURIOSITY' },
  { id: 'contact', num: '09', kanji: '連', label: 'CONTACT' },
];

export const Navbar = ({ onOpenCommand }) => {
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { profile } = portfolioData;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToSection = (id) => {
    setMobileOpen(false);
    navigateThroughTorii(id);
  };

  const triggerStampBurst = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    window.dispatchEvent(
      new CustomEvent('sakura-burst', {
        detail: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
      })
    );
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header-inner container">
        {/* Brand Handle + Interactive Hanko Seal */}
        <div className="header-left" style={{ gap: '12px' }}>
          <button
            type="button"
            className="hanko-seal"
            onClick={triggerStampBurst}
            title="KDP Seal (創) — Click for Sakura Burst"
            aria-label="Hanko seal sakura burst"
          >
            創
          </button>
          <a href="#hero" className="brand-logo" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}>
            <span className="brand-handle">{profile.handle}</span>
            <span className="brand-year">{profile.year}</span>
          </a>
        </div>

        {/* Center / Navigation Links */}
        <nav className="header-nav">
          <button onClick={() => scrollToSection('skills')} className="nav-item">
            <span className="nav-num">02</span>
            <span>SKILLS</span>
          </button>
          <button onClick={() => scrollToSection('journey')} className="nav-item">
            <span className="nav-num">03</span>
            <span>JOURNEY</span>
          </button>
          <button onClick={() => scrollToSection('projects')} className="nav-item">
            <span className="nav-num">04</span>
            <span>PROJECTS</span>
          </button>
          <button onClick={() => scrollToSection('philosophy')} className="nav-item">
            <span className="nav-num">06</span>
            <span>METHOD</span>
          </button>
          <button onClick={() => scrollToSection('principles')} className="nav-item">
            <span className="nav-num">07</span>
            <span>PRINCIPLES</span>
          </button>
        </nav>

        {/* Right Action: Email pill + GitHub + Contact button */}
        <div className="header-right">
          <button 
            className="email-pill"
            onClick={handleCopyEmail}
            title="Click to copy email"
          >
            <span className="email-dot"></span>
            <span className="email-text">{profile.email}</span>
            {copied ? <Check size={12} className="copy-icon text-success" /> : <Copy size={12} className="copy-icon" />}
          </button>

          <a 
            href={profile.githubUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="header-link"
          >
            <span>GITHUB</span>
            <ArrowUpRight size={13} />
          </a>

          {profile.linkedInUrl && (
            <a 
              href={profile.linkedInUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="header-link header-link-linkedin"
            >
              <span>LINKEDIN</span>
              <ArrowUpRight size={13} />
            </a>
          )}

          {profile.resumeUrl && (
            <a 
              href={profile.resumeUrl} 
              download="K_Durga_Prasad_Resume.pdf"
              className="header-link header-link-resume"
              title="Download Resume PDF"
            >
              <span>RESUME</span>
              <ArrowUpRight size={13} />
            </a>
          )}

          <button
            type="button"
            className="header-link cmd-trigger-btn"
            onClick={onOpenCommand}
            title="Open Command Palette (Ctrl+K / ⌘K)"
          >
            <Command size={12} />
            <span>K</span>
          </button>

          <button 
            className="contact-btn desktop-only-btn"
            onClick={() => scrollToSection('contact')}
          >
            CONTACT
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-nav-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mobile-nav-grid">
              {MOBILE_SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  className="mobile-nav-item"
                  onClick={() => scrollToSection(sec.id)}
                >
                  <div className="mobile-nav-left">
                    <span className="mobile-nav-num font-mono">{sec.num}</span>
                    <span className="mobile-nav-label font-mono">{sec.label}</span>
                  </div>
                  <span className="mobile-nav-kanji font-jp">{sec.kanji}</span>
                </button>
              ))}
            </div>

            <div className="mobile-nav-actions">
              <button type="button" className="mobile-action-pill" onClick={handleCopyEmail}>
                {copied ? <Check size={13} className="text-success" /> : <Copy size={13} />}
                <span>{copied ? 'COPIED EMAIL' : 'COPY EMAIL'}</span>
              </button>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-action-pill"
              >
                <span>GITHUB</span>
                <ArrowUpRight size={13} />
              </a>
              {profile.linkedInUrl && (
                <a
                  href={profile.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mobile-action-pill"
                >
                  <span>LINKEDIN</span>
                  <ArrowUpRight size={13} />
                </a>
              )}
              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  download="K_Durga_Prasad_Resume.pdf"
                  className="mobile-action-pill"
                >
                  <span>RESUME</span>
                  <ArrowUpRight size={13} />
                </a>
              )}
              <button
                type="button"
                className="mobile-action-pill"
                onClick={(e) => {
                  triggerStampBurst(e);
                  setMobileOpen(false);
                }}
              >
                <span className="font-jp" style={{ color: 'var(--accent-red)' }}>桜</span>
                <span>SAKURA BURST</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
