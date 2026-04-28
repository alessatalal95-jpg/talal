'use client';
import { useEffect, useRef } from 'react';

export default function TowersCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let animId: number;
    let t = 0;

    interface Star { x:number; y:number; r:number; a:number; d:number }
    const stars: Star[] = Array.from({ length: 130 }, () => ({
      x: Math.random(), y: Math.random() * 0.55,
      r: Math.random() * 2.2 + 0.5,
      a: Math.random() * 0.8 + 0.1,
      d: Math.random() * 4 + 2,
    }));

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    function drawSky(W: number, H: number) {
      const g = ctx.createLinearGradient(0, 0, 0, H * 0.72);
      g.addColorStop(0,    '#050d1a');
      g.addColorStop(0.35, '#0d2240');
      g.addColorStop(0.65, '#1a3a5c');
      g.addColorStop(0.78, '#7a3a1a');
      g.addColorStop(0.88, '#c7603a');
      g.addColorStop(1,    '#e07830');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H * 0.72);
    }

    function drawMoon(W: number, H: number) {
      ctx.save();
      ctx.shadowColor = 'rgba(255,240,180,.6)'; ctx.shadowBlur = 28;
      ctx.fillStyle = 'rgba(255,240,180,.9)';
      ctx.beginPath(); ctx.arc(W * 0.82, H * 0.08, 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(5,13,26,.85)';
      ctx.beginPath(); ctx.arc(W * 0.82 + 10, H * 0.08 - 4, 18, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function drawStars(W: number, H: number) {
      stars.forEach(s => {
        const blink = 0.5 + 0.5 * Math.sin(t / s.d + s.x * 10);
        ctx.save(); ctx.globalAlpha = s.a * blink;
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });
    }

    function drawSea(W: number, H: number) {
      const g = ctx.createLinearGradient(0, H * 0.72, 0, H);
      g.addColorStop(0, '#0d2240'); g.addColorStop(0.5, '#071428'); g.addColorStop(1, '#030a14');
      ctx.fillStyle = g; ctx.fillRect(0, H * 0.72, W, H * 0.28);
      ctx.save(); ctx.strokeStyle = 'rgba(200,168,75,.07)'; ctx.lineWidth = 1;
      for (let i = 0; i < 16; i++) {
        const wy = H * 0.72 + i * (H * 0.28 / 16);
        ctx.beginPath(); ctx.moveTo(0, wy);
        for (let x = 0; x < W; x += 30) ctx.lineTo(x, wy + 3 * Math.sin(t * 0.9 + x * 0.04 + i));
        ctx.stroke();
      }
      ctx.restore();
    }

    function sphere(x: number, y: number, r: number, c1: string, c2: string) {
      const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.05, x, y, r);
      g.addColorStop(0, c1); g.addColorStop(1, c2);
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = g; ctx.fill();
      ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(x - r * 0.25, y - r * 0.25, r * 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.strokeStyle = 'rgba(200,168,75,.45)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    }

    function drawWindows(cx: number, cy: number, sr: number) {
      ctx.save(); ctx.globalAlpha = 0.7;
      for (let r = 0; r < 4; r++) {
        const phi = (r / 4 - 0.3) * Math.PI * 0.6;
        for (let c = 0; c < 8; c++) {
          if (Math.random() > 0.35) {
            const theta = (c / 8) * Math.PI * 2;
            const lx = cx + sr * 0.75 * Math.cos(theta) * Math.cos(phi);
            const ly = cy + sr * 0.75 * Math.sin(phi);
            ctx.fillStyle = 'rgba(255,220,100,.85)';
            ctx.beginPath(); ctx.arc(lx, ly, 2.5, 0, Math.PI * 2); ctx.fill();
          }
        }
      }
      ctx.restore();
    }

    function drawTowers(W: number, H: number) {
      const cx   = W * 0.5;
      const base = H * 0.71;
      const sc   = Math.min(W / 1200, H / 800) * 1.1;

      // Main tower
      const T1x = cx, T1h = 320 * sc, T1w = 22 * sc;
      const sg1 = ctx.createLinearGradient(T1x - T1w, 0, T1x + T1w, 0);
      sg1.addColorStop(0, '#2a4a6a'); sg1.addColorStop(0.4, '#4a7aa0'); sg1.addColorStop(1, '#1a3050');
      ctx.fillStyle = sg1; ctx.fillRect(T1x - T1w / 2, base - T1h, T1w, T1h);
      sphere(T1x, base - T1h + 40 * sc, 90 * sc, '#4a8ab0', '#0d2240');
      sphere(T1x, base - T1h + 165 * sc, 60 * sc, '#3a7a9a', '#0a1828');
      ctx.strokeStyle = 'rgba(200,168,75,.9)'; ctx.lineWidth = 3 * sc;
      ctx.beginPath(); ctx.moveTo(T1x, base - T1h - 48 * sc); ctx.lineTo(T1x, base - T1h - 10 * sc); ctx.stroke();
      ctx.fillStyle = '#1a3a5c'; ctx.fillRect(T1x - 40 * sc, base - 18 * sc, 80 * sc, 18 * sc);
      drawWindows(T1x, base - T1h + 40 * sc, 90 * sc);

      // Right tower
      const T2x = cx + 190 * sc, T2h = 240 * sc, T2w = 17 * sc;
      const sg2 = ctx.createLinearGradient(T2x - T2w, 0, T2x + T2w, 0);
      sg2.addColorStop(0, '#253d55'); sg2.addColorStop(0.4, '#3d6a8a'); sg2.addColorStop(1, '#162a3a');
      ctx.fillStyle = sg2; ctx.fillRect(T2x - T2w / 2, base - T2h, T2w, T2h);
      sphere(T2x, base - T2h + 45 * sc, 68 * sc, '#3a7090', '#0a1a2a');
      ctx.fillStyle = '#162a3a'; ctx.fillRect(T2x - 30 * sc, base - 14 * sc, 60 * sc, 14 * sc);

      // Left small tower
      const T3x = cx - 180 * sc, T3h = 160 * sc, T3w = 10 * sc;
      const sg3 = ctx.createLinearGradient(T3x - T3w, 0, T3x + T3w, 0);
      sg3.addColorStop(0, '#1e3348'); sg3.addColorStop(0.5, '#2e5070'); sg3.addColorStop(1, '#101e2e');
      ctx.fillStyle = sg3; ctx.fillRect(T3x - T3w / 2, base - T3h, T3w, T3h);
      sphere(T3x, base - T3h + 30 * sc, 28 * sc, '#2a5878', '#08141e');
      ctx.strokeStyle = 'rgba(200,168,75,.7)'; ctx.lineWidth = 2 * sc;
      ctx.beginPath(); ctx.moveTo(T3x, base - T3h - 20 * sc); ctx.lineTo(T3x, base - T3h + 2 * sc); ctx.stroke();
      ctx.fillStyle = '#101e2e'; ctx.fillRect(T3x - 18 * sc, base - 10 * sc, 36 * sc, 10 * sc);
    }

    function drawSkyline(W: number, H: number) {
      const base = H * 0.72;
      const buildings = [
        [W*0.05,base,50,120],[W*0.1,base,35,90],[W*0.15,base,60,160],[W*0.22,base,40,100],
        [W*0.28,base,30,70],[W*0.34,base,45,130],
        [W*0.62,base,30,80],[W*0.68,base,50,140],[W*0.73,base,35,95],
        [W*0.79,base,60,175],[W*0.84,base,40,110],[W*0.93,base,45,120],
      ];
      buildings.forEach(([x,b,w,h]) => {
        ctx.fillStyle = 'rgba(5,15,28,.85)';
        ctx.fillRect(x - w/2, b - h, w, h);
        ctx.fillStyle = 'rgba(255,220,100,.25)';
        for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
          if (Math.random() > 0.45) ctx.fillRect(x - w/2 + 5 + c*10, b - h + 10 + r*22, 6, 10);
        }
      });
    }

    function frame() {
      t += 0.012;
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      drawSky(W, H);
      drawMoon(W, H);
      drawStars(W, H);
      drawSea(W, H);
      drawTowers(W, H);
      drawSkyline(W, H);
      animId = requestAnimationFrame(frame);
    }

    frame();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 w-full h-full pointer-events-none"
    />
  );
}
