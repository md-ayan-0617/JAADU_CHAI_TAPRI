import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, ShoppingBag, X, Trash2, Minus, CheckCircle2, ShieldAlert } from 'lucide-react';
import { MENU_CATEGORIES, TAPRI_MENU_ITEMS } from '../data/tapriData';

gsap.registerPlugin(ScrollTrigger);

export default function TapriMenu({
  cart,
  onAddToCart,
  onUpdateQty,
  onClearCart,
  isCartOpen,
  setIsCartOpen,
}) {
  const [activeCategory, setActiveCategory] = useState('ALL ITEMS');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [justAddedId, setJustAddedId] = useState(null);
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const imgRefs = useRef({});

  const filteredItems =
    activeCategory === 'ALL ITEMS'
      ? TAPRI_MENU_ITEMS
      : TAPRI_MENU_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current.filter(Boolean), {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 95%',
          once: true,
        },
      });
    }, sectionRef);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(rafId);
      gsap.killTweensOf(Object.values(imgRefs.current).filter(Boolean));
      ctx.revert();
    };
  }, [activeCategory]);

  const handleCardHover = (id, idx, entering) => {
    const imgEl = imgRefs.current[id];
    if (!imgEl) return;
    const tiltDeg = idx % 2 === 0 ? -2.5 : 2.5;
    gsap.killTweensOf(imgEl);
    gsap.to(imgEl, {
      y: entering ? -8 : 0,
      scale: entering ? 1.04 : 1,
      rotation: entering ? tiltDeg : 0,
      duration: 0.35,
      ease: 'power2.out',
    });
  };

  const handleAdd = (item) => {
    onAddToCart(item);
    setJustAddedId(item.id);
    setOrderPlaced(false);
    setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 900);
  };

  const subtotalCoins = cart.reduce((acc, row) => acc + row.starCoins * row.qty, 0);
  const taxCoins = Math.ceil(subtotalCoins * 0.05);
  const totalCoins = subtotalCoins + taxCoins;
  const totalCount = cart.reduce((acc, row) => acc + row.qty, 0);

  const getColSpan = () => {
    if (filteredItems.length <= 2) return 'lg:col-span-6';
    return 'lg:col-span-4';
  };

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative w-full py-16 md:py-32 px-4 md:px-10 bg-[#040509] border-b border-white/10"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Section Header + Category Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
          <div>
            <div className="inline-flex flex-wrap items-center gap-2 font-mono-hud text-[11px] md:text-xs tracking-[0.14em] text-[#FF9F1C] mb-3">
              <span>[ SECTION 01 // ALIENS-ONLY RATE CARD ]</span>
              <span className="px-2 py-0.5 rounded bg-[#FF1E56]/15 border border-[#FF1E56]/40 text-[#FF1E56]">
                STAR-COINS (✦) ONLY • EARTH INR REJECTED
              </span>
            </div>
            <h2 className="font-syne font-extrabold uppercase tracking-[-0.025em] leading-[0.98] text-[#F4F1EA] text-2xl sm:text-4xl md:text-[clamp(1.9rem,4vw,3.8rem)]">
              INDIAN BRAND <span className="text-[#FF1E56]">CHAI</span> &amp; PAN MASALA
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {MENU_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-2.5 py-1.5 md:px-3.5 md:py-2 rounded-full border font-mono-hud text-[10px] md:text-[11px] tracking-[0.08em] transition-all cursor-pointer ${
                    active
                      ? 'border-[#FF1E56] bg-[#FF1E56] text-[#F4F1EA] shadow-[0_0_20px_rgba(255,30,86,0.4)]'
                      : 'border-white/15 bg-[#0B0D15] text-[#8E92A4] hover:border-white/35 hover:text-[#F4F1EA]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 12-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {filteredItems.map((item, idx) => {
            const isAdded = justAddedId === item.id;
            return (
              <article
                key={item.id}
                ref={(el) => (cardsRef.current[idx] = el)}
                data-cursor="chai"
                onMouseEnter={() => handleCardHover(item.id, idx, true)}
                onMouseLeave={() => handleCardHover(item.id, idx, false)}
                className={`group relative rounded-xl overflow-hidden border border-white/15 bg-[#0B0D15] hover:border-white/35 transition-colors duration-300 flex flex-col justify-between ${getColSpan()}`}
              >
                {/* Clean Dark Crater Product Pedestal Frame (Zero Blur, Zero Scanlines, Zero Clutter) */}
                <div
                  className="relative h-64 sm:h-72 w-full overflow-hidden flex items-center justify-center p-6 pt-12 pb-8"
                  style={{
                    background: `radial-gradient(circle at 50% 62%, ${item.accent}22 0%, rgba(11,13,21,0.55) 52%, #040509 82%)`,
                  }}
                >
                  <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2 z-10 pointer-events-none">
                    <span className="font-mono-hud text-[10px] tracking-[0.12em] text-[#8E92A4]">
                      {item.code}
                    </span>
                    <span
                      className="font-mono-hud text-[10px] tracking-[0.1em]"
                      style={{ color: item.accent }}
                    >
                      {item.tag}
                    </span>
                  </div>

                  <img
                    ref={(el) => (imgRefs.current[item.id] = el)}
                    src={item.image}
                    alt={item.name}
                    onError={(e) => {
                      if (item.fallbackImage && !e.currentTarget.dataset.fallbackApplied) {
                        e.currentTarget.dataset.fallbackApplied = '1';
                        e.currentTarget.src = item.fallbackImage;
                      }
                    }}
                    className="relative z-10 w-full h-full max-h-48 object-contain will-change-transform"
                  />

                  {/* Subtle Dark Crater Pedestal Ellipse */}
                  <div
                    aria-hidden="true"
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 w-44 h-4 rounded-[100%] border border-white/15 bg-[#070910] pointer-events-none"
                  />
                </div>

                {/* Card Body */}
                <div className="px-4 py-5 md:p-6 flex-1 flex flex-col justify-between gap-4 md:gap-5 border-t border-white/10">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono-hud text-[10px] tracking-[0.12em] text-[#8E92A4]">
                        {item.category}
                      </span>
                      <span className="font-desi text-xs text-[#FF9F1C]">
                        {item.hindiBadge}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-start justify-between gap-3 mb-2.5">
                      <h3 className="font-syne font-bold text-lg sm:text-xl text-[#F4F1EA] chromatic-hover leading-snug">
                        {item.name}
                      </h3>
                      <div className="shrink-0 font-mono-hud text-xs font-bold px-2.5 py-1 rounded border border-[#B8FF00]/45 bg-[#B8FF00]/10 text-[#B8FF00]">
                        ✦ {item.starCoins}
                      </div>
                    </div>

                    <p className="font-space text-sm text-[#8E92A4] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <span className="font-mono-hud text-[10px] tracking-[0.12em] text-[#8E92A4]">
                      ALIEN DNA REQUIRED
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAdd(item)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-mono-hud text-xs font-semibold tracking-[0.08em] transition-all cursor-pointer ${
                        isAdded
                          ? 'bg-[#B8FF00] text-[#040509]'
                          : 'bg-white/10 hover:bg-[#FF9F1C] text-[#F4F1EA] hover:text-[#040509]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>ADDED!</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>ADD TO TRAY</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Floating Alien Order Tray Trigger */}
      {totalCount > 0 && !isCartOpen && (
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 px-5 py-3.5 rounded-full bg-[#B8FF00] text-[#040509] font-mono-hud text-xs font-bold tracking-[0.1em] shadow-[0_0_32px_rgba(184,255,0,0.55)] hover:scale-105 transition-transform cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>
            ALIEN TRAY ({totalCount}) • ✦ {totalCoins}
          </span>
        </button>
      )}

      {/* Slide-Over Alien Order Drawer (Crisp Solid Scrim, Zero Blur) */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[70] flex justify-end bg-black/85">
          <div className="relative w-full max-w-md h-full bg-[#0B0D15] border-l border-white/15 flex flex-col justify-between p-6 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/15">
                <div>
                  <div className="font-mono-hud text-[10px] tracking-[0.14em] text-[#B8FF00]">
                    CRATER 420 // ALIEN PARCEL PARCHI
                  </div>
                  <h3 className="font-syne font-extrabold text-xl text-[#F4F1EA]">
                    STAR-COIN ORDER TRAY
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  aria-label="Close order drawer"
                  className="p-2 rounded-full border border-white/15 text-[#F4F1EA] hover:border-[#FF1E56] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 p-3 rounded-lg border border-[#FF1E56]/35 bg-[#FF1E56]/10 flex items-center gap-2 font-mono-hud text-[10px] text-[#FF1E56]">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>EARTH CURRENCY (INR/USD) &amp; HUMAN IDS STRICTLY REJECTED.</span>
              </div>

              {cart.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <p className="font-mono-hud text-sm text-[#8E92A4]">TRAY KHAAALI HAI, BHAI!</p>
                  <p className="font-mono-hud text-xs text-[#B8FF00] px-3 py-2 border border-[#B8FF00]/30 rounded bg-[#090B12]">
                    UDHAAR EK JADU HAI — HUM DENGE AUR AAP GAYAB HO JAOGE (PAY IN STAR-COINS ONLY)
                  </p>
                </div>
              ) : (
                <div className="mt-5 space-y-3">
                  {cart.map((row) => (
                    <div
                      key={row.id}
                      className="p-3.5 rounded-lg border border-white/10 bg-[#040509]/80 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="font-syne font-bold text-sm text-[#F4F1EA] truncate">
                          {row.name}
                        </div>
                        <div className="font-mono-hud text-[11px] text-[#B8FF00] mt-0.5">
                          ✦ {row.starCoins * row.qty} STAR-COINS
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(row.id, -1)}
                          aria-label={`Decrease quantity of ${row.name}`}
                          className="w-7 h-7 rounded border border-white/15 flex items-center justify-center text-[#F4F1EA] hover:border-[#FF1E56] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono-hud text-xs w-5 text-center">{row.qty}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(row.id, 1)}
                          aria-label={`Increase quantity of ${row.name}`}
                          className="w-7 h-7 rounded border border-white/15 flex items-center justify-center text-[#F4F1EA] hover:border-[#B8FF00] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="pt-5 mt-6 border-t border-white/15 space-y-3">
                <div className="p-3 rounded-lg border border-[#B8FF00]/40 bg-[#090B12] font-mono-hud text-[11px] leading-relaxed text-[#B8FF00]">
                  UDHAAR EK JADU HAI — HUM DENGE AUR AAP GAYAB HO JAOGE (PAY IN STAR-COINS ONLY)
                </div>

                <div className="space-y-1.5 font-mono-hud text-xs">
                  <div className="flex justify-between text-[#8E92A4]">
                    <span>Items Subtotal</span>
                    <span className="text-[#F4F1EA]">✦ {subtotalCoins}</span>
                  </div>
                  <div className="flex justify-between text-[#3B82F6]">
                    <span>Dhoop Charging Fee</span>
                    <span>✦ 0</span>
                  </div>
                  <div className="flex justify-between text-[#8E92A4]">
                    <span>Milky Way Galaxy Tax (5%)</span>
                    <span>✦ {taxCoins}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-[#B8FF00] pt-2 border-t border-white/10">
                    <span>TOTAL PAYABLE</span>
                    <span>✦ {totalCoins} STAR-COINS</span>
                  </div>
                </div>

                {orderPlaced ? (
                  <div className="p-3.5 rounded-lg border border-[#B8FF00]/60 bg-[#B8FF00]/10 font-mono-hud text-xs text-[#B8FF00]">
                    ALIEN ORDER CONFIRMED! Ustad Jadoo is boiling Assam leaves &amp; charging Baba
                    Elaichi under solar dhoop.
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setOrderPlaced(true)}
                      className="flex-1 py-3 rounded-full bg-[#FF1E56] hover:bg-[#ff3266] text-[#F4F1EA] font-mono-hud text-xs font-bold tracking-[0.08em] uppercase cursor-pointer"
                    >
                      PAY WITH STAR-COINS
                    </button>
                    <button
                      type="button"
                      onClick={onClearCart}
                      aria-label="Clear tray"
                      className="p-3 rounded-full border border-white/15 text-[#8E92A4] hover:text-[#FF1E56] hover:border-[#FF1E56] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
