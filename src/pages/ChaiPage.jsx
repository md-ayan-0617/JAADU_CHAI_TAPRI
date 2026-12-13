import { useEffect, useRef, useState } from 'react';
import Spline from '@splinetool/react-spline';
import { ArrowDown } from 'lucide-react';
import InfiniteTicker from '../components/InfiniteTicker';
import TapriMenu from '../components/TapriMenu';
import WalkmanPlayer from '../components/WalkmanPlayer';
import TapriRulesBoard from '../components/TapriRulesBoard';
import { removeSplineWatermark } from '../utils/splineHelpers';

export default function ChaiPage({
  cart,
  onAddToCart,
  onUpdateQty,
  onClearCart,
  isCartOpen,
  setIsCartOpen,
  onNavigate,
}) {
  const [splineLoaded, setSplineLoaded] = useState(false);
  const [splineError, setSplineError] = useState(false);
  const [useFallbackBackdropText, setUseFallbackBackdropText] = useState(false);
  const splineWrapRef = useRef(null);

  useEffect(() => {
    if (splineLoaded) return;
    const safety = setTimeout(() => {
      setSplineLoaded(true);
      setUseFallbackBackdropText(true);
    }, 7000);
    return () => clearTimeout(safety);
  }, [splineLoaded]);

  const handleSplineLoad = (splineApp) => {
    setSplineLoaded(true);
    removeSplineWatermark(splineWrapRef.current);
    setTimeout(() => removeSplineWatermark(splineWrapRef.current), 250);

    let replacedEditableText = false;

    try {
      const objects = splineApp?.getAllObjects ? splineApp.getAllObjects() : [];
      objects.forEach((obj) => {
        const name = (obj?.name || '').toLowerCase();
        const rawText = typeof obj?.text === 'string' ? obj.text : '';
        const upperText = rawText.toUpperCase();

        // 1. Attempt live editable Spline Text property replacement
        if (upperText.includes('TICK') || upperText.includes('TOCK')) {
          let nextText = rawText.replace(/TICK/gi, 'JADOO').replace(/TOCK/gi, 'CHAI TAPRI');
          obj.text = nextText;
          if (obj.scale) {
            obj.scale.x *= 0.75;
            obj.scale.y *= 0.75;
          }
          replacedEditableText = true;
        }
        // 2. Hide baked TICK/TOCK image-plane meshes ("Mask group*") & stray Scroll Down badge
        else if (
          name.includes('tick') ||
          name.includes('tock') ||
          name.includes('mask group') ||
          name.includes('group 100')
        ) {
          obj.visible = false;
        }
      });

      // Fallback when scene text is baked meshes/textures: hide dark backdrop plane & make scene transparent
      // so the giant layered HTML "JADOO CHAI TAPRI" sits cleanly BEHIND the floating 3D prism Cube
      if (!replacedEditableText) {
        setUseFallbackBackdropText(true);
        if (typeof splineApp?.setBackgroundColor === 'function') {
          splineApp.setBackgroundColor('rgba(0,0,0,0)');
        }
        const bgRect = splineApp?.findObjectByName?.('Rectangle');
        if (bgRect) {
          bgRect.visible = false;
        }
      }
    } catch {
      setUseFallbackBackdropText(true);
    }
  };

  const scrollToMenu = () => {
    const el = document.querySelector('#menu');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full">
      {/* Page 2 Top Hero: "JADOO CHAI TAPRI" Layered Behind Floating 3D Prism */}
      <section
        aria-label="Jadoo Chai Tapri 3D Stage"
        className="relative w-full h-screen min-h-[680px] overflow-hidden bg-[#0A0B10] select-none"
      >
        {/* Sleek Shutter Preloader */}
        <div
          className={`absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#040509] px-6 transition-opacity duration-1000 pointer-events-none ${
            splineLoaded ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div className="w-full max-w-md border border-[#FF9F1C]/35 bg-[#0B0D15]/95 p-6 hud-scanlines">
            <div className="font-mono-hud text-[11px] tracking-[0.14em] text-[#B8FF00] mb-2">
              CRATER SECTOR 09 // TAPRI COUNTER
            </div>
            <p className="font-mono-hud text-xs sm:text-sm tracking-[0.08em] text-[#F4F1EA]">
              OPENING JADOO TAPRI SHUTTER...
            </p>
            <div className="mt-4 w-full h-1 bg-white/10 overflow-hidden rounded-full">
              <div className="h-full w-2/3 bg-gradient-to-r from-[#FF9F1C] via-[#FF1E56] to-[#B8FF00] animate-pulse" />
            </div>
          </div>
        </div>

        {/* Layered Giant Brutalist "JADOO CHAI TAPRI" Backdrop Text Behind Floating 3D Cube */}
        {useFallbackBackdropText && (
          <div
            aria-hidden="true"
            className="absolute inset-0 z-[5] flex flex-col items-center justify-center pointer-events-none px-4 overflow-hidden"
          >
            {/* Upper Outline Echo Row */}
            <div
              className="uppercase tracking-[0.04em] leading-[0.86] whitespace-nowrap text-transparent opacity-25 select-none"
              style={{
                fontFamily: "'Anton', 'Syne', sans-serif",
                fontSize: 'clamp(3.2rem, 11.5vw, 11.5rem)',
                WebkitTextStroke: '1px rgba(244, 241, 234, 0.35)',
              }}
            >
              JADOO CHAI TAPRI
            </div>

            {/* Primary Solid Center Display Headline */}
            <div
              className="uppercase tracking-[0.04em] leading-[0.9] whitespace-nowrap text-[#F4F1EA]/90 select-none"
              style={{
                fontFamily: "'Anton', 'Syne', sans-serif",
                fontSize: 'clamp(3.2rem, 11.5vw, 11.5rem)',
                textShadow: '0 0 40px rgba(59, 130, 246, 0.2)',
              }}
            >
              JADOO CHAI TAPRI
            </div>

            {/* Lower Outline Echo Row */}
            <div
              className="uppercase tracking-[0.04em] leading-[0.86] whitespace-nowrap text-transparent opacity-25 select-none"
              style={{
                fontFamily: "'Anton', 'Syne', sans-serif",
                fontSize: 'clamp(3.2rem, 11.5vw, 11.5rem)',
                WebkitTextStroke: '1px rgba(244, 241, 234, 0.35)',
              }}
            >
              JADOO CHAI TAPRI
            </div>
          </div>
        )}

        {/* Interactive Spline 3D Scene (z-10 floats in front of backdrop text, watermark clipped) */}
        <div
          ref={splineWrapRef}
          data-cursor="chai"
          className={`absolute inset-x-0 top-0 -bottom-[80px] z-10 md:pointer-events-auto pointer-events-none overflow-hidden transition-opacity duration-1000 ${
            splineLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="w-full h-full scale-[1.06] origin-center overflow-hidden">
            {!splineError ? (
              <Spline
                scene="https://prod.spline.design/I8mrx6VO04yqJ9ym/scene.splinecode"
                onLoad={handleSplineLoad}
                onError={() => {
                  setSplineError(true);
                  setSplineLoaded(true);
                  setUseFallbackBackdropText(true);
                }}
                className="w-full h-full"
              />
            ) : null}
          </div>
        </div>

        {/* Minimal Bottom Scroll Button ONLY */}
        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 pointer-events-auto">
          <button
            type="button"
            onClick={scrollToMenu}
            data-cursor="chai"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 bg-[#0B0D15]/80 hover:border-[#FF9F1C] hover:text-[#FF9F1C] backdrop-blur-md font-mono-hud text-xs font-semibold tracking-[0.1em] text-[#F4F1EA] transition-all cursor-pointer"
          >
            <span>SCROLL TO MENU</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      <InfiniteTicker />

      <TapriMenu
        cart={cart}
        onAddToCart={onAddToCart}
        onUpdateQty={onUpdateQty}
        onClearCart={onClearCart}
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
      />

      <WalkmanPlayer />

      <TapriRulesBoard onBookPass={() => onNavigate('/book')} />
    </div>
  );
}
