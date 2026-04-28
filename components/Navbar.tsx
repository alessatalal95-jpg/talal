'use client';
import { useApp } from '@/context/AppContext';
import { translations } from '@/lib/i18n';

export default function Navbar() {
  const { lang, setLang, sidebarOpen, setSidebarOpen } = useApp();
  const t = translations[lang];

  return (
    <nav
      className="fixed top-[6px] left-0 right-0 z-[200] h-[52px] flex items-center justify-between px-4"
      style={{
        background: 'rgba(10,22,40,.92)',
        borderBottom: '1px solid rgba(200,168,75,.25)',
        backdropFilter: 'blur(14px)',
      }}
    >
      {/* GCC sidebar toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-kw-gold font-cinzel text-sm tracking-widest transition-all hover:bg-white/10"
        style={{ border: '1px solid rgba(200,168,75,.3)' }}
        aria-label="Toggle GCC sidebar"
      >
        <span className="text-lg leading-none">☰</span>
        <span className="hidden sm:inline">{t.gccMenu}</span>
      </button>

      {/* Brand */}
      <div className="absolute left-1/2 -translate-x-1/2 text-center select-none">
        <div className="font-cinzel text-kw-gold font-bold tracking-[3px] text-sm sm:text-base leading-tight">
          {t.brand}
        </div>
        <div className="text-[10px] text-white/40 tracking-[2px] leading-tight hidden sm:block">
          {t.subtitle}
        </div>
      </div>

      {/* Language toggle */}
      <div
        className="flex items-center rounded-lg overflow-hidden"
        style={{ border: '1px solid rgba(200,168,75,.3)' }}
      >
        {(['en', 'ar'] as const).map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            className={`px-3 py-1.5 text-xs font-cinzel tracking-widest transition-all ${
              lang === l
                ? 'bg-kw-green text-kw-gold'
                : 'text-white/60 hover:bg-white/10'
            }`}
          >
            {l === 'en' ? 'EN' : 'ع'}
          </button>
        ))}
      </div>
    </nav>
  );
}
