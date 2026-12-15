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
  const [isPlaying, setIsPlaying] = useState(false);

  const splineWrapRef = useRef(null);
  const cubeAudioRef = useRef(null);
  const timeoutRef = useRef(null);
  const pointerDownRef = useRef({ x: 0, y: 0 });
  const splineHitRef = useRef(false);

  // Cleanly clear timer and stop audio when leaving /chai
  useEffect(() => {
    const audio = cubeAudioRef.current;
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, []);

  const triggerCubeBurst = () => {
    const audio = cubeAudioRef.current;
    if (!audio) return;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    audio.pause();
    audio.currentTime = 0;

    setIsPlaying(true);
    timeoutRef.current = setTimeout(() => {
      audio.pause();
      audio.currentTime = 0;
      setIsPlaying(false);
      timeoutRef.current = null;
    }, 2000);

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
          timeoutRef.current = null;
        }
        setIsPlaying(false);
      });
    }
  };

  const handleSplineMouseDown = (e) => {
    if (e?.target) {
      splineHitRef.current = true;
    }
  };

  const handleWrapPointerDownCapture = (e) => {
    pointerDownRef.current = { x: e.clientX, y: e.clientY };
    splineHitRef.current = false;
  };

  const handleWrapPointerUpCapture = (e) => {
    const dist = Math.hypot(
      e.clientX - pointerDownRef.current.x,
      e.clientY - pointerDownRef.current.y
    );
    if (dist >= 6) return;

    const wrapRect = splineWrapRef.current?.getBoundingClientRect();
    const inCenterCubeZone = wrapRect
      ? Math.abs(e.clientX - (wrapRect.left + wrapRect.width / 2)) <= wrapRect.width * 0.24 &&
        Math.abs(e.clientY - (wrapRect.top + wrapRect.height * 0.48)) <= wrapRect.height * 0.28
      : true;

    if (splineHitRef.current || inCenterCubeZone) {
      triggerCubeBurst();
    }
    splineHitRef.current = false;
  };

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

        if (upperText.includes('TICK') || upperText.includes('TOCK')) {
          const nextText = rawText.replace(/TICK/gi, 'JADOO').replace(/TOCK/gi, 'CHAI TAPRI');
          obj.text = nextText;
          if (obj.scale) {
            obj.scale.x *= 0.75;
            obj.scale.y *= 0.75;
          }
          replacedEditableText = true;
        } else if (
          name.includes('tick') ||
          name.includes('tock') ||
          name.includes('mask group') ||
          name.includes('group 100')
        ) {
          obj.visible = false;
        }
      });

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
      {/* Page 2 Top Hero: Clean 100vh Stage with JADOO CHAI TAPRI 3D Scene */}
      <audio ref={cubeAudioRef} src="/songs/m.mp3" preload="auto" />

      <section
        aria-label="Jadoo Chai Tapri 3D Stage"
        className="relative w-full h-[85svh] min-h-[540px] md:h-screen md:min-h-[680px] overflow-hidden bg-[#0A0B10] select-none"
        style={{ touchAction: 'pan-y' }}
      >
        {/* Sleek Shutter Preloader */}
        <div
          className={`absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#040509] px-6 transition-opacity duration-1000 pointer-events-none ${
            splineLoaded ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div className="w-full max-w-md border border-[#FF9F1C]/35 bg-[#0B0D15] p-6">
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
            <div
              className="uppercase tracking-[0.04em] leading-[0.86] whitespace-nowrap text-transparent opacity-25 select-none text-[clamp(1.9rem,9.2vw,3.8rem)] md:text-[clamp(2.5rem,11.2vw,11.5rem)]"
              style={{
                fontFamily: "'Anton', 'Syne', sans-serif",
                WebkitTextStroke: '1px rgba(244, 241, 234, 0.35)',
              }}
            >
              JADOO CHAI TAPRI
            </div>

            <div
              className="uppercase tracking-[0.04em] leading-[0.9] whitespace-nowrap text-[#F4F1EA]/90 select-none text-[clamp(1.9rem,9.2vw,3.8rem)] md:text-[clamp(2.5rem,11.2vw,11.5rem)]"
              style={{
                fontFamily: "'Anton', 'Syne', sans-serif",
                textShadow: '0 0 40px rgba(59, 130, 246, 0.2)',
              }}
            >
              JADOO CHAI TAPRI
            </div>

            <div
              className="uppercase tracking-[0.04em] leading-[0.86] whitespace-nowrap text-transparent opacity-25 select-none text-[clamp(1.9rem,9.2vw,3.8rem)] md:text-[clamp(2.5rem,11.2vw,11.5rem)]"
              style={{
                fontFamily: "'Anton', 'Syne', sans-serif",
                WebkitTextStroke: '1px rgba(244, 241, 234, 0.35)',
              }}
            >
              JADOO CHAI TAPRI
            </div>
          </div>
        )}

        {/* Interactive Spline 3D Scene (pointer-events-none on mobile for smooth swipe, watermark clipped) */}
        <div
          ref={splineWrapRef}
          data-cursor="play"
          data-cursor-label={isPlaying ? 'JADOO SFX ⚡' : 'TAP CUBE ♪'}
          onPointerDownCapture={handleWrapPointerDownCapture}
          onPointerUpCapture={handleWrapPointerUpCapture}
          className={`absolute inset-x-0 top-0 -bottom-[80px] z-10 pointer-events-none md:pointer-events-auto overflow-hidden transition-opacity duration-1000 ${
            splineLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ touchAction: 'pan-y' }}
        >
          <div
            className="w-full h-full scale-[1.06] origin-center overflow-hidden pointer-events-none md:pointer-events-auto"
            style={{ touchAction: 'pan-y' }}
          >
            {!splineError ? (
              <Spline
                scene="https://prod.spline.design/I8mrx6VO04yqJ9ym/scene.splinecode"
                onLoad={handleSplineLoad}
                onSplineMouseDown={handleSplineMouseDown}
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

        {/* Centered Mobile Tap & Fallback Interactive Cube Zone (does not block desktop Spline drag) */}
        <button
          type="button"
          onClick={triggerCubeBurst}
          data-cursor="play"
          data-cursor-label={isPlaying ? 'JADOO SFX ⚡' : 'TAP CUBE ♪'}
          aria-label="Play 2-second Jadoo m.mp3 sound"
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52 sm:w-64 sm:h-64 rounded-full z-[15] bg-transparent cursor-pointer focus:outline-none ${
            splineError ? 'pointer-events-auto' : 'pointer-events-auto md:pointer-events-none'
          }`}
          style={{ touchAction: 'pan-y' }}
        />

        {/* Crisp Floating Audio Badge (Bottom-Left on Desktop, Positioned Cleanly Below Scroll CTA on Mobile) */}
        <button
          type="button"
          onClick={triggerCubeBurst}
          data-cursor="play"
          data-cursor-label={isPlaying ? 'JADOO SFX ⚡' : 'TAP CUBE ♪'}
          className={`absolute bottom-6 md:bottom-7 left-1/2 -translate-x-1/2 md:left-8 md:translate-x-0 z-20 pointer-events-auto inline-flex items-center gap-2.5 bg-[#0B0D15] border px-3 py-1.5 text-[10px] sm:text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
            isPlaying
              ? 'border-[#B8FF00] text-[#B8FF00]'
              : 'border-white/15 text-[#F4F1EA] hover:border-[#B8FF00]/50'
          }`}
        >
          {isPlaying && (
            <span className="inline-flex items-end gap-[2px] h-3" aria-hidden="true">
              <span
                className="w-[3px] h-3 bg-[#B8FF00] eq-bar-anim"
                style={{ animationDelay: '0ms' }}
              />
              <span
                className="w-[3px] h-3 bg-[#B8FF00] eq-bar-anim"
                style={{ animationDelay: '180ms' }}
              />
              <span
                className="w-[3px] h-3 bg-[#B8FF00] eq-bar-anim"
                style={{ animationDelay: '340ms' }}
              />
            </span>
          )}
          <span>
            {isPlaying
              ? '[ ⚡ PLAYING M.MP3 (2s) ]'
              : '[ CLICK CUBE FOR 2s JADOO SOUND ♪ ]'}
          </span>
        </button>

        {/* Minimal Bottom Scroll Button ONLY (Zero Blur) */}
        <div className="absolute bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 z-20 pointer-events-auto">
          <button
            type="button"
            onClick={scrollToMenu}
            data-cursor="chai"
            className="inline-flex items-center gap-2 px-4 py-2.5 md:px-5 md:py-3 rounded-full border border-white/25 bg-[#090B12]/95 hover:border-[#FF9F1C] hover:text-[#FF9F1C] font-mono-hud text-[11px] md:text-xs font-semibold tracking-[0.1em] text-[#F4F1EA] transition-all cursor-pointer whitespace-nowrap"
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
