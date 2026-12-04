import React, { useEffect, useRef, useState, useCallback } from 'react';
import { zenAudio } from '../../utils/zenAudioEngine';
import './CinematicSectionWindow.css';

export const CinematicSectionWindow = ({ children, sectionId, index = 0, kanji = '門' }) => {
  const gateRef = useRef(null);
  const [phase, setPhase] = useState('closed'); // 'closed' | 'entering' | 'open'

  const triggerGatePassThrough = useCallback(() => {
    setPhase('entering');
    zenAudio.playWindowOpenSound(index);
    const t = setTimeout(() => {
      setPhase('open');
    }, 2000);
    return () => clearTimeout(t);
  }, [index]);

  // Trigger right when the Torii gate reaches the middle band of the viewport
  useEffect(() => {
    const el = gateRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          triggerGatePassThrough();
          observer.disconnect();
        }
      },
      {
        rootMargin: '-35% 0px -35% 0px',
        threshold: 0,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [triggerGatePassThrough]);

  // Replay 3D Torii fly-through whenever user navigates directly to this section
  useEffect(() => {
    if (!sectionId) return;
    const handleToriiEnter = (e) => {
      if (e.detail?.id === sectionId) {
        triggerGatePassThrough();
      }
    };
    window.addEventListener('torii-enter', handleToriiEnter);
    return () => window.removeEventListener('torii-enter', handleToriiEnter);
  }, [sectionId, triggerGatePassThrough]);

  return (
    <div
      className={`torii-stage-window phase-${phase}`}
    >
      {/* Top Torii Gate Threshold Crest (click to replay pass-through) */}
      <div
        ref={gateRef}
        className="torii-gate-header"
        onClick={triggerGatePassThrough}
        title="Click to pass through this Torii Gate"
      >
        <svg viewBox="0 0 360 96" className="torii-gate-svg">
          <defs>
            <linearGradient id={`toriiGrad-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,56,56,0.15)" />
              <stop offset="50%" stopColor="rgba(255,56,56,0.9)" />
              <stop offset="100%" stopColor="rgba(255,56,56,0.15)" />
            </linearGradient>
          </defs>
          <path
            d="M 16 20 Q 180 34 344 20 L 336 29 Q 180 41 24 29 Z"
            fill={`url(#toriiGrad-${index})`}
          />
          <rect x="44" y="42" width="272" height="4" rx="2" fill="rgba(255, 94, 54, 0.58)" />
          <rect x="78" y="26" width="7" height="66" rx="2" fill="rgba(255, 56, 56, 0.48)" />
          <rect x="275" y="26" width="7" height="66" rx="2" fill="rgba(255, 56, 56, 0.48)" />
          <rect
            x="162"
            y="28"
            width="36"
            height="28"
            rx="4"
            fill="#0d0b0e"
            stroke="rgba(255, 56, 56, 0.75)"
            strokeWidth="1.5"
          />
          <text
            x="180"
            y="47"
            textAnchor="middle"
            fill="#ff5e36"
            fontSize="15"
            fontFamily="Shippori Mincho, serif"
          >
            {kanji}
          </text>
        </svg>
        <span className="torii-stage-badge font-mono">
          STAGE 0{index + 2} // {kanji}
        </span>
      </div>

      {/* Stage Body with 3D Fly-Through Torii Portal */}
      <div className="torii-stage-body">
        <div className="torii-stage-content">{children}</div>

        {/* 3D Portal Torii Gate that rushes past the viewer as you enter */}
        <div className="torii-portal-overlay" aria-hidden="true">
          <svg viewBox="0 0 600 420" className="torii-portal-svg">
            <path
              d="M 40 70 Q 300 102 560 70 L 544 90 Q 300 118 56 90 Z"
              fill="#ff3838"
              opacity="0.85"
            />
            <rect x="92" y="122" width="416" height="10" rx="4" fill="#ff5e36" opacity="0.7" />
            <rect x="148" y="84" width="18" height="330" rx="4" fill="#ff3838" opacity="0.65" />
            <rect x="434" y="84" width="18" height="330" rx="4" fill="#ff3838" opacity="0.65" />
            <rect
              x="272"
              y="88"
              width="56"
              height="44"
              rx="6"
              fill="#0a080c"
              stroke="#ff3838"
              strokeWidth="2.5"
            />
            <text
              x="300"
              y="117"
              textAnchor="middle"
              fill="#ff5e36"
              fontSize="24"
              fontFamily="Shippori Mincho, serif"
            >
              {kanji}
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
};
