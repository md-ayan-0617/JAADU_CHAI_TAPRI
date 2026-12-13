import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const [lunarTime, setLunarTime] = useState(() =>
    new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    })
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setLunarTime(
        new Date().toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full bg-[#040509] pt-16 pb-10 px-4 sm:px-6 md:px-10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        {/* Top Metadata & Back To Orbit */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-10 border-b border-white/10">
          <div className="space-y-1.5">
            <div className="font-mono-hud text-xs tracking-[0.14em] text-[#3B82F6]">
              SEA OF TRANQUILLITY • CRATER NO. 420 • LAT 0.67408° N, LON 23.47297° E
            </div>
            <div className="font-mono-hud text-xs text-[#8E92A4]">
              LUNAR TAPRI STANDARD TIME: <span className="text-[#B8FF00]">{lunarTime} IST</span> •
              GRAVITY 1.62 m/s²
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 bg-[#0B0D15] hover:border-[#B8FF00] hover:text-[#B8FF00] font-mono-hud text-xs tracking-[0.12em] text-[#F4F1EA] transition-colors self-start sm:self-auto cursor-pointer"
          >
            <span>BACK TO ORBIT</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Giant Full-Width Brutalist Wordmark */}
        <div className="pt-8 pb-4 select-none overflow-hidden">
          <div
            className="font-syne font-extrabold uppercase tracking-[-0.04em] leading-[0.9] text-center whitespace-nowrap text-[#F4F1EA]"
            style={{ fontSize: 'clamp(1.0rem, 4.6vw, 4.6rem)' }}
          >
            JADOO PAN THELA <span className="text-[#FF1E56]">•</span>{' '}
            <span className="text-[#3B82F6]">2003</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 font-mono-hud text-[10px] tracking-[0.12em] text-[#8E92A4]">
          <span>© 2003–2026 USTAD JADOO LUNAR HOSPITALITY. NO UDHAAR.</span>
          <span className="font-desi text-xs text-[#FF9F1C]">सब कुछ जादू है • CRATER 420</span>
        </div>
      </div>
    </footer>
  );
}
