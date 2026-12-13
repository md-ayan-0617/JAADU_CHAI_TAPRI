import { useEffect, useRef, useState } from 'react';
import Spline from '@splinetool/react-spline';
import gsap from 'gsap';
import { Mouse } from 'lucide-react';
import { hideSplineBakedText, removeSplineWatermark } from '../utils/splineHelpers';

export default function HeroEarth() {
  const [splineError, setSplineError] = useState(false);
  const heroRef = useRef(null);
  const splineWrapRef = useRef(null);
  const quoteRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (quoteRef.current) {
        gsap.fromTo(
          quoteRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: 0.25 }
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleSplineLoad = (splineApp) => {
    hideSplineBakedText(splineApp);
    removeSplineWatermark(splineWrapRef.current);
    setTimeout(() => removeSplineWatermark(splineWrapRef.current), 250);
  };

  const scrollBelowFold = () => {
    const el = document.querySelector('#owner');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      aria-label="3D Orbit Earth Stage"
      className="relative w-full h-screen min-h-[640px] overflow-hidden bg-[#040509] select-none"
      style={{ touchAction: 'pan-y' }}
    >
      {/* Clean Overflow-Clipped 3D Spline Earth Stage */}
      <div
        ref={splineWrapRef}
        data-cursor="spin"
        className="absolute inset-x-0 top-0 -bottom-[80px] z-10 pointer-events-none md:pointer-events-auto overflow-hidden"
        style={{ touchAction: 'pan-y' }}
      >
        <div
          className="w-full h-full pointer-events-none md:pointer-events-auto"
          style={{ touchAction: 'pan-y' }}
        >
          {!splineError ? (
            <Spline
              scene="https://prod.spline.design/dnt8QG7XgxMKLApX/scene.splinecode"
              onLoad={handleSplineLoad}
              onError={() => setSplineError(true)}
              className="w-full h-full"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_50%_48%,rgba(59,130,246,0.28),#040509_62%)]">
              <div className="w-72 h-72 rounded-full border border-[#3B82F6]/40 bg-[radial-gradient(circle_at_35%_30%,#3B82F6,#0b1d45_55%,#040509_90%)] shadow-[0_0_90px_rgba(59,130,246,0.45)]" />
            </div>
          )}
        </div>
      </div>

      {/* ONLY Single Centered 2-Line Punchline Above Upper-Center Earth */}
      <div className="absolute inset-x-0 top-[18%] sm:top-[20%] z-20 px-4 flex justify-center pointer-events-none">
        <h1
          ref={quoteRef}
          className="text-center font-space font-medium uppercase tracking-[0.06em] leading-[1.25] text-[#F4F1EA]"
          style={{ fontSize: 'clamp(1.15rem, 3.1vw, 3.0rem)' }}
        >
          <span className="block">DHARTI GOL HAI,</span>
          <span className="block">AUR HAMARI CHAI ANMOL HAI.</span>
        </h1>
      </div>

      {/* Subtle Bottom Center Scroll-Down Mouse Icon Only (opacity-50, no text) */}
      <button
        type="button"
        onClick={scrollBelowFold}
        aria-label="Scroll down"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 p-2 text-[#F4F1EA] opacity-50 hover:opacity-85 transition-opacity cursor-pointer animate-bounce"
      >
        <Mouse className="w-6 h-6" strokeWidth={1.6} />
      </button>
    </section>
  );
}
