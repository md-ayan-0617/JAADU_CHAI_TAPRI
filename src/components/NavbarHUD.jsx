import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { JADOO_OWNER_IMAGE } from '../data/tapriData';

const NAV_LINKS = [
  { label: '01 // ORBIT', path: '/' },
  { label: '02 // CHAI & PAN MASALA', path: '/chai' },
  { label: '03 // CHARPAI PASS', path: '/book' },
];

export default function NavbarHUD({ currentPath, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e, path) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/16 bg-[#090B12]/95">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-3">
        {/* Left: Brand + Jadoo Avatar + Aliens Only Green Badge */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-2.5 sm:gap-3 group min-w-0 shrink-0"
        >
          <img
            src={JADOO_OWNER_IMAGE}
            alt="Ustad Jadoo avatar"
            className="w-8 h-8 rounded-full object-cover object-top border border-blue-500/40 contrast-110 shadow-[0_0_12px_rgba(59,130,246,0.35)] shrink-0"
          />
          <div className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-3 min-w-0">
            <span className="font-syne font-extrabold text-xs sm:text-sm md:text-base tracking-tight text-[#F4F1EA] chromatic-hover whitespace-nowrap">
              JADOO CHAI TAPRI
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono-hud text-[9px] sm:text-[10px] tracking-[0.06em] px-2 py-0.5 rounded-full border border-[#B8FF00]/45 bg-[#B8FF00]/12 text-[#B8FF00] whitespace-nowrap w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B8FF00] shadow-[0_0_8px_#B8FF00] animate-pulse" />
              ALIENS ONLY • NO HUMANS
            </span>
          </div>
        </a>

        {/* Right: 3 Minimal Route Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_LINKS.map((link) => {
            const active = currentPath === link.path;
            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleLinkClick(e, link.path)}
                className={`font-mono-hud text-xs tracking-[0.12em] whitespace-nowrap chromatic-hover transition-colors ${
                  active
                    ? 'text-[#B8FF00] font-semibold'
                    : 'text-[#F4F1EA]/75 hover:text-[#F4F1EA]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-lg border border-white/15 bg-[#0B0D15] text-[#F4F1EA] cursor-pointer"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Nav Drawer (Solid High-Contrast, Zero Blur) */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/16 bg-[#090B12] px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => {
            const active = currentPath === link.path;
            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleLinkClick(e, link.path)}
                className={`block px-3.5 py-2.5 rounded border font-mono-hud text-xs tracking-[0.12em] chromatic-hover ${
                  active
                    ? 'border-[#B8FF00]/60 bg-[#B8FF00]/10 text-[#B8FF00]'
                    : 'border-white/10 bg-[#0B0D15] text-[#F4F1EA]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}
