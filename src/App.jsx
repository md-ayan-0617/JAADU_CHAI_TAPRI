import { useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CustomCursor from './components/CustomCursor';
import NavbarHUD from './components/NavbarHUD';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ChaiPage from './pages/ChaiPage';
import BookingPage from './pages/BookingPage';

gsap.registerPlugin(ScrollTrigger);

const MOTES = Array.from({ length: 18 }).map((_, idx) => ({
  id: idx,
  left: `${(idx * 5.7 + 3) % 97}%`,
  size: `${3 + (idx % 4)}px`,
  dur: `${14 + (idx % 7) * 2.5}s`,
  delay: `${-(idx * 1.4)}s`,
  driftX: `${idx % 2 === 0 ? 28 : -24}px`,
  color: idx % 3 === 0 ? '#3B82F6' : idx % 3 === 1 ? '#FF9F1C' : '#B8FF00',
}));

function AppShell() {
  const [dhoopLevel, setDhoopLevel] = useState(65);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const curtainRef = useRef(null);
  const transitioningRef = useRef(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigate = (targetPath) => {
    if (targetPath === location.pathname) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (transitioningRef.current || !curtainRef.current) {
      navigate(targetPath);
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return;
    }

    transitioningRef.current = true;
    const curtain = curtainRef.current;

    // 0.5s GSAP curtain wipe (0.25s in -> switch route -> 0.25s out)
    gsap
      .timeline({
        onComplete: () => {
          transitioningRef.current = false;
          gsap.set(curtain, { yPercent: 100 });
          ScrollTrigger.refresh();
        },
      })
      .fromTo(
        curtain,
        { yPercent: 100 },
        { yPercent: 0, duration: 0.25, ease: 'power3.inOut' }
      )
      .add(() => {
        navigate(targetPath);
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      })
      .to(curtain, { yPercent: -100, duration: 0.25, ease: 'power3.inOut', delay: 0.04 });
  };

  const handleChargeDhoop = () => setDhoopLevel(100);

  const handleAddToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) => (p.id === item.id ? { ...p, qty: p.qty + 1 } : p));
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const handleUpdateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleClearCart = () => setCart([]);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#040509] text-[#F4F1EA]">
      {/* Global Atmospheric Layers */}
      <div aria-hidden="true" className="film-grain-overlay" />
      <div aria-hidden="true" className="crt-vignette-overlay" />

      {/* Zero-Gravity Bioluminescent Ember & Sunlight Particles */}
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden z-[4]">
        {MOTES.map((m) => (
          <span
            key={m.id}
            className="zero-g-mote"
            style={{
              left: m.left,
              width: m.size,
              height: m.size,
              backgroundColor: m.color,
              boxShadow: `0 0 10px ${m.color}`,
              '--dur': m.dur,
              '--delay': m.delay,
              '--drift-x': m.driftX,
            }}
          />
        ))}
      </div>

      {/* GSAP 0.5s Page Transition Curtain */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        style={{ transform: 'translateY(100%)' }}
        className="fixed inset-0 z-[9995] pointer-events-none bg-[#040509] border-t-2 border-[#B8FF00] flex items-center justify-center hud-scanlines"
      >
        <div className="font-mono-hud text-xs tracking-[0.22em] text-[#B8FF00] px-4 py-2 border border-[#B8FF00]/40 bg-[#0B0D15]">
          WARPING CRATER SECTOR... [ALIENS ONLY]
        </div>
      </div>

      {/* Custom Velocity-Morphing Mouse Cursor */}
      <CustomCursor />

      {/* Minimal Top HUD Navbar */}
      <NavbarHUD currentPath={location.pathname} onNavigate={handleNavigate} />

      {/* Multi-Page Routes */}
      <main className="relative z-10 w-full">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                dhoopLevel={dhoopLevel}
                onChargeDhoop={handleChargeDhoop}
                onNavigate={handleNavigate}
              />
            }
          />
          <Route
            path="/chai"
            element={
              <ChaiPage
                cart={cart}
                onAddToCart={handleAddToCart}
                onUpdateQty={handleUpdateQty}
                onClearCart={handleClearCart}
                isCartOpen={isCartOpen}
                setIsCartOpen={setIsCartOpen}
                onNavigate={handleNavigate}
              />
            }
          />
          <Route path="/book" element={<BookingPage onNavigate={handleNavigate} />} />
          <Route
            path="*"
            element={
              <HomePage
                dhoopLevel={dhoopLevel}
                onChargeDhoop={handleChargeDhoop}
                onNavigate={handleNavigate}
              />
            }
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
