import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ShieldAlert,
  Ticket,
  Download,
  Printer,
  RotateCcw,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { ALIEN_SPECIES, JADOO_OWNER_IMAGE, TAPRI_MENU_ITEMS } from '../data/tapriData';

const CHAI_OPTIONS = TAPRI_MENU_ITEMS.filter((i) => i.category === 'INDIAN BRAND CHAI');
const MASALA_OPTIONS = TAPRI_MENU_ITEMS.filter((i) => i.category !== 'INDIAN BRAND CHAI');

export default function BookingPage({ onNavigate }) {
  const [species, setSpecies] = useState(ALIEN_SPECIES[0]);
  const [alienName, setAlienName] = useState('');
  const [ufoPlate, setUfoPlate] = useState('');
  const [selectedChai, setSelectedChai] = useState(CHAI_OPTIONS[0].name);
  const [selectedMasala, setSelectedMasala] = useState(MASALA_OPTIONS[0].name);
  const [vipPass, setVipPass] = useState(null);

  const pageRef = useRef(null);
  const isHuman = species === 'Human';

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.booking-stagger',
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.08, ease: 'power3.out' }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isHuman) return;

    const code = `UFO-${Math.floor(1000 + Math.random() * 8999)}-${species
      .slice(0, 3)
      .toUpperCase()}`;

    setVipPass({
      code,
      species,
      alienName: alienName.trim() || 'Commander Zorgon',
      ufoPlate: (ufoPlate.trim() || 'ZR-420-SAUCER').toUpperCase(),
      chai: selectedChai,
      masala: selectedMasala,
      charpaiBay: `CHARPAI #${Math.floor(1 + Math.random() * 12)} • UFO BAY #${Math.floor(
        10 + Math.random() * 88
      )}`,
      issuedAt: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
  };

  const handleDownloadPng = () => {
    if (!vipPass) return;
    const canvas = document.createElement('canvas');
    canvas.width = 960;
    canvas.height = 540;
    const ctx = canvas.getContext('2d');

    const finalizeDownload = () => {
      const link = document.createElement('a');
      link.download = `${vipPass.code}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    };

    ctx.fillStyle = '#040509';
    ctx.fillRect(0, 0, 960, 540);

    // Neon border
    ctx.strokeStyle = '#B8FF00';
    ctx.lineWidth = 4;
    ctx.strokeRect(18, 18, 924, 504);

    ctx.fillStyle = '#B8FF00';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('JADOO LUNAR PAN THELA • ALIENS-ONLY VIP CHARPAI & UFO PASS', 46, 66);

    ctx.fillStyle = '#F4F1EA';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText(vipPass.charpaiBay, 46, 118);

    ctx.fillStyle = '#3B82F6';
    ctx.font = 'bold 20px monospace';
    ctx.fillText(`SPECIES: ${vipPass.species.toUpperCase()}  |  UFO PLATE: ${vipPass.ufoPlate}`, 46, 168);

    ctx.fillStyle = '#F4F1EA';
    ctx.font = '20px sans-serif';
    ctx.fillText(`ALIEN CALLSIGN: ${vipPass.alienName}`, 46, 212);
    ctx.fillStyle = '#FF9F1C';
    ctx.fillText(`CHAI ORDER: ${vipPass.chai}`, 46, 266);
    ctx.fillText(`PAN MASALA / PUFF: ${vipPass.masala}`, 46, 304);

    // Barcode bars
    ctx.fillStyle = '#F4F1EA';
    for (let i = 0; i < 48; i++) {
      const bw = (vipPass.code.charCodeAt(i % vipPass.code.length) + i) % 3 === 0 ? 7 : 3;
      ctx.fillRect(46 + i * 14, 368, bw, 76);
    }

    ctx.fillStyle = '#8E92A4';
    ctx.font = 'bold 16px monospace';
    ctx.fillText(`PASS ID: ${vipPass.code}  •  ISSUED ${vipPass.issuedAt} IST  •  NO HUMANS`, 46, 482);

    const stampImg = new Image();
    stampImg.onload = () => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(854, 116, 52, 0, Math.PI * 2);
      ctx.clip();
      const s = Math.max(104 / stampImg.width, 104 / stampImg.height);
      const dw = stampImg.width * s;
      const dh = stampImg.height * s;
      ctx.drawImage(stampImg, 854 - dw / 2, 116 - dh / 2, dw, dh);
      ctx.restore();

      ctx.strokeStyle = '#3B82F6';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(854, 116, 52, 0, Math.PI * 2);
      ctx.stroke();

      finalizeDownload();
    };
    stampImg.onerror = finalizeDownload;
    stampImg.src = JADOO_OWNER_IMAGE;
  };

  return (
    <div
      ref={pageRef}
      className="relative min-h-screen w-full pt-28 pb-24 px-4 sm:px-6 md:px-10 bg-[#040509] border-b border-white/10"
    >
      <div className="max-w-[1160px] mx-auto">
        <div className="booking-stagger mb-10">
          <div className="inline-flex items-center gap-2 font-mono-hud text-xs tracking-[0.14em] text-[#B8FF00] bg-[#B8FF00]/10 border border-[#B8FF00]/30 px-3 py-1.5 mb-4">
            <Rocket className="w-3.5 h-3.5" />
            <span>PAGE 03 // BIOMETRIC ALIEN CHARPAI &amp; UFO PARKING PASS</span>
          </div>
          <h1
            className="font-syne font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-[#F4F1EA]"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 4.2rem)' }}
          >
            ALIENS-ONLY <span className="text-[#FF1E56]">CHARPAI</span> &amp; UFO PASS
          </h1>
          <p className="mt-3 font-space text-sm sm:text-base text-[#8E92A4] max-w-2xl">
            Verify your extraterrestrial DNA, log your flying saucer license plate, and reserve your
            cutting chai + pan masala combo at Crater 420.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Form */}
          <div className="booking-stagger lg:col-span-6 rounded-2xl border border-white/15 bg-[#0B0D15] p-6 sm:p-8 hud-scanlines">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block font-mono-hud text-[11px] tracking-[0.12em] text-[#8E92A4] mb-2">
                  SELECT YOUR SPECIES (DNA SCAN)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {ALIEN_SPECIES.map((sp) => {
                    const active = species === sp;
                    const humanBtn = sp === 'Human';
                    return (
                      <button
                        key={sp}
                        type="button"
                        onClick={() => {
                          setSpecies(sp);
                          if (sp === 'Human') setVipPass(null);
                        }}
                        className={`px-3 py-2.5 rounded-lg border font-mono-hud text-xs transition-all cursor-pointer ${
                          active
                            ? humanBtn
                              ? 'border-[#FF1E56] bg-[#FF1E56] text-[#F4F1EA] shadow-[0_0_20px_rgba(255,30,86,0.5)]'
                              : 'border-[#B8FF00] bg-[#B8FF00]/15 text-[#B8FF00]'
                            : 'border-white/12 bg-[#040509] text-[#8E92A4] hover:border-white/30 hover:text-[#F4F1EA]'
                        }`}
                      >
                        {sp}
                      </button>
                    );
                  })}
                </div>
              </div>

              {isHuman ? (
                <div className="rounded-xl border-2 border-[#FF1E56] bg-[#1c060d] p-6 space-y-4 shadow-[0_0_45px_rgba(255,30,86,0.3)]">
                  <div className="flex items-start gap-3">
                    <ShieldAlert className="w-7 h-7 text-[#FF1E56] shrink-0 mt-0.5 animate-pulse" />
                    <div>
                      <div className="font-mono-hud text-[11px] tracking-[0.16em] text-[#FF1E56] font-bold">
                        BIOMETRIC ALERT // EARTHLING DETECTED
                      </div>
                      <h2 className="font-syne font-extrabold text-xl sm:text-2xl text-[#F4F1EA] mt-1">
                        ACCESS DENIED: HUMANS NOT ALLOWED AT JADOO TAPRI!
                      </h2>
                      <p className="font-space text-sm text-[#F4F1EA]/80 mt-2">
                        Sorry bro, Rohit had the last human VIP pass in 2003. Please exit the
                        crater airlock or step back to Kasauli immediately.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setSpecies(ALIEN_SPECIES[0])}
                      className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-[#B8FF00] text-[#F4F1EA] hover:text-[#040509] font-mono-hud text-xs font-bold tracking-[0.08em] uppercase cursor-pointer"
                    >
                      SWITCH TO ALIEN DNA
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/')}
                      className="px-4 py-2.5 rounded-full border border-[#FF1E56]/50 text-[#FF1E56] hover:bg-[#FF1E56]/15 font-mono-hud text-xs font-bold tracking-[0.08em] uppercase cursor-pointer"
                    >
                      TELEPORT BACK TO KASAULI
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono-hud text-[11px] tracking-[0.1em] text-[#8E92A4] mb-1.5">
                        ALIEN CALLSIGN
                      </label>
                      <input
                        type="text"
                        required
                        value={alienName}
                        onChange={(e) => setAlienName(e.target.value)}
                        placeholder="e.g. Zorgon-9"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-white/15 bg-[#040509] text-[#F4F1EA] placeholder:text-[#8E92A4]/50 font-space text-sm focus:outline-none focus:border-[#3B82F6]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono-hud text-[11px] tracking-[0.1em] text-[#8E92A4] mb-1.5">
                        UFO LICENSE PLATE
                      </label>
                      <input
                        type="text"
                        required
                        value={ufoPlate}
                        onChange={(e) => setUfoPlate(e.target.value)}
                        placeholder="e.g. ZR-420-UFO"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-white/15 bg-[#040509] text-[#F4F1EA] placeholder:text-[#8E92A4]/50 font-mono-hud text-sm uppercase focus:outline-none focus:border-[#B8FF00]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono-hud text-[11px] tracking-[0.1em] text-[#8E92A4] mb-1.5">
                      SELECT INDIAN BRAND CHAI
                    </label>
                    <select
                      value={selectedChai}
                      onChange={(e) => setSelectedChai(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-white/15 bg-[#040509] text-[#F4F1EA] font-space text-sm focus:outline-none focus:border-[#3B82F6]"
                    >
                      {CHAI_OPTIONS.map((item) => (
                        <option key={item.id} value={item.name}>
                          {item.name} (✦ {item.starCoins})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono-hud text-[11px] tracking-[0.1em] text-[#8E92A4] mb-1.5">
                      SELECT COSMIC PAN MASALA / PUFF
                    </label>
                    <select
                      value={selectedMasala}
                      onChange={(e) => setSelectedMasala(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-white/15 bg-[#040509] text-[#F4F1EA] font-space text-sm focus:outline-none focus:border-[#3B82F6]"
                    >
                      {MASALA_OPTIONS.map((item) => (
                        <option key={item.id} value={item.name}>
                          {item.name} (✦ {item.starCoins})
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#B8FF00] hover:bg-[#ccff33] text-[#040509] font-mono-hud text-xs font-bold tracking-[0.1em] uppercase shadow-[0_0_26px_rgba(184,255,0,0.4)] cursor-pointer"
                  >
                    <Ticket className="w-4 h-4" />
                    <span>GENERATE ALIEN VIP PASS</span>
                    <Sparkles className="w-4 h-4" />
                  </button>
                </>
              )}
            </form>
          </div>

          {/* Right: Neon Lunar Tapri VIP Pass Preview / Placeholder */}
          <div className="booking-stagger lg:col-span-6">
            {vipPass ? (
              <div className="rounded-2xl border-2 border-[#B8FF00] bg-[#0B0D15] p-6 sm:p-8 space-y-5 shadow-[0_0_55px_rgba(184,255,0,0.22)] hud-scanlines">
                <div className="flex items-start justify-between gap-3 border-b border-white/15 pb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={JADOO_OWNER_IMAGE}
                      alt="Ustad Jadoo Approval Stamp"
                      className="w-12 h-12 rounded-full object-cover object-top border-2 border-blue-500/40 contrast-110 shadow-[0_0_16px_rgba(59,130,246,0.4)] shrink-0"
                    />
                    <div>
                      <div className="font-mono-hud text-[10px] tracking-[0.16em] text-[#B8FF00]">
                        APPROVED BY USTAD JADOO // VIP PASS
                      </div>
                      <h3 className="font-syne font-extrabold text-xl sm:text-2xl text-[#F4F1EA] mt-0.5">
                        {vipPass.charpaiBay}
                      </h3>
                    </div>
                  </div>
                  <span className="font-desi text-sm px-3 py-1 rounded bg-[#B8FF00] text-[#040509] font-bold shrink-0">
                    एलियन वीआईपी
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 font-mono-hud text-xs">
                  <div>
                    <div className="text-[10px] text-[#8E92A4]">ALIEN SPECIES</div>
                    <div className="text-[#B8FF00] font-semibold mt-0.5">{vipPass.species}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#8E92A4]">UFO LICENSE PLATE</div>
                    <div className="text-[#3B82F6] font-semibold mt-0.5">{vipPass.ufoPlate}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#8E92A4]">CALLSIGN</div>
                    <div className="text-[#F4F1EA] mt-0.5">{vipPass.alienName}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#8E92A4]">ISSUED AT</div>
                    <div className="text-[#FF9F1C] mt-0.5">{vipPass.issuedAt} IST</div>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-white/15 bg-[#040509] space-y-2">
                  <div>
                    <div className="font-mono-hud text-[10px] text-[#8E92A4]">CHAI ORDER</div>
                    <div className="font-syne font-bold text-sm text-[#FF9F1C]">{vipPass.chai}</div>
                  </div>
                  <div>
                    <div className="font-mono-hud text-[10px] text-[#8E92A4]">
                      PAN MASALA / PUFF ORDER
                    </div>
                    <div className="font-syne font-bold text-sm text-[#B8FF00]">
                      {vipPass.masala}
                    </div>
                  </div>
                </div>

                {/* Barcode */}
                <div className="pt-2 border-t border-white/15 flex flex-col items-center gap-2">
                  <svg viewBox="0 0 240 42" className="w-full h-11 text-[#F4F1EA]">
                    {Array.from({ length: 44 }).map((_, idx) => {
                      const seed =
                        (vipPass.code.charCodeAt(idx % vipPass.code.length) + idx * 7) % 5;
                      const width = seed === 0 ? 4 : seed === 1 ? 2 : 3;
                      return (
                        <rect
                          key={idx}
                          x={idx * 5.4}
                          y={2}
                          width={width}
                          height={38}
                          fill="currentColor"
                          opacity={idx % 4 === 0 ? 0.95 : 0.75}
                        />
                      );
                    })}
                  </svg>
                  <span className="font-mono-hud text-[11px] tracking-[0.22em] text-[#8E92A4]">
                    {vipPass.code}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={handleDownloadPng}
                    className="sm:col-span-2 inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#3B82F6] hover:bg-[#60A5FA] text-[#F4F1EA] font-mono-hud text-xs font-bold tracking-[0.08em] uppercase cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>DOWNLOAD VIP PASS PNG</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center justify-center gap-1.5 py-3 rounded-full border border-white/20 hover:border-[#B8FF00] text-[#F4F1EA] font-mono-hud text-xs uppercase cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>PRINT</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setVipPass(null)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2 text-[#8E92A4] hover:text-[#F4F1EA] font-mono-hud text-[11px] uppercase cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>ISSUE ANOTHER UFO PASS</span>
                </button>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-white/20 bg-[#0B0D15]/60 p-8 sm:p-12 text-center space-y-4 hud-scanlines">
                <div className="w-14 h-14 mx-auto rounded-full border border-[#3B82F6]/40 bg-[#3B82F6]/10 flex items-center justify-center text-[#3B82F6]">
                  <Ticket className="w-6 h-6" />
                </div>
                <h3 className="font-syne font-bold text-xl text-[#F4F1EA]">
                  {isHuman ? 'BIOMETRIC ACCESS LOCKED' : 'AWAITING UFO TELEMETRY'}
                </h3>
                <p className="font-space text-sm text-[#8E92A4] max-w-sm mx-auto">
                  {isHuman
                    ? 'Humans are permanently barred from Crater 420. Select an extraterrestrial species to generate a boarding pass.'
                    : 'Select your alien species, enter your saucer plate, and claim your neon Crater 420 Charpai VIP Pass.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
