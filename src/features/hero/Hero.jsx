import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import { navigateThroughTorii } from '../../utils/toriiNav';
import { ArrowDownRight, Terminal, Sparkles, Code2, Cpu } from 'lucide-react';
import './Hero.css';

export const Hero = () => {
  const { profile, stats } = portfolioData;
  const [frontierIndex, setFrontierIndex] = useState(0);
  const [tokyoTime, setTokyoTime] = useState('');
  const [glowPos, setGlowPos] = useState({ x: 50, y: 20 });

  const frontierWords = [
    "intelligent architectures",
    "deep learning systems",
    "autonomous AI agents",
    "production-grade full-stack",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setFrontierIndex((prev) => (prev + 1) % frontierWords.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const jst = now.toLocaleTimeString('en-GB', {
        timeZone: 'Asia/Tokyo',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
      setTokyoTime(jst);
    };
    updateClock();
    const clockTimer = setInterval(updateClock, 1000);
    return () => clearInterval(clockTimer);
  }, []);

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlowPos({ x, y });
  };

  const scrollToSection = (id) => {
    navigateThroughTorii(id);
  };

  return (
    <section id="hero" className="hero-section" onMouseMove={handleHeroMouseMove}>
      {/* Background radial glow + Seigaiha wave texture */}
      <div
        className="hero-glow"
        style={{
          left: `${glowPos.x}%`,
          top: `${Math.max(-10, glowPos.y - 35)}%`,
        }}
      ></div>
      <div className="hero-grid-overlay seigaiha-bg"></div>

      {/* Vertical Tategaki Japanese Editorial Watermark */}
      <div className="hero-tategaki-rail tategaki font-jp" aria-hidden="true">
        知能と創造の境界線
      </div>

      {/* Iconic Japanese Enso (円相) & Crimson Eclipse SVG Centerpiece */}
      <div
        className="hero-enso-backdrop"
        aria-hidden="true"
        style={{
          transform: `translate(calc(-50% + ${(glowPos.x - 50) * 0.25}px), calc(-50% + ${(glowPos.y - 50) * 0.25}px))`,
        }}
      >
        <svg viewBox="0 0 400 400" className="hero-enso-svg">
          <defs>
            <linearGradient id="ensoCrimson" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff3838" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#ff6b3d" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#ff3838" stopOpacity="0.03" />
            </linearGradient>
            <radialGradient id="eclipseGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ff3838" stopOpacity="0.14" />
              <stop offset="65%" stopColor="#ff3838" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#060608" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Crimson Eclipse Core */}
          <circle cx="200" cy="200" r="130" fill="url(#eclipseGlow)" />
          {/* Outer dashed orbit */}
          <circle
            cx="200"
            cy="200"
            r="172"
            fill="none"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="1"
            strokeDasharray="3 9"
            className="enso-orbit-slow"
          />
          {/* Brushstroke Enso Circle */}
          <path
            d="M 200 46 A 154 154 0 1 1 82 298"
            fill="none"
            stroke="url(#ensoCrimson)"
            strokeWidth="10"
            strokeLinecap="round"
            className="enso-brush-ring"
          />
          <path
            d="M 210 56 A 144 144 0 1 1 96 290"
            fill="none"
            stroke="rgba(255, 165, 180, 0.14)"
            strokeWidth="2"
            strokeLinecap="round"
            className="enso-brush-ring"
          />
        </svg>
      </div>

      <div className="container hero-container">
        {/* Top Tag & Status */}
        <motion.div 
          className="hero-top-bar"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="affiliation-badge">
            <span className="affiliation-dot"></span>
            <span>{profile.affiliation}</span>
            <span className="jp-kanji-tag">序章</span>
          </div>

          <div className="hero-status-group">
            {tokyoTime && (
              <div className="status-badge-outline jst-clock-badge">
                <span className="font-jp" style={{ color: 'var(--accent-orange)' }}>東京</span>
                <span>JST {tokyoTime}</span>
              </div>
            )}
            <div className="status-badge-outline live-pulse-badge">
              <span className="live-beacon"></span>
              <Terminal size={12} />
              <span>{profile.statusBadge}</span>
            </div>
          </div>
        </motion.div>

        {/* Massive Editorial Headline with Interactive Dynamic Word */}
        <div className="hero-main-title">
          <motion.h1 
            className="headline-row headline-gradient"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Build at the frontier
          </motion.h1>

          <div className="headline-rotator-line">
            <span className="rotator-prefix">of&nbsp;</span>
            <div className="rotator-window">
              <AnimatePresence mode="wait">
                <motion.span
                  key={frontierIndex}
                  initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -24, filter: 'blur(8px)' }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="rotator-text"
                >
                  {frontierWords[frontierIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Editorial Subtitle & CTAs */}
        <motion.div 
          className="hero-sub-block"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <p className="hero-description">
            {profile.subheadline}
          </p>

          <div className="hero-cta-group">
            <button 
              className="cta-primary-btn"
              onClick={() => scrollToSection('projects')}
            >
              <span>VIEW WORK</span>
              <ArrowDownRight size={14} />
            </button>
            <button 
              className="cta-secondary-btn"
              onClick={() => scrollToSection('journey')}
            >
              READ JOURNEY
            </button>
          </div>
        </motion.div>

        {/* Bottom Ticker / Stats Bar */}
        <motion.div 
          className="hero-stats-bar"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-card">
              <span className="stat-label">[ {stat.label} ]</span>
              <span className="stat-value">{stat.value}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
