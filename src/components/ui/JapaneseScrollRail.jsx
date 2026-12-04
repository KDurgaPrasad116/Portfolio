import React, { useEffect, useState } from 'react';
import { Sparkles, Wind } from 'lucide-react';
import { navigateThroughTorii } from '../../utils/toriiNav';
import './JapaneseScrollRail.css';

const SECTIONS = [
  { id: 'hero', kanji: '序', label: 'PROLOGUE' },
  { id: 'skills', kanji: '技', label: 'SKILLS' },
  { id: 'journey', kanji: '軌', label: 'JOURNEY' },
  { id: 'projects', kanji: '作', label: 'PROJECTS' },
  { id: 'craft', kanji: '匠', label: 'CRAFT' },
  { id: 'philosophy', kanji: '哲', label: 'METHOD' },
  { id: 'principles', kanji: '則', label: 'PRINCIPLES' },
  { id: 'curiosity', kanji: '心', label: 'CURIOSITY' },
  { id: 'contact', kanji: '連', label: 'CONTACT' },
];

export const JapaneseScrollRail = ({ ambientEnabled, onToggleAmbient }) => {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(pct);

      // Determine active section
      const viewportMid = scrollTop + window.innerHeight * 0.35;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.offsetTop <= viewportMid) {
          setActiveId(SECTIONS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    navigateThroughTorii(id);
  };

  const triggerSakuraBurst = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    window.dispatchEvent(
      new CustomEvent('sakura-burst', {
        detail: { x: rect.left, y: rect.top },
      })
    );
  };

  return (
    <>
      {/* Top Crimson Ink / Katana Scroll Progress Bar */}
      <div className="ink-progress-track" aria-hidden="true">
        <div className="ink-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      {/* Floating Right-Edge Kanji Navigation Rail */}
      <aside className="kanji-scroll-rail" aria-label="Section navigation">
        <div className="rail-items">
          {SECTIONS.map((sec) => {
            const isActive = activeId === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => scrollTo(sec.id)}
                className={`rail-item ${isActive ? 'is-active' : ''}`}
                title={`${sec.kanji} — ${sec.label}`}
              >
                <span className="rail-tooltip font-mono">{sec.label}</span>
                <span className="rail-kanji font-jp">{sec.kanji}</span>
                <span className="rail-dot" />
              </button>
            );
          })}
        </div>

        <div className="rail-divider" />

        <div className="rail-controls">
          <button
            onClick={onToggleAmbient}
            className={`rail-ctrl-btn ${ambientEnabled ? 'is-on' : ''}`}
            title={ambientEnabled ? 'Pause Sakura Wind' : 'Enable Sakura Wind'}
            aria-label="Toggle Sakura Wind"
          >
            <Wind size={13} />
          </button>
          <button
            onClick={triggerSakuraBurst}
            className="rail-ctrl-btn rail-burst-btn"
            title="Sakura Burst (桜)"
            aria-label="Trigger Sakura Burst"
          >
            <Sparkles size={13} />
          </button>
        </div>
      </aside>
    </>
  );
};
