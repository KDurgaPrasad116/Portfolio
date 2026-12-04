import React, { useEffect, useRef } from 'react';

export const InteractiveCanvas = ({ ambientEnabled = true }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -1000, y: -1000, vx: 0, vy: 0, lastX: -1000, lastY: -1000, radius: 170 };
    const ripples = [];
    const petals = [];
    const nodes = [];

    const nodeCount = Math.min(Math.floor(window.innerWidth / 34), 38);
    const petalCount = ambientEnabled ? Math.min(Math.floor(window.innerWidth / 42), 28) : 0;

    // Neural constellation nodes
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        baseRadius: Math.random() * 1.4 + 0.7,
        color:
          i % 4 === 0
            ? 'rgba(255, 56, 56, 0.65)'
            : i % 7 === 0
            ? 'rgba(255, 110, 74, 0.55)'
            : 'rgba(255, 255, 255, 0.2)',
      });
    }

    const createPetal = (x, y, burst = false) => {
      const palette = [
        'rgba(255, 92, 118, 0.65)', // crimson sakura
        'rgba(255, 165, 180, 0.5)', // soft blossom
        'rgba(255, 56, 56, 0.6)',   // vermilion
        'rgba(255, 145, 66, 0.45)', // ember gold
      ];
      return {
        x: x ?? Math.random() * width,
        y: y ?? Math.random() * height,
        vx: burst ? (Math.random() - 0.5) * 4.5 : -0.35 - Math.random() * 0.55,
        vy: burst ? (Math.random() - 0.7) * 4.5 : 0.45 + Math.random() * 0.65,
        size: 4 + Math.random() * 5,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.035,
        flutter: Math.random() * Math.PI * 2,
        flutterSpeed: 0.02 + Math.random() * 0.03,
        color: palette[Math.floor(Math.random() * palette.length)],
        burst,
        life: burst ? 1 : Infinity,
      };
    };

    for (let i = 0; i < petalCount; i++) {
      petals.push(createPetal());
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      if (mouse.lastX > 0) {
        mouse.vx = (e.clientX - mouse.lastX) * 0.15;
        mouse.vy = (e.clientY - mouse.lastY) * 0.15;
      }
      mouse.lastX = e.clientX;
      mouse.lastY = e.clientY;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
      mouse.vx = 0;
      mouse.vy = 0;
    };

    const handleClick = (e) => {
      // Spawn Zen water/ink ripple (波紋)
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 4,
        maxRadius: 110,
        alpha: 0.45,
      });
    };

    const handleSakuraBurst = (e) => {
      const originX = e.detail?.x ?? width / 2;
      const originY = e.detail?.y ?? height / 3;
      for (let i = 0; i < 18; i++) {
        petals.push(createPetal(originX, originY, true));
      }
      ripples.push({
        x: originX,
        y: originY,
        radius: 6,
        maxRadius: 180,
        alpha: 0.6,
      });
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('click', handleClick);
    window.addEventListener('sakura-burst', handleSakuraBurst);
    document.addEventListener('mouseleave', handleMouseLeave);

    const drawPetal = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      const tumble = Math.cos(p.flutter);
      ctx.scale(1, Math.max(0.25, Math.abs(tumble)));
      ctx.globalAlpha = p.burst ? Math.max(0, p.life) : 0.85;

      // Stylized sakura petal shape
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.8, -p.size * 0.4, p.size * 0.65, p.size * 0.7, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.65, p.size * 0.7, -p.size * 0.8, -p.size * 0.4, 0, -p.size);
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle interactive lantern cursor spotlight
      if (mouse.x > 0 && mouse.y > 0) {
        const spotGradient = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          mouse.radius
        );
        spotGradient.addColorStop(0, 'rgba(255, 56, 56, 0.055)');
        spotGradient.addColorStop(0.5, 'rgba(255, 94, 54, 0.02)');
        spotGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = spotGradient;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, mouse.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw expanding Zen ripples (波紋)
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 2.6;
        r.alpha *= 0.955;

        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 68, 68, ${r.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        if (r.radius > 22) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius * 0.62, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 165, 180, ${r.alpha * 0.5})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        if (r.alpha < 0.015 || r.radius > r.maxRadius) {
          ripples.splice(i, 1);
        }
      }

      // Neural constellation nodes
      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          p.x -= Math.cos(angle) * force * 1.4;
          p.y -= Math.sin(angle) * force * 1.4;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.baseRadius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const p2 = nodes[j];
          const distBetween = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (distBetween < 125) {
            const alpha = (1 - distBetween / 125) * 0.11;
            ctx.strokeStyle = `rgba(255, 75, 75, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Drifting sakura petals with mouse wind turbulence
      for (let i = petals.length - 1; i >= 0; i--) {
        const pt = petals[i];
        pt.flutter += pt.flutterSpeed;
        pt.angle += pt.spin;

        // Apply subtle wind from mouse movement
        const dx = pt.x - mouse.x;
        const dy = pt.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 140) {
          const push = (140 - dist) / 140;
          pt.x += mouse.vx * push * 0.65 + (dx / (dist || 1)) * push * 0.8;
          pt.y += mouse.vy * push * 0.65 + (dy / (dist || 1)) * push * 0.8;
        }

        pt.x += pt.vx + Math.sin(pt.flutter) * 0.35;
        pt.y += pt.vy;

        if (pt.burst) {
          pt.vy += 0.06; // slight gravity for burst petals
          pt.vx *= 0.985;
          pt.life -= 0.012;
          if (pt.life <= 0) {
            petals.splice(i, 1);
            continue;
          }
        } else {
          if (pt.y > height + 20) {
            pt.y = -15;
            pt.x = Math.random() * (width + 120);
          }
          if (pt.x < -20) {
            pt.x = width + 15;
          }
        }

        drawPetal(pt);
      }

      mouse.vx *= 0.9;
      mouse.vy *= 0.9;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('sakura-burst', handleSakuraBurst);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [ambientEnabled]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
        opacity: 0.9,
      }}
    />
  );
};
