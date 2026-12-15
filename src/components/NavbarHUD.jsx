import { JADOO_OWNER_IMAGE } from '../data/tapriData';

const NAV_LINKS = [
  { label: '01 // ORBIT', mobileLabel: '01 // ORBIT', path: '/' },
  { label: '02 // CHAI & PAN MASALA', mobileLabel: '02 // CHAI', path: '/chai' },
  { label: '03 // CHARPAI PASS', mobileLabel: '03 // PASS', path: '/book' },
];

export default function NavbarHUD({ currentPath, onNavigate }) {
  const handleLinkClick = (e, path) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/16 bg-[#090B12]/95">
      <div className="max-w-[1440px] mx-auto px-3 py-2 md:py-0 md:px-8 md:h-16 flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-3">
        {/* Top / Left: Brand + Jadoo Avatar + Aliens Only Green Badge */}
        <div className="flex items-center justify-between gap-2 min-w-0">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="flex items-center gap-2 sm:gap-3 group min-w-0"
          >
            <img
              src={JADOO_OWNER_IMAGE}
              alt="Ustad Jadoo avatar"
              className="w-7 h-7 md:w-8 md:h-8 rounded-full object-cover object-top border border-blue-500/40 contrast-110 shadow-[0_0_12px_rgba(59,130,246,0.35)] shrink-0"
            />
            <div className="flex flex-wrap items-center gap-1.5 md:gap-3 min-w-0">
              <span className="font-syne font-extrabold text-xs sm:text-sm md:text-base tracking-tight text-[#F4F1EA] chromatic-hover whitespace-nowrap">
                JADOO CHAI TAPRI
              </span>
              <span className="inline-flex items-center gap-1 font-mono-hud text-[9px] md:text-[10px] tracking-[0.06em] px-2 py-0.5 rounded-full border border-[#B8FF00]/45 bg-[#B8FF00]/12 text-[#B8FF00] whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B8FF00] shadow-[0_0_8px_#B8FF00] animate-pulse" />
                ALIENS ONLY • NO HUMANS
              </span>
            </div>
          </a>
        </div>

        {/* Mobile Compact Wrapping Pill Navigation (< 768px ONLY) */}
        <nav
          aria-label="Mobile navigation"
          className="flex md:hidden flex-wrap items-center gap-1.5"
        >
          {NAV_LINKS.map((link) => {
            const active = currentPath === link.path;
            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleLinkClick(e, link.path)}
                className={`font-mono-hud text-[10px] px-2.5 py-1 rounded-full border tracking-[0.08em] whitespace-nowrap transition-colors ${
                  active
                    ? 'border-[#B8FF00] bg-[#B8FF00]/15 text-[#B8FF00] font-semibold'
                    : 'border-white/15 bg-[#0B0D15] text-[#F4F1EA]/80 hover:text-[#F4F1EA]'
                }`}
              >
                {link.mobileLabel}
              </a>
            );
          })}
        </nav>

        {/* Desktop 3 Minimal Route Links (md: 100% unchanged) */}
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
      </div>
    </header>
  );
}
