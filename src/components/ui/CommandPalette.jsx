import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import { navigateThroughTorii } from '../../utils/toriiNav';
import {
  Search,
  CornerDownLeft,
  Sparkles,
  Wind,
  Copy,
  ArrowUpRight,
  FileDown,
  Compass,
  Volume2,
} from 'lucide-react';
import './CommandPalette.css';

export const CommandPalette = ({
  isOpen,
  onClose,
  ambientEnabled,
  onToggleAmbient,
  audioPlaying,
  onToggleAudio,
  onReplayEntrance,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { profile } = portfolioData;

  const commands = useMemo(
    () => [
      { id: 'sec-hero', group: 'Navigate', kanji: '序', label: 'Prologue / Hero', action: () => scrollTo('hero') },
      { id: 'sec-skills', group: 'Navigate', kanji: '技', label: 'Skills & Technical Toolkit', action: () => scrollTo('skills') },
      { id: 'sec-journey', group: 'Navigate', kanji: '軌', label: 'Journey & Milestones', action: () => scrollTo('journey') },
      { id: 'sec-projects', group: 'Navigate', kanji: '作', label: 'Selected Projects', action: () => scrollTo('projects') },
      { id: 'sec-craft', group: 'Navigate', kanji: '匠', label: 'After Code & Craft', action: () => scrollTo('craft') },
      { id: 'sec-philosophy', group: 'Navigate', kanji: '哲', label: 'Philosophy & Method', action: () => scrollTo('philosophy') },
      { id: 'sec-principles', group: 'Navigate', kanji: '則', label: '17 Principles', action: () => scrollTo('principles') },
      { id: 'sec-curiosity', group: 'Navigate', kanji: '心', label: 'Curiosity & Narrative', action: () => scrollTo('curiosity') },
      { id: 'sec-contact', group: 'Navigate', kanji: '連', label: 'Contact & Transmission', action: () => scrollTo('contact') },
      {
        id: 'act-burst',
        group: 'Effects',
        kanji: '桜',
        label: 'Trigger Sakura Petal Burst',
        icon: <Sparkles size={14} />,
        action: () => {
          window.dispatchEvent(
            new CustomEvent('sakura-burst', {
              detail: { x: window.innerWidth / 2, y: window.innerHeight / 2 },
            })
          );
        },
      },
      {
        id: 'act-wind',
        group: 'Effects',
        kanji: '風',
        label: ambientEnabled ? 'Pause Sakura Wind' : 'Enable Sakura Wind',
        icon: <Wind size={14} />,
        action: () => onToggleAmbient(),
      },
      {
        id: 'act-audio',
        group: 'Effects',
        kanji: '音',
        label: audioPlaying ? 'Pause Japanese Lo-Fi' : 'Play Japanese Lo-Fi',
        icon: <Volume2 size={14} />,
        action: () => onToggleAudio?.(),
      },
      {
        id: 'act-shoji',
        group: 'Effects',
        kanji: '門',
        label: 'Replay Shoji Sliding Door Entrance',
        icon: <Sparkles size={14} />,
        action: () => onReplayEntrance?.(),
      },
      {
        id: 'act-email',
        group: 'Connect',
        kanji: '文',
        label: `Copy Email (${profile.email})`,
        icon: <Copy size={14} />,
        action: () => navigator.clipboard.writeText(profile.email),
      },
      {
        id: 'act-github',
        group: 'Connect',
        kanji: '源',
        label: 'Open GitHub Profile',
        icon: <ArrowUpRight size={14} />,
        action: () => window.open(profile.githubUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'Connect',
        kanji: '縁',
        label: 'Open LinkedIn Profile',
        icon: <ArrowUpRight size={14} />,
        action: () => window.open(profile.linkedInUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-resume',
        group: 'Connect',
        kanji: '歴',
        label: 'Download Resume PDF',
        icon: <FileDown size={14} />,
        action: () => {
          const a = document.createElement('a');
          a.href = profile.resumeUrl;
          a.download = 'K_Durga_Prasad_Resume.pdf';
          a.click();
        },
      },
    ],
    [ambientEnabled, onToggleAmbient, audioPlaying, onToggleAudio, onReplayEntrance, profile]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        c.kanji.includes(q)
    );
  }, [query, commands]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % Math.max(1, filtered.length));
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, filtered, selectedIndex, onClose]);

  const scrollTo = (id) => {
    navigateThroughTorii(id);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <motion.div
            className="cmd-modal"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cmd-input-row">
              <Search size={16} className="cmd-search-icon" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, trigger sakura, or connect..."
                className="cmd-input font-sans"
              />
              <span className="cmd-esc font-mono">ESC</span>
            </div>

            <div className="cmd-list">
              {filtered.length === 0 ? (
                <div className="cmd-empty font-mono">No matching commands found.</div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`cmd-item ${idx === selectedIndex ? 'is-selected' : ''}`}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => {
                      item.action();
                      onClose();
                    }}
                  >
                    <div className="cmd-item-left">
                      <span className="cmd-kanji font-jp">{item.kanji}</span>
                      <span className="cmd-item-icon">{item.icon || <Compass size={14} />}</span>
                      <span className="cmd-item-label">{item.label}</span>
                    </div>
                    <div className="cmd-item-right">
                      <span className="cmd-group font-mono">{item.group}</span>
                      {idx === selectedIndex && <CornerDownLeft size={13} className="cmd-enter-icon" />}
                    </div>
                  </button>
                ))
              )}
            </div>

            <div className="cmd-footer font-mono">
              <span>↑↓ Navigate</span>
              <span>↵ Select</span>
              <span className="font-jp" style={{ color: 'var(--accent-red)' }}>道・KDP</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
