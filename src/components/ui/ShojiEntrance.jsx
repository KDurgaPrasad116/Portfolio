import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { zenAudio } from '../../utils/zenAudioEngine';
import './ShojiEntrance.css';

export const ShojiEntrance = ({ openTrigger = 0, onEntered }) => {
  const [phase, setPhase] = useState('closed'); // 'closed' | 'opening' | 'done'

  useEffect(() => {
    setPhase('closed');
    const autoTimer = setTimeout(() => {
      setPhase((prev) => {
        if (prev === 'closed') {
          zenAudio.playShojiSlideSound();
          return 'opening';
        }
        return prev;
      });
    }, 1150);

    return () => clearTimeout(autoTimer);
  }, [openTrigger]);

  useEffect(() => {
    if (phase !== 'opening') return;
    const doneTimer = setTimeout(() => {
      setPhase('done');
    }, 1350);
    return () => clearTimeout(doneTimer);
  }, [phase]);

  const handleEnterClick = () => {
    if (phase === 'closed') {
      zenAudio.playShojiSlideSound();
      setPhase('opening');
      window.dispatchEvent(
        new CustomEvent('sakura-burst', {
          detail: { x: window.innerWidth / 2, y: window.innerHeight / 2 },
        })
      );
      onEntered?.();
    }
  };

  if (phase === 'done') return null;

  const isOpening = phase === 'opening';

  return (
    <AnimatePresence>
      <div
        className={`shoji-entrance-overlay ${isOpening ? 'is-opening' : ''}`}
        onClick={handleEnterClick}
        role="presentation"
      >
        {/* Warm Lantern Glow behind the seam */}
        <motion.div
          className="shoji-seam-glow"
          animate={{ opacity: isOpening ? 0 : [0.35, 0.75, 0.35] }}
          transition={{ duration: 2.2, repeat: isOpening ? 0 : Infinity, ease: 'easeInOut' }}
        />

        {/* Left Shoji Sliding Door */}
        <motion.div
          className="shoji-door shoji-door-left"
          initial={{ x: 0 }}
          animate={{ x: isOpening ? '-100%' : 0 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="shoji-lattice-grid" />
          <div className="shoji-wood-frame-edge shoji-edge-right" />
        </motion.div>

        {/* Right Shoji Sliding Door */}
        <motion.div
          className="shoji-door shoji-door-right"
          initial={{ x: 0 }}
          animate={{ x: isOpening ? '100%' : 0 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="shoji-lattice-grid" />
          <div className="shoji-wood-frame-edge shoji-edge-left" />
        </motion.div>

        {/* Center Crest / Welcome Prompt */}
        <motion.div
          className="shoji-center-crest"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{
            opacity: isOpening ? 0 : 1,
            scale: isOpening ? 1.08 : 1,
          }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="shoji-hanko-large font-jp">創</div>
          <div className="shoji-welcome-jp font-jp">ようこそ</div>
          <div className="shoji-welcome-sub font-mono">K DURGA PRASAD // ENTER</div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
