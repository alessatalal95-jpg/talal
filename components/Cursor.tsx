'use client';
import { useEffect, useRef } from 'react';

export default function Cursor() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      el.style.left = `${e.clientX}px`;
      el.style.top  = `${e.clientY}px`;
    };
    const onDown = () => { el.style.transform = 'translate(-50%,-50%) scale(.82)'; };
    const onUp   = () => { el.style.transform = 'translate(-50%,-50%) scale(1)';   };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup',   onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup',   onUp);
    };
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 52 33"
      xmlns="http://www.w3.org/2000/svg"
      className="fixed pointer-events-none z-[9999] w-[52px] h-[33px]"
      style={{
        top: 0, left: 0,
        transform: 'translate(-50%,-50%)',
        filter: 'drop-shadow(0 2px 8px rgba(0,0,0,.7))',
        transition: 'transform .06s ease',
      }}
    >
      <rect x="0" y="0"  width="52" height="11" fill="#007A3D" />
      <rect x="0" y="11" width="52" height="11" fill="#FFFFFF" />
      <rect x="0" y="22" width="52" height="11" fill="#CE1126" />
      <polygon points="0,0 16,8.5 16,24.5 0,33" fill="#000000" />
    </svg>
  );
}
