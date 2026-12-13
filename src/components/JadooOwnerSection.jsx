import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sun, Zap, Sparkles } from 'lucide-react';
import { JADOO_OWNER_IMAGE } from '../data/tapriData';

gsap.registerPlugin(ScrollTrigger);

export default function JadooOwnerSection({ dhoopLevel, onChargeDhoop }) {
  const sectionRef = useRef(null);
  const watermarkRef = useRef(null);
  const headlineLinesRef = useRef([]);
  const beamRef = useRef(null);
  const cardRef = useRef(null);
  const [beamAnimating, setBeamAnimating] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Outlined Stroke Watermark horizontal scroll scrub
      if (watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { xPercent: 8 },
          {
            xPercent: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }

      // Split-Line Masked Headline Reveal
      gsap.fromTo(
        headlineLinesRef.current.filter(Boolean),
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.06,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const triggerSolarBeam = () => {
    onChargeDhoop();
    if (beamAnimating) return;
    setBeamAnimating(true);

    const tl = gsap.timeline({
      onComplete: () => setBeamAnimating(false),
    });

    if (beamRef.current && cardRef.current) {
      tl.fromTo(
        beamRef.current,
        { xPercent: -130, opacity: 0 },
        { xPercent: 160, opacity: 1, duration: 0.95, ease: 'power2.inOut' }
      ).fromTo(
        cardRef.current,
        { boxShadow: '0 0 0px rgba(59,130,246,0.2)' },
        {
          boxShadow: '0 0 70px rgba(59,130,246,0.75), 0 0 32px rgba(255,159,28,0.5)',
          duration: 0.4,
          yoyo: true,
          repeat: 1,
        },
        0.15
      );
    }
  };

  const isSupercharged = dhoopLevel >= 100;

  return (
    <section
      id="owner"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 px-4 sm:px-6 md:px-10 overflow-hidden bg-[#040509] border-b border-white/10"
    >
      {/* Outlined Stroke Watermark drifting on scroll */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-0 w-full overflow-hidden select-none z-0"
      >
        <div
          ref={watermarkRef}
          className="font-syne font-extrabold uppercase whitespace-nowrap text-[13vw] leading-none watermark-stroke will-change-transform"
        >
          JADOO PAN THELA • 2003 • JADOO PAN THELA • 2003
        </div>
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left: Glowing Blue Rim-Lit Portrait Card */}
        <div className="lg:col-span-5">
          <div
            ref={cardRef}
            data-cursor="jadoo"
            className={`relative group rounded-2xl overflow-hidden border transition-all duration-500 bg-[#0B0D15] ${
              isSupercharged
                ? 'border-blue-500 shadow-[0_0_55px_rgba(59,130,246,0.45)]'
                : 'border-blue-500/40 shadow-[0_0_35px_rgba(59,130,246,0.22)]'
            }`}
          >
            {/* Corner HUD Ticks */}
            <span className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#3B82F6] z-20 pointer-events-none" />
            <span className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-[#3B82F6] z-20 pointer-events-none" />
            <span className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-[#FF9F1C] z-20 pointer-events-none" />
            <span className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-[#FF9F1C] z-20 pointer-events-none" />

            {/* Portrait Frame matching real photo aspect with seamless dark lunar vignette */}
            <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#040509]">
              <img
                src={JADOO_OWNER_IMAGE}
                alt="Ustad Jadoo — proprietor of Jadoo's Lunar Pan Thela"
                className="w-full h-full object-cover object-top contrast-[1.08] brightness-[0.92] saturate-[1.1] transition-transform duration-700 group-hover:scale-[1.03]"
              />
              {/* Seamless dark lunar edge & blue rim-light vignette */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
                  isSupercharged ? 'opacity-100' : 'opacity-90'
                }`}
                style={{
                  background:
                    'radial-gradient(circle at 46% 44%, transparent 38%, rgba(11,13,21,0.72) 76%, rgba(4,5,9,0.96) 100%), linear-gradient(to top, rgba(4,5,9,0.88) 2%, transparent 40%)',
                  boxShadow: 'inset 0 0 42px rgba(59,130,246,0.32)',
                }}
              />

              {/* Golden-Blue Solar Beam Sweep */}
              <div
                ref={beamRef}
                aria-hidden="true"
                className="absolute inset-y-0 -left-1/2 w-1/2 pointer-events-none opacity-0 skew-x-[-18deg]"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(255,159,28,0.5) 35%, rgba(59,130,246,0.85) 60%, transparent 100%)',
                  filter: 'blur(8px)',
                }}
              />
            </div>

            {/* Top Stamp Badges */}
            <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2 z-20 pointer-events-none">
              <span className="font-mono-hud text-[10px] tracking-[0.14em] px-2.5 py-1 rounded bg-[#040509]/80 border border-[#3B82F6]/40 text-[#93C5FD]">
                ID // USTAD-2003
              </span>
              <span className="font-desi text-xs px-3 py-1 rounded bg-[#FF1E56]/90 text-[#F4F1EA] shadow-[0_0_15px_rgba(255,30,86,0.5)]">
                जादू पान भंडार
              </span>
            </div>

            {/* Bottom Telemetry Bar inside Portrait */}
            <div className="p-4 sm:p-5 border-t border-white/10 bg-[#0B0D15]/95 hud-scanlines">
              <div className="flex items-center justify-between text-[11px] font-mono-hud mb-2">
                <span className="text-[#8E92A4]">SOLAR DHOOP METER</span>
                <span className={isSupercharged ? 'text-[#B8FF00] font-semibold' : 'text-[#3B82F6]'}>
                  {dhoopLevel}% {isSupercharged ? '— MAX OVERDRIVE' : '— READY'}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full transition-all duration-500 rounded-full"
                  style={{
                    width: `${dhoopLevel}%`,
                    background: isSupercharged
                      ? 'linear-gradient(90deg, #3B82F6, #B8FF00, #FF9F1C)'
                      : 'linear-gradient(90deg, #1D4ED8, #3B82F6)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Brutalist Editorial Bio */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 font-mono-hud text-xs tracking-[0.14em] text-[#3B82F6] bg-[#3B82F6]/10 border border-[#3B82F6]/30 px-3 py-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SECTION 02 // MEET THE TAPRI PROPRIETOR</span>
          </div>

          <h2
            className="font-syne font-extrabold uppercase tracking-[-0.025em] leading-[1.02] text-[#F4F1EA]"
            style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.6rem)' }}
          >
            <span className="block overflow-hidden">
              <span ref={(el) => (headlineLinesRef.current[0] = el)} className="block">
                THE LEGEND BEHIND
              </span>
            </span>
            <span className="block overflow-hidden">
              <span ref={(el) => (headlineLinesRef.current[1] = el)} className="block">
                THE COUNTER:
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                ref={(el) => (headlineLinesRef.current[2] = el)}
                className="block text-[#3B82F6]"
              >
                USTAD JADOO
              </span>
            </span>
          </h2>

          <p className="font-space text-base md:text-lg text-[#F4F1EA]/85 leading-relaxed max-w-2xl">
            In 2003, he left Rohit on Earth and took two things back to space: a lifelong addiction to
            Bournvita and a deep appreciation for Indian tapri culture. Now parked on the Moon&apos;s
            Sea of Tranquility, Jadoo runs the busiest intergalactic Pan &amp; Chai Thela—built
            exclusively for fellow extraterrestrials, charging his kattha with pure solar
            &lsquo;Dhoop&rsquo; and rejecting all Earthlings at the crater border.
          </p>

          {/* Key Specs Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3.5 border border-white/10 bg-[#0B0D15] hud-scanlines">
              <div className="font-mono-hud text-[10px] text-[#8E92A4] tracking-[0.12em]">
                EX-RESIDENCE
              </div>
              <div className="font-syne font-bold text-sm md:text-base text-[#F4F1EA] mt-1">
                KASAULI, HP
              </div>
            </div>
            <div className="p-3.5 border border-white/10 bg-[#0B0D15] hud-scanlines">
              <div className="font-mono-hud text-[10px] text-[#8E92A4] tracking-[0.12em]">
                SECRET FUEL
              </div>
              <div className="font-syne font-bold text-sm md:text-base text-[#FF9F1C] mt-1">
                DHOOP + BOURNVITA
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1 p-3.5 border border-white/10 bg-[#0B0D15] hud-scanlines">
              <div className="font-mono-hud text-[10px] text-[#8E92A4] tracking-[0.12em]">
                CURRENT SHIFT
              </div>
              <div className="font-syne font-bold text-sm md:text-base text-[#B8FF00] mt-1">
                24/7 LUNAR NIGHT
              </div>
            </div>
          </div>

          {/* Interactive Solar Beam Dhoop Button */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
            <button
              type="button"
              onClick={triggerSolarBeam}
              data-cursor="jadoo"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#60A5FA] hover:to-[#3B82F6] text-[#F4F1EA] font-mono-hud text-xs md:text-sm font-semibold tracking-[0.1em] uppercase shadow-[0_0_28px_rgba(59,130,246,0.45)] transition-all cursor-pointer"
            >
              <Sun className={`w-4 h-4 text-[#FF9F1C] ${beamAnimating ? 'animate-spin' : ''}`} />
              <span>CHARGE JADOO WITH DHOOP</span>
            </button>

            <div
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border font-mono-hud text-xs transition-all ${
                isSupercharged
                  ? 'border-[#B8FF00]/60 bg-[#B8FF00]/10 text-[#B8FF00]'
                  : 'border-white/10 bg-[#0B0D15] text-[#8E92A4]'
              }`}
            >
              <Zap className="w-3.5 h-3.5 shrink-0" />
              <span>
                {isSupercharged
                  ? 'JADOO POWER LEVEL: 100% — EXTRA GULKAND UNLOCKED!'
                  : `JADOO POWER LEVEL: ${dhoopLevel}% — TAP FOR SOLAR DHOOP`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
