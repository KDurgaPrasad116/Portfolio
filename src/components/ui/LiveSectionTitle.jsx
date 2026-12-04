import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import './LiveSectionTitle.css';

const JP_GLYPHS = 'アイウエオカキクケコサシスセソ創技軌作匠哲則心連道光影';

export const LiveSectionTitle = ({ text, kanji, className = '' }) => {
  const [displayText, setDisplayText] = useState(text);
  const [isDecoding, setIsDecoding] = useState(false);
  const hasRevealedRef = useRef(false);
  const intervalRef = useRef(null);

  const runDecode = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsDecoding(true);
    let iteration = 0;
    const totalLength = text.length;

    intervalRef.current = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return text[idx];
            return JP_GLYPHS[Math.floor(Math.random() * JP_GLYPHS.length)];
          })
          .join('')
      );

      iteration += Math.max(0.28, totalLength / 32);
      if (iteration >= totalLength) {
        clearInterval(intervalRef.current);
        setDisplayText(text);
        setIsDecoding(false);
      }
    }, 55);
  }, [text]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <motion.div
      className="live-title-wrap"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      onViewportEnter={() => {
        if (!hasRevealedRef.current) {
          hasRevealedRef.current = true;
          runDecode();
        }
      }}
    >
      <h2
        className={`${className} live-section-heading ${isDecoding ? 'is-decoding' : ''}`}
        onMouseEnter={runDecode}
      >
        <span className="live-title-text">{displayText}</span>
        {kanji && (
          <span className="live-title-kanji-badge font-jp" aria-hidden="true">
            <span className="live-title-pulse-dot" />
            {kanji}
          </span>
        )}
      </h2>
      <div className="live-title-ink-line" aria-hidden="true" />
    </motion.div>
  );
};
