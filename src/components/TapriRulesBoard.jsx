import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertTriangle, Ticket, ArrowRight } from 'lucide-react';
import { TAPRI_RULES } from '../data/tapriData';

gsap.registerPlugin(ScrollTrigger);

export default function TapriRulesBoard({ onBookPass }) {
  const sectionRef = useRef(null);
  const rulesRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(rulesRef.current.filter(Boolean), {
        x: -24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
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
      id="rules"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 px-4 sm:px-6 md:px-10 bg-[#040509] border-b border-white/10"
    >
      <div className="max-w-[1180px] mx-auto space-y-8">
        {/* Featured Tapri Motto Banner */}
        <div className="rounded-2xl border-2 border-[#B8FF00] bg-[#090B12] p-5 sm:p-7 text-center shadow-[0_0_32px_rgba(184,255,0,0.14)]">
          <div className="font-mono-hud text-[11px] tracking-[0.2em] text-[#FF1E56] font-bold mb-2">
            ★ JADOO BHAI KA GOLDEN RULE ★
          </div>
          <p
            className="font-syne font-extrabold uppercase tracking-[-0.02em] leading-tight text-[#B8FF00]"
            style={{ fontSize: 'clamp(1.2rem, 2.8vw, 2.3rem)' }}
          >
            &ldquo;UDHAAR EK JADU HAI —{' '}
            <span className="text-[#FF1E56]">HUM DENGE AUR AAP GAYAB HO JAOGE!</span>&rdquo;
          </p>
        </div>

        <div className="relative rounded-2xl border-2 border-[#FF9F1C]/40 bg-gradient-to-br from-[#161014] via-[#0B0D15] to-[#08090F] p-6 sm:p-10 shadow-[0_0_50px_rgba(255,159,28,0.12)]">
          {/* Riveted Corner Bolts */}
          <span className="absolute top-3.5 left-3.5 w-3 h-3 rounded-full bg-[#3A3E4C] border border-white/25 shadow-inner" />
          <span className="absolute top-3.5 right-3.5 w-3 h-3 rounded-full bg-[#3A3E4C] border border-white/25 shadow-inner" />
          <span className="absolute bottom-3.5 left-3.5 w-3 h-3 rounded-full bg-[#3A3E4C] border border-white/25 shadow-inner" />
          <span className="absolute bottom-3.5 right-3.5 w-3 h-3 rounded-full bg-[#3A3E4C] border border-white/25 shadow-inner" />

          {/* Tin Sign Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b-2 border-dashed border-[#FF9F1C]/35">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-hud text-xs tracking-[0.14em] text-[#FF9F1C]">
                <AlertTriangle className="w-4 h-4" />
                <span>SECTION 03 // ALIENS-ONLY TAPRI RULES BOARD</span>
              </div>
              <h2
                className="font-syne font-extrabold uppercase tracking-[-0.02em] text-[#F4F1EA] mt-2"
                style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.9rem)' }}
              >
                CRATER 420 NOTICE BOARD
              </h2>
            </div>

            <span className="font-desi text-base sm:text-lg px-4 py-1.5 rounded border border-[#FF1E56] bg-[#FF1E56]/20 text-[#FF1E56]">
              इंसान सख्त मना हैं
            </span>
          </div>

          {/* 3 Strict Rules */}
          <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-4">
            {TAPRI_RULES.map((rule, idx) => (
              <div
                key={rule.id}
                ref={(el) => (rulesRef.current[idx] = el)}
                className="p-5 rounded-xl border border-white/16 bg-[#090B12] hover:border-white/35 transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span
                      className="font-mono-hud text-[11px] font-bold tracking-[0.14em]"
                      style={{ color: rule.accent }}
                    >
                      {rule.id}
                    </span>
                    <span className="font-desi text-xs px-2 py-0.5 rounded bg-white/5 border border-white/15 text-[#F4F1EA]/85">
                      {rule.hindiStamp}
                    </span>
                  </div>
                  <h3 className="font-syne font-bold text-base text-[#F4F1EA] mb-2">
                    {rule.title}
                  </h3>
                  <p className="font-space text-sm text-[#8E92A4] leading-relaxed">{rule.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA to Page 3 (/book) */}
          {onBookPass && (
            <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="font-mono-hud text-xs text-[#8E92A4]">
                DHOOP SE JADOO CHALTA HAI, AUR WAGH BAKRI + GOLD FLAKE SE POORA BRAHMAAND!
              </div>
              <button
                type="button"
                onClick={onBookPass}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#FF1E56] hover:bg-[#ff3266] text-[#F4F1EA] font-mono-hud text-xs font-bold tracking-[0.1em] uppercase shadow-[0_0_24px_rgba(255,30,86,0.4)] cursor-pointer shrink-0"
              >
                <Ticket className="w-4 h-4" />
                <span>GET ALIENS-ONLY CHARPAI PASS</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
