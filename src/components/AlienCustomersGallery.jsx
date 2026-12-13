import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Radio, ShieldAlert, ArrowRight } from 'lucide-react';
import { ALIEN_REGULARS } from '../data/tapriData';

gsap.registerPlugin(ScrollTrigger);

export default function AlienCustomersGallery({ onEnterTapri }) {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current.filter(Boolean), {
        y: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 95%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="aliens"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 px-4 sm:px-6 md:px-10 bg-[#040509] border-b border-white/10"
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="font-mono-hud text-xs tracking-[0.14em] text-[#B8FF00] mb-3">
              [ SECTION B // VERIFIED ALIEN REGULARS ONLY ]
            </div>
            <h2
              className="font-syne font-extrabold uppercase tracking-[-0.025em] leading-[1.0] text-[#F4F1EA]"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.8rem)' }}
            >
              EXTRATERESTRIALS <span className="text-[#B8FF00]">ONLY</span> CLUB
            </h2>
          </div>

          <p className="font-mono-hud text-xs text-[#8E92A4] max-w-sm">
            DNA-SCANNED REGULARS FROM ZETA RETICULI, LV-426 CARGO RIGS &amp; MARS PATROL.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ALIEN_REGULARS.map((alien, idx) => (
            <article
              key={alien.id}
              ref={(el) => (cardsRef.current[idx] = el)}
              className="group relative rounded-2xl overflow-hidden border border-white/15 bg-[#0B0D15] flex flex-col justify-between transition-colors hover:border-white/35"
            >
              {/* Portrait */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#040509]">
                {alien.isCutout && (
                  <>
                    {/* Moody Dark-Cosmic Spotlight Backdrop behind Transparent Cutout */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at 50% 42%, ${alien.accent}33 0%, rgba(59,130,246,0.14) 38%, #040509 78%)`,
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-10 top-14 bottom-12 rounded-full blur-2xl opacity-45 pointer-events-none"
                      style={{ backgroundColor: alien.accent }}
                    />
                  </>
                )}
                <img
                  src={alien.image}
                  alt={`${alien.name} — ${alien.origin}`}
                  className={
                    alien.isCutout
                      ? 'relative z-[1] w-full h-full object-contain object-bottom pt-10 px-3 drop-shadow-[0_14px_30px_rgba(4,5,9,0.95)] contrast-[1.06] transition-transform duration-700 group-hover:scale-105'
                      : 'w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105'
                  }
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-[2] bg-gradient-to-t from-[#0B0D15] via-[#0B0D15]/30 to-transparent pointer-events-none"
                />

                <div className="absolute top-4 left-4 right-4 z-[3] flex items-center justify-between gap-2">
                  <span className="font-mono-hud text-[10px] tracking-[0.1em] px-2.5 py-1 bg-[#040509]/85 border border-white/15 text-[#F4F1EA]">
                    {alien.sectorTag}
                  </span>
                  <span
                    className="font-mono-hud text-[10px] px-2 py-1 bg-[#040509]/85 border shrink-0"
                    style={{ borderColor: `${alien.accent}66`, color: alien.accent }}
                  >
                    {alien.visits}
                  </span>
                </div>

                {/* Bottom Identity Overlay */}
                <div className="absolute bottom-4 left-5 right-5 z-[3]">
                  <h3 className="font-syne font-extrabold text-2xl text-[#F4F1EA] chromatic-hover">
                    {alien.name}
                  </h3>
                  <p className="font-mono-hud text-[11px] text-[#8E92A4] mt-0.5">{alien.origin}</p>
                </div>
              </div>

              {/* Quote & Rating */}
              <div className="p-5 sm:p-6 space-y-4 hud-scanlines flex-1 flex flex-col justify-between">
                <blockquote className="font-space text-sm md:text-[15px] text-[#F4F1EA]/90 leading-relaxed italic">
                  &ldquo;{alien.quote}&rdquo;
                </blockquote>

                <div className="pt-4 border-t border-white/10 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-mono-hud">
                    <span className="text-[#8E92A4] inline-flex items-center gap-1.5">
                      <Radio className="w-3 h-3 text-[#3B82F6]" />
                      USUAL ORDER:
                    </span>
                    <span className="text-[#FF9F1C] truncate max-w-[60%] text-right">
                      {alien.favoriteOrder}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-mono-hud text-[10px] tracking-[0.12em] text-[#8E92A4]">
                      TAPRI RATING
                    </span>
                    <div
                      className="flex items-center gap-0.5 text-[#FF9F1C]"
                      aria-label={`${alien.rating} out of 5 stars`}
                    >
                      {Array.from({ length: alien.rating }).map((_, sIdx) => (
                        <Star key={sIdx} className="w-3.5 h-3.5 fill-[#FF9F1C] text-[#FF9F1C]" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* NO HUMANS ALLOWED Biometric Warning Banner + Enter Tapri CTA */}
        <div className="mt-14 rounded-2xl border-2 border-[#FF1E56]/60 bg-gradient-to-r from-[#1a070e] via-[#0B0D15] to-[#081020] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_0_50px_rgba(255,30,86,0.16)] hud-scanlines">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-[#FF1E56]/20 border border-[#FF1E56]/60 text-[#FF1E56] shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 font-mono-hud text-xs tracking-[0.16em] text-[#FF1E56] font-bold">
                <span>BIOMETRIC GATE // NO HUMANS ALLOWED</span>
              </div>
              <h3 className="font-syne font-extrabold text-xl sm:text-2xl text-[#F4F1EA] mt-1">
                HUMANS WILL BE TELEPORTED BACK TO KASAULI IMMEDIATELY.
              </h3>
              <p className="font-space text-sm text-[#8E92A4] mt-1.5 max-w-2xl">
                Extraterrestrials, Star-Truckers, and Moon-Stationed Martians: step inside the
                counter for authentic Indian Chai, Vimal, Rajnigandha &amp; 90s Bollywood hits.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onEnterTapri}
            data-cursor="chai"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#B8FF00] hover:bg-[#ccff33] text-[#040509] font-mono-hud text-xs sm:text-sm font-bold tracking-[0.1em] uppercase shadow-[0_0_30px_rgba(184,255,0,0.45)] transition-all shrink-0 cursor-pointer"
          >
            <span>ENTER JADOO TAPRI (/chai)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
