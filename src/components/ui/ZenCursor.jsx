import React, { useEffect, useRef, useState } from 'react';
import './ZenCursor.css';

export const ZenCursor = () => {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only enable on fine pointer (mouse/trackpad) devices
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target;
      const isInteractive = Boolean(
        target?.closest?.('a, button, input, textarea, .project-row-card, .stat-card, .skill-pill')
      );
      setHovering(isInteractive);
    };

    const onMouseLeave = () => setVisible(false);

    const loop = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <>
      <div
        ref={ringRef}
        className={`zen-cursor-ring ${hovering ? 'is-hovering' : ''}`}
        aria-hidden="true"
      />
      <div
        ref={dotRef}
        className={`zen-cursor-dot ${hovering ? 'is-hovering' : ''}`}
        aria-hidden="true"
      />
    </>
  );
};
