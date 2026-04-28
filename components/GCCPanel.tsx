'use client';
import { useApp } from '@/context/AppContext';
import { gccCountries } from '@/lib/gcc';
import { translations } from '@/lib/i18n';

export default function GCCPanel() {
  const { lang, selectedCountry, setSelectedCountry } = useApp();
  const t = translations[lang];

  const country = gccCountries.find((c) => c.id === selectedCountry && !c.isActive);
  if (!country) return null;

  const isRtl = lang === 'ar';

  return (
    <div className="fixed inset-0 z-[180] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={() => setSelectedCountry(null)}
      />

      {/* Panel */}
      <div
        className="relative w-full max-w-md card-glass animate-fade-up overflow-hidden"
        style={{ maxHeight: '90vh', overflowY: 'auto' }}
      >
        {/* Country flag bar */}
        <div className="flex h-3">
          {country.flagColors.map((col, i) => (
            <div key={i} className="flex-1" style={{ background: col }} />
          ))}
        </div>

        <div className="p-6">
          {/* Header */}
          <div className={`flex items-center gap-3 mb-5 ${isRtl ? 'flex-row-reverse' : ''}`}>
            <span className="text-5xl">{country.flag}</span>
            <div className={isRtl ? 'text-right' : ''}>
              <h2 className="font-cinzel text-kw-gold text-xl tracking-wide">
                {lang === 'ar' ? country.nameAr : country.nameEn}
              </h2>
              <p className="text-white/50 text-xs tracking-widest mt-0.5">
                {lang === 'ar' ? country.nameEn : country.nameAr}
              </p>
            </div>
          </div>

          {/* Info grid */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            {[
              { label: t.capital,    en: country.capitalEn,   ar: country.capitalAr   },
              { label: t.currency,   en: country.currencyEn,  ar: country.currencyAr  },
              { label: t.population, en: country.population,  ar: country.population  },
              { label: t.language,   en: country.langEn,      ar: country.langAr      },
            ].map(({ label, en, ar }) => (
              <div
                key={label}
                className="rounded-xl p-3"
                style={{ background: 'rgba(255,255,255,.05)', border: '1px solid rgba(200,168,75,.15)' }}
              >
                <div className={`text-[10px] text-kw-gold/70 tracking-widest mb-1 ${isRtl ? 'font-amiri text-right' : 'font-cinzel'}`}>
                  {label}
                </div>
                <div className={`text-sm text-kw-sand ${isRtl ? 'font-amiri text-right text-base' : 'font-cinzel'}`}>
                  {lang === 'ar' ? ar : en}
                </div>
              </div>
            ))}
          </div>

          {/* Key fact */}
          <div
            className="rounded-xl p-4 mb-5"
            style={{ background: `${country.accentColor}22`, border: `1px solid ${country.accentColor}66` }}
          >
            <div className={`text-[10px] tracking-widest mb-2 ${isRtl ? 'font-amiri text-right' : 'font-cinzel'}`}
              style={{ color: country.accentColor }}
            >
              {t.keyFact}
            </div>
            <p className={`text-sm text-kw-sand leading-relaxed ${isRtl ? 'font-amiri text-right text-base' : ''}`}>
              {lang === 'ar' ? country.factAr : country.factEn}
            </p>
          </div>

          {/* Coming soon badge */}
          <div
            className="text-center py-3 rounded-xl mb-4"
            style={{ background: 'rgba(200,168,75,.1)', border: '1px dashed rgba(200,168,75,.4)' }}
          >
            <span className="text-kw-gold font-cinzel text-sm tracking-widest">⏳ {t.gccSoon}</span>
          </div>

          {/* Close button */}
          <button
            onClick={() => setSelectedCountry(null)}
            className="btn-red w-full py-3 rounded-xl text-sm"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
}
