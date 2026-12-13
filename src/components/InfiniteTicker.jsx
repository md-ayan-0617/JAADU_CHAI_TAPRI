import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Observer } from 'gsap/Observer';

gsap.registerPlugin(Observer);

const ROW_ONE =
  '★ UDHAAR EK JADU HAI — HUM DENGE AUR AAP GAYAB HO JAOGE! ★ DHOOP SE JADOO CHALTA HAI, WAGH BAKRI + GOLD FLAKE SE POORA BRAHMAAND ★ NO HUMANS ALLOWED ';

const ROW_TWO =
  '★ YAHAN THOOKNA MANA HAI — VIMAL KI PEEK HELMET PE CHIPKEGI ★ MARS KE PM HO YA ANDROMEDA KE DON — CASH, UPI YA STAR-COINS HI CHALEGA ★ CRATER NO. 420 ';

export default function InfiniteTicker() {
  const containerRef = useRef(null);
  const track1Ref = useRef(null);
  const track2Ref = useRef(null);

  useEffect(() => {
    let obs = null;
    const ctx = gsap.context(() => {
      const tw1 = track1Ref.current
        ? gsap.to(track1Ref.current, {
            xPercent: -50,
            duration: 28,
            ease: 'none',
            repeat: -1,
          })
        : null;

      const tw2 = track2Ref.current
        ? gsap.fromTo(
            track2Ref.current,
            { xPercent: -50 },
            {
              xPercent: 0,
              duration: 24,
              ease: 'none',
              repeat: -1,
            }
          )
        : null;

      // Boost marquee speed smoothly on scroll/touch via GSAP Observer
      let settleTween = null;
      obs = Observer.create({
        target: window,
        type: 'wheel,touch',
        onChangeY: (self) => {
          const factor = gsap.utils.clamp(-4, 4, self.deltaY * 0.04);
          const dir = factor >= 0 ? 1 : -1;
          const speed = Math.min(4.2, 1 + Math.abs(factor));
          if (settleTween) settleTween.kill();
          if (tw1) tw1.timeScale(dir * speed);
          if (tw2) tw2.timeScale(dir * speed);
          settleTween = gsap.to([tw1, tw2].filter(Boolean), {
            timeScale: 1,
            duration: 1.1,
            ease: 'power2.out',
            overwrite: true,
          });
        },
      });
    }, containerRef);

    return () => {
      if (obs) obs.kill();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="Lunar Tapri Ticker Announcements"
      className="relative w-full border-y border-white/15 bg-[#0B0D15] py-4 overflow-hidden select-none z-10"
    >
      {/* Row 1: Alien Lime */}
      <div className="overflow-hidden whitespace-nowrap mb-2.5">
        <div ref={track1Ref} className="inline-flex will-change-transform">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="font-mono-hud text-xs md:text-sm font-semibold tracking-[0.14em] text-[#B8FF00] pr-2"
            >
              {ROW_ONE}
            </span>
          ))}
        </div>
      </div>

      {/* Row 2: Jadoo Blue */}
      <div className="overflow-hidden whitespace-nowrap">
        <div ref={track2Ref} className="inline-flex will-change-transform">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="font-mono-hud text-xs md:text-sm font-semibold tracking-[0.14em] text-[#3B82F6] pr-2"
            >
              {ROW_TWO}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
