'use client';
import { useEffect, useState } from 'react';
import { amirs, Amir } from '@/lib/amirs';
import { useApp } from '@/context/AppContext';
import { translations } from '@/lib/i18n';

function getInitialsSvg(name: string, color: string): string {
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80">
    <circle cx="40" cy="40" r="40" fill="${color}55"/>
    <text x="40" y="52" text-anchor="middle" font-size="26" font-family="serif" fill="${color}" font-weight="bold">${initials}</text>
  </svg>`;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

interface AmirCardProps { amir: Amir; lang: 'en' | 'ar' }

function AmirCard({ amir, lang }: AmirCardProps) {
  const [photoSrc, setPhotoSrc] = useState<string>(getInitialsSvg(amir.nameEn, amir.color));
  const [loaded,   setLoaded]   = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function fetchPhoto() {
      try {
        const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(amir.wikiPage)}&prop=pageimages&format=json&pithumbsize=200&origin=*`;
        const res  = await fetch(url);
        const data = await res.json();
        const pages = data?.query?.pages as Record<string, { thumbnail?: { source: string } }>;
        if (!pages) return;
        const page = Object.values(pages)[0];
        if (!cancelled && page?.thumbnail?.source) {
          setPhotoSrc(page.thumbnail.source);
        }
      } catch {
        // keep fallback initials svg
      }
    }
    fetchPhoto();
    return () => { cancelled = true; };
  }, [amir.wikiPage, amir.nameEn, amir.color]);

  const isCurrent = amir.years.includes('Present');
  const title = lang === 'ar' ? amir.titleAr : amir.titleEn;
  const name  = lang === 'ar' ? amir.nameAr  : amir.nameEn;

  return (
    <div
      className="flex-shrink-0 w-[118px] rounded-xl p-2.5 text-center transition-all duration-250 hover:-translate-y-1.5 hover:scale-[1.04]"
      style={{
        background: 'rgba(10,22,40,.78)',
        border: `1.5px solid ${isCurrent ? amir.color : 'rgba(200,168,75,.3)'}`,
        boxShadow: isCurrent ? `0 0 18px ${amir.color}44` : 'none',
        backdropFilter: 'blur(10px)',
      }}
    >
      {/* Photo */}
      <div
        className="w-[74px] h-[74px] rounded-full mx-auto mb-2 overflow-hidden flex-shrink-0 relative"
        style={{ border: `2.5px solid ${amir.color}` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc}
          alt={amir.nameEn}
          className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setPhotoSrc(getInitialsSvg(amir.nameEn, amir.color));
            setLoaded(true);
          }}
        />
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center"
            style={{ background: `${amir.color}22` }}>
            <div className="w-5 h-5 rounded-full border-2 border-kw-gold/50 border-t-kw-gold animate-spin" />
          </div>
        )}
      </div>

      {/* Arabic name */}
      <div className="font-amiri text-kw-sand text-[13px] leading-snug mb-0.5">{amir.nameAr}</div>
      {/* English name */}
      <div className="font-cinzel text-kw-gold text-[9px] leading-snug tracking-wide mb-1">{name}</div>
      {/* Years */}
      <div className="text-[9px] text-white/50 tracking-wide leading-tight">{amir.years}</div>
      {/* Title */}
      {title && (
        <div className="text-[9px] mt-1 leading-snug"
          style={{ color: amir.color, fontStyle: 'italic' }}>
          {title}
        </div>
      )}
      {isCurrent && (
        <div className="mt-1.5">
          <span className="text-[9px] px-2 py-0.5 rounded-full font-cinzel tracking-widest"
            style={{ background: `${amir.color}33`, color: amir.color, border: `1px solid ${amir.color}66` }}>
            ● CURRENT
          </span>
        </div>
      )}
    </div>
  );
}

export default function AmirsStrip() {
  const { lang } = useApp();
  const t = translations[lang];
  const isRtl = lang === 'ar';

  return (
    <section className="relative z-10 pt-4 pb-2">
      {/* Section title */}
      <div className={`text-center mb-3 ${isRtl ? 'font-amiri' : ''}`}>
        <div className="text-[11px] tracking-[4px] text-kw-gold font-cinzel">{t.amirTitle}</div>
        <div className="font-amiri text-kw-sand/70 text-base mt-0.5">{t.amirSubtitle}</div>
      </div>

      {/* Scrollable strip */}
      <div
        className="flex gap-3 overflow-x-auto px-4 pb-3"
        style={{ scrollbarWidth: 'thin' }}
      >
        {amirs.map((amir) => (
          <AmirCard key={amir.wikiPage} amir={amir} lang={lang} />
        ))}
      </div>

      {/* Divider */}
      <div className="flex items-center gap-3 px-6 mt-2">
        <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(200,168,75,.3),transparent)' }} />
        <span className="text-kw-gold/50 text-sm">◆</span>
        <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(200,168,75,.3),transparent)' }} />
      </div>
    </section>
  );
}
