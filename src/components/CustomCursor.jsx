import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const CURSOR_MODES = {
  default: {
    label: '',
    ringSize: 42,
    pill: false,
  },
  spin: {
    label: 'DRAG DHARTI',
    ringSize: 96,
    pill: false,
    variant: 'spin',
  },
  jadoo: {
    label: 'DHOOP +100%',
    ringSize: 124,
    pill: true,
    variant: 'jadoo',
  },
  chai: {
    label: 'ORDER KARO',
    ringSize: 122,
    pill: true,
    variant: 'chai',
  },
  play: {
    label: 'BAJAO ♪',
    ringSize: 88,
    pill: false,
    variant: 'play',
  },
};

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [cursorMode, setCursorMode] = useState('default');
  const [cursorLabel, setCursorLabel] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const modeRef = useRef('default');
  const labelRef = useRef('');
  const visibleRef = useRef(false);
  const lastTargetRef = useRef(null);

  useEffect(() => {
    const isDesktop = window.matchMedia('(min-width: 768px) and (pointer: fine)').matches;
    if (!isDesktop) return;

    document.body.classList.add('custom-cursor-active');

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { x: pos.x, y: pos.y };
    const prev = { x: pos.x, y: pos.y };

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, x: pos.x, y: pos.y });

    const quickDotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const quickDotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const quickRingX = gsap.quickTo(ring, 'x', { duration: 0.24, ease: 'power3.out' });
    const quickRingY = gsap.quickTo(ring, 'y', { duration: 0.24, ease: 'power3.out' });

    const updateModeFromTarget = (target) => {
      if (target) lastTargetRef.current = target;
      const el = target && target.closest ? target.closest('[data-cursor]') : null;
      const nextMode = el ? el.getAttribute('data-cursor') || 'default' : 'default';
      const resolved = CURSOR_MODES[nextMode] ? nextMode : 'default';
      const nextLabel = el ? el.getAttribute('data-cursor-label') || '' : '';
      if (modeRef.current !== resolved) {
        modeRef.current = resolved;
        setCursorMode(resolved);
      }
      if (labelRef.current !== nextLabel) {
        labelRef.current = nextLabel;
        setCursorLabel(nextLabel);
      }
    };

    const onMouseMove = (e) => {
      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }
      pos.x = e.clientX;
      pos.y = e.clientY;
      quickDotX(pos.x);
      quickDotY(pos.y);
      quickRingX(pos.x);
      quickRingY(pos.y);
      updateModeFromTarget(e.target);
    };

    const onMouseLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
    };

    const onMouseDown = (e) => {
      const ripple = document.createElement('div');
      ripple.className = 'cursor-shockwave';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    };

    const onClickSyncLabel = (e) => {
      requestAnimationFrame(() => {
        updateModeFromTarget(e.target || lastTargetRef.current);
      });
    };

    // Velocity skew & directional stretch
    const tick = () => {
      const dx = pos.x - prev.x;
      const dy = pos.y - prev.y;
      prev.x += dx * 0.35;
      prev.y += dy * 0.35;

      ringPos.x += (pos.x - ringPos.x) * 0.22;
      ringPos.y += (pos.y - ringPos.y) * 0.22;

      const vx = pos.x - ringPos.x;
      const vy = pos.y - ringPos.y;
      const speed = Math.hypot(vx, vy);

      if (modeRef.current === 'default') {
        const stretch = Math.min(speed * 0.016, 0.6);
        const scaleX = 1 + stretch;
        const scaleY = Math.max(0.65, 1 - stretch * 0.58);
        const angle = speed > 1.5 ? (Math.atan2(vy, vx) * 180) / Math.PI : 0;
        gsap.set(ring, {
          scaleX,
          scaleY,
          rotation: angle,
        });
      } else {
        gsap.set(ring, {
          scaleX: 1,
          scaleY: 1,
          rotation: 0,
        });
      }
    };

    const observer = new MutationObserver(() => {
      if (lastTargetRef.current && lastTargetRef.current.isConnected) {
        updateModeFromTarget(lastTargetRef.current);
      }
    });
    observer.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ['data-cursor', 'data-cursor-label'],
    });

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('click', onClickSyncLabel, true);
    gsap.ticker.add(tick);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      observer.disconnect();
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('click', onClickSyncLabel, true);
      gsap.ticker.remove(tick);
    };
  }, []);

  const cfg = CURSOR_MODES[cursorMode] || CURSOR_MODES.default;
  const isDefault = cursorMode === 'default';

  let ringClasses =
    `fixed top-0 left-0 hidden md:flex items-center justify-center pointer-events-none z-[9999] transition-[width,height,background-color,border-color,border-radius,box-shadow,opacity] duration-200 ease-out will-change-transform ${
      isVisible ? 'opacity-100' : 'opacity-0'
    } `;

  if (cursorMode === 'spin') {
    ringClasses +=
      'w-[96px] h-[96px] rounded-full bg-[#090B12]/95 border border-[#F4F1EA]/55 shadow-[0_0_24px_rgba(59,130,246,0.35)] text-[#F4F1EA]';
  } else if (cursorMode === 'jadoo') {
    ringClasses +=
      'w-[128px] h-[36px] rounded-full bg-[#0E1E42]/95 border border-[#3B82F6] shadow-[0_0_22px_rgba(59,130,246,0.55)] text-[#F4F1EA]';
  } else if (cursorMode === 'chai') {
    ringClasses +=
      'w-[122px] h-[34px] rounded-full bg-[#241504]/95 border border-[#FF9F1C] shadow-[0_0_22px_rgba(255,159,28,0.5)] text-[#FF9F1C]';
  } else if (cursorMode === 'play') {
    ringClasses +=
      'w-[88px] h-[88px] rounded-full bg-[#2B0613]/95 border border-[#FF1E56] shadow-[0_0_24px_rgba(255,30,86,0.55)] text-[#F4F1EA]';
  } else {
    ringClasses += 'w-[42px] h-[42px] rounded-full border border-[#F4F1EA]/45';
  }

  return (
    <>
      <div ref={ringRef} className={ringClasses} aria-hidden="true">
        {!isDefault && (
          <span className="font-mono-hud text-[10px] font-semibold tracking-[0.14em] uppercase whitespace-nowrap">
            {cursorLabel || cfg.label}
          </span>
        )}
      </div>

      <div
        ref={dotRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 hidden md:flex items-center justify-center pointer-events-none z-[9999] w-[14px] h-[14px] rounded-full bg-[#3B82F6] shadow-[0_0_14px_#3B82F6] transition-opacity duration-150 will-change-transform ${
          isVisible && isDefault ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span className="w-[5px] h-[5px] rounded-full bg-[#B8FF00]" />
      </div>
    </>
  );
}
