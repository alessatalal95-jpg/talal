'use client';
import { useApp } from '@/context/AppContext';
import { gccCountries } from '@/lib/gcc';
import { translations } from '@/lib/i18n';

export default function GCCSidebar() {
  const { lang, sidebarOpen, setSidebarOpen, selectedCountry, setSelectedCountry } = useApp();
  const t = translations[lang];

  const handleCountryClick = (id: string) => {
    if (id === 'kuwait') {
      setSelectedCountry(null);
      setSidebarOpen(false);
    } else {
      setSelectedCountry(id);
      setSidebarOpen(false);
    }
  };

  return (
    <>
      {/* Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-[149] bg-black/50 backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-[58px] bottom-0 z-[150] w-[270px] flex flex-col transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } ${lang === 'ar' ? 'right-0 left-auto' : 'left-0'}`}
        style={{
          background: 'rgba(8,18,32,.96)',
          borderRight: lang === 'ar' ? 'none' : '1px solid rgba(200,168,75,.25)',
          borderLeft:  lang === 'ar' ? '1px solid rgba(200,168,75,.25)' : 'none',
          backdropFilter: 'blur(18px)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: '1px solid rgba(200,168,75,.2)' }}
        >
          <span className="font-cinzel text-kw-gold text-sm tracking-widest">{t.gccTitle}</span>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-white/50 hover:text-kw-gold text-lg transition-colors"
          >
            ✕
          </button>
        </div>

        {/* GCC flag strip */}
        <div className="flex h-[4px]">
          {gccCountries.map((c) => (
            <div key={c.id} className="flex-1" style={{ background: c.accentColor }} />
          ))}
        </div>

        {/* Country list */}
        <div className="flex-1 overflow-y-auto py-3 px-3 space-y-2">
          {gccCountries.map((country) => {
            const isActive  = country.isActive;
            const isSelected = selectedCountry === country.id;
            const name = lang === 'ar' ? country.nameAr : country.nameEn;

            return (
              <button
                key={country.id}
                onClick={() => handleCountryClick(country.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                  isActive
                    ? 'bg-kw-green/20 border-kw-green/60 text-kw-gold'
                    : isSelected
                    ? 'bg-white/10 border-kw-gold/60 text-kw-gold'
                    : 'border-white/10 text-white/70 hover:bg-white/8 hover:border-kw-gold/30 hover:text-kw-sand'
                }`}
                style={{ border: `1.5px solid ${isActive ? country.accentColor + '80' : isSelected ? 'rgba(200,168,75,.5)' : 'rgba(255,255,255,.1)'}` }}
              >
                {/* Mini flag */}
                <div
                  className="w-9 h-6 rounded flex-shrink-0 flex flex-col overflow-hidden"
                  style={{ border: '1px solid rgba(255,255,255,.2)' }}
                >
                  {country.flagColors.map((col, i) => (
                    <div key={i} className="flex-1" style={{ background: col }} />
                  ))}
                </div>

                <div className="flex-1 min-w-0">
                  <div className={`text-sm font-cinzel tracking-wide truncate ${lang === 'ar' ? 'font-amiri text-base' : ''}`}>
                    {name}
                  </div>
                  {isActive && (
                    <div className="text-[10px] text-kw-green mt-0.5 tracking-widest">
                      ● {t.gccActive}
                    </div>
                  )}
                </div>

                <span className="text-xl flex-shrink-0">{country.flag}</span>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div
          className="px-5 py-3 text-[10px] text-white/25 tracking-widest text-center"
          style={{ borderTop: '1px solid rgba(200,168,75,.1)' }}
        >
          GULF COOPERATION COUNCIL · 1981
        </div>
      </aside>
    </>
  );
}
