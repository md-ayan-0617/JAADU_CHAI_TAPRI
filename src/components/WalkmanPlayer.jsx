import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Disc3,
  AlertCircle,
} from 'lucide-react';
import { CASSETTE_TRACKS } from '../data/tapriData';

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function WalkmanPlayer() {
  const [activeTrackIdx, setActiveTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.75);
  const [resolvedSrc, setResolvedSrc] = useState(CASSETTE_TRACKS[0].streamUrl);
  const [sourceSourceType, setSourceSourceType] = useState('STREAM');
  const [audioError, setAudioError] = useState('');
  const [eqHeights, setEqHeights] = useState(() => Array(18).fill(14));

  const audioRef = useRef(null);
  const reelLeftRef = useRef(null);
  const reelRightRef = useRef(null);
  const reelTweensRef = useRef([]);
  const localMapRef = useRef({});
  const isPlayingRef = useRef(false);

  const activeTrack = CASSETTE_TRACKS[activeTrackIdx];

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Probe local /songs/trackX.mp3 overrides once on mount so taps stay 100% synchronous for mobile browsers
  useEffect(() => {
    let cancelled = false;
    const audio = audioRef.current;
    if (audio && !audio.getAttribute('src')) {
      audio.src = CASSETTE_TRACKS[0].streamUrl;
    }

    async function probeLocalTracks() {
      await Promise.allSettled(
        CASSETTE_TRACKS.map(async (track) => {
          try {
            const res = await fetch(track.localSrc, { method: 'HEAD' });
            const ct = res.headers.get('content-type') || '';
            if (res.ok && ct.startsWith('audio/')) {
              localMapRef.current[track.localSrc] = true;
            }
          } catch {
            // ignore HEAD failure; streamUrl remains primary
          }
        })
      );

      if (cancelled) return;
      const initialTrack = CASSETTE_TRACKS[0];
      if (localMapRef.current[initialTrack.localSrc] && !isPlayingRef.current) {
        setResolvedSrc(initialTrack.localSrc);
        setSourceSourceType('LOCAL MP3');
        if (audioRef.current) {
          audioRef.current.src = initialTrack.localSrc;
        }
      } else {
        setSourceSourceType('CRATER STREAM');
      }
    }

    probeLocalTracks();
    return () => {
      cancelled = true;
    };
  }, []);

  // Keep HTML5 <audio> volume & muted synced
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.muted = isMuted;
  }, [volume, isMuted]);

  // Spin cassette reels smoothly via GSAP when playing
  useEffect(() => {
    reelTweensRef.current.forEach((tw) => tw && tw.kill());
    reelTweensRef.current = [];

    if (isPlaying) {
      [reelLeftRef.current, reelRightRef.current].forEach((reel) => {
        if (!reel) return;
        const tw = gsap.to(reel, {
          rotation: '+=360',
          duration: 2.2,
          ease: 'none',
          repeat: -1,
        });
        reelTweensRef.current.push(tw);
      });
    }

    return () => {
      reelTweensRef.current.forEach((tw) => tw && tw.kill());
      reelTweensRef.current = [];
    };
  }, [isPlaying]);

  // Equalizer visual groove when audio is actively playing
  useEffect(() => {
    if (!isPlaying) {
      setEqHeights(Array(18).fill(14));
      return;
    }
    const timer = setInterval(() => {
      setEqHeights((prev) =>
        prev.map((_, idx) => {
          const wave = Math.sin(Date.now() * 0.008 + idx * 0.65) * 28;
          const rnd = Math.random() * 44;
          return Math.max(16, Math.min(98, Math.round(32 + wave + rnd * 0.6)));
        })
      );
    }, 110);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const playAudioSafely = (audio) => {
    if (!audio) return;
    setIsBuffering(true);
    try {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setIsBuffering(false);
            setAudioError('');
          })
          .catch(() => {
            setIsBuffering(false);
            setIsPlaying(false);
            setAudioError('Tap PLAY once more to start 90.4 FM audio or drop MP3s in public/songs/.');
          });
      } else {
        setIsPlaying(true);
        setIsBuffering(false);
      }
    } catch {
      setIsBuffering(false);
      setIsPlaying(false);
      setAudioError('Playback unavailable on this device — drop MP3s in public/songs/ or retry.');
    }
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setAudioError('');

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      setIsBuffering(false);
      return;
    }

    if (!audio.getAttribute('src')) {
      audio.src = resolvedSrc;
    }
    playAudioSafely(audio);
  };

  const selectTrack = (idx) => {
    const nextTrack = CASSETTE_TRACKS[idx];
    if (!nextTrack) return;

    const useLocal = Boolean(localMapRef.current[nextTrack.localSrc]);
    const nextSrc = useLocal ? nextTrack.localSrc : nextTrack.streamUrl;

    setActiveTrackIdx(idx);
    setResolvedSrc(nextSrc);
    setSourceSourceType(useLocal ? 'LOCAL MP3' : 'CRATER STREAM');
    setAudioError('');
    setCurrentTime(0);
    setDuration(0);

    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.src = nextSrc;
      audio.load();
      playAudioSafely(audio);
    }
  };

  const handleNext = () => selectTrack((activeTrackIdx + 1) % CASSETTE_TRACKS.length);
  const handlePrev = () =>
    selectTrack((activeTrackIdx - 1 + CASSETTE_TRACKS.length) % CASSETTE_TRACKS.length);

  const handleSeek = (e) => {
    const nextTime = parseFloat(e.target.value);
    const audio = audioRef.current;
    if (audio && Number.isFinite(nextTime)) {
      audio.currentTime = nextTime;
      setCurrentTime(nextTime);
    }
  };

  const handleAudioError = () => {
    setIsBuffering(false);
    // Fall back to localSrc only if verified present during mount probe
    if (resolvedSrc === activeTrack.streamUrl && localMapRef.current[activeTrack.localSrc]) {
      const nextSrc = activeTrack.localSrc;
      setResolvedSrc(nextSrc);
      setSourceSourceType('LOCAL FALLBACK');
      const audio = audioRef.current;
      if (audio) {
        audio.src = nextSrc;
        audio.load();
        if (isPlayingRef.current) {
          playAudioSafely(audio);
        }
      }
      return;
    }

    setIsPlaying(false);
    setAudioError(
      `Stream unavailable for ${activeTrack.title}. Add ${activeTrack.localSrc} or retry.`
    );
  };

  return (
    <section
      id="jukebox"
      className="relative w-full py-24 md:py-32 px-4 sm:px-6 md:px-10 bg-[#040509] border-b border-white/10"
    >
      {/* Real HTML5 Audio Element (src managed imperatively so track switch play() is never aborted by React re-render) */}
      <audio
        ref={audioRef}
        preload="metadata"
        onTimeUpdate={() => {
          if (audioRef.current) setCurrentTime(audioRef.current.currentTime || 0);
        }}
        onLoadedMetadata={() => {
          if (audioRef.current && Number.isFinite(audioRef.current.duration)) {
            setDuration(audioRef.current.duration);
          }
        }}
        onWaiting={() => setIsBuffering(true)}
        onPlaying={() => {
          setIsBuffering(false);
          setIsPlaying(true);
        }}
        onEnded={handleNext}
        onError={handleAudioError}
      />

      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="font-mono-hud text-xs tracking-[0.14em] text-[#FF1E56] mb-3">
              [ SECTION 02 // REAL HTML5 AUDIO • 90.4 FM ]
            </div>
            <h2
              className="font-syne font-extrabold uppercase tracking-[-0.025em] leading-[1.0] text-[#F4F1EA]"
              style={{ fontSize: 'clamp(1.9rem, 4vw, 3.8rem)' }}
            >
              1994 LUNAR <span className="text-[#FF1E56]">WALKMAN</span> JUKEBOX
            </h2>
          </div>
          <p className="font-mono-hud text-xs text-[#8E92A4] max-w-sm">
            REAL MP3 STREAMING DECK WITH SCRUBBING &amp; LOCAL{' '}
            <code className="text-[#B8FF00]">/public/songs/</code> OVERRIDE SUPPORT.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Tactile 1994 Cassette Deck */}
          <div
            data-cursor="play"
            className="lg:col-span-7 rounded-2xl border border-white/20 bg-gradient-to-br from-[#121521] via-[#0B0D15] to-[#07080E] p-6 sm:p-8 flex flex-col justify-between shadow-[0_0_50px_rgba(255,30,86,0.12)]"
          >
            {/* Top Walkman Brand Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <span className="px-2.5 py-1 rounded bg-[#FF1E56] font-mono-hud text-[10px] font-bold tracking-[0.14em] text-[#F4F1EA]">
                  T-SERIES SPACE
                </span>
                <span className="font-mono-hud text-xs text-[#8E92A4]">
                  SOURCE: {sourceSourceType}
                </span>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 font-mono-hud text-[11px] ${
                  isPlaying ? 'text-[#B8FF00]' : 'text-[#8E92A4]'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    isPlaying ? 'bg-[#B8FF00] animate-ping' : 'bg-[#8E92A4]/50'
                  }`}
                />
                {isBuffering ? 'BUFFERING...' : isPlaying ? 'TAPE SPINNING' : 'PAUSED'}
              </span>
            </div>

            {/* Cassette Shell */}
            <div className="my-6 rounded-xl border border-white/20 bg-[#05060B] p-5 sm:p-6 relative overflow-hidden">
              <div className="rounded bg-[#F4F1EA] text-[#040509] px-4 py-2.5 mb-5 flex flex-wrap items-center justify-between gap-2 shadow-inner">
                <div>
                  <div className="font-mono-hud text-[10px] font-bold tracking-[0.12em] text-[#FF1E56]">
                    {activeTrack.side} • CHROME 90 MIN
                  </div>
                  <div className="font-syne font-extrabold text-sm sm:text-base tracking-tight">
                    {activeTrack.title}
                  </div>
                </div>
                <span className="font-desi text-sm text-[#1E3A8A]">जादू कैसेट</span>
              </div>

              {/* Dual Spinning Tape Reels */}
              <div className="relative h-28 sm:h-32 rounded-lg border border-white/15 bg-[#0D101B] flex items-center justify-around px-4">
                <div
                  ref={reelLeftRef}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-[#3B82F6]/60 bg-[#040509] flex items-center justify-center relative will-change-transform"
                >
                  <Disc3 className="w-10 h-10 text-[#F4F1EA]/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF1E56] absolute" />
                </div>

                <div className="hidden sm:flex flex-col items-center gap-1.5 w-40">
                  <div className="w-full h-1.5 bg-gradient-to-r from-[#3B82F6]/40 via-[#FF1E56]/60 to-[#3B82F6]/40 rounded-full" />
                  <span className="font-mono-hud text-[11px] tracking-[0.14em] text-[#F4F1EA]">
                    {formatTime(currentTime)} /{' '}
                    {duration > 0 ? formatTime(duration) : activeTrack.durationLabel}
                  </span>
                </div>

                <div
                  ref={reelRightRef}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-[#FF9F1C]/60 bg-[#040509] flex items-center justify-center relative will-change-transform"
                >
                  <Disc3 className="w-10 h-10 text-[#F4F1EA]/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#B8FF00] absolute" />
                </div>
              </div>

              {/* Progress Scrub Bar */}
              <div className="mt-4 flex items-center gap-3">
                <span className="sm:hidden font-mono-hud text-[10px] text-[#8E92A4]">
                  {formatTime(currentTime)}
                </span>
                <input
                  type="range"
                  min="0"
                  max={duration > 0 ? duration : 100}
                  step="0.5"
                  value={duration > 0 ? currentTime : 0}
                  onChange={handleSeek}
                  aria-label="Seek cassette playback progress"
                  className="w-full accent-[#B8FF00] cursor-pointer"
                />
                <span className="sm:hidden font-mono-hud text-[10px] text-[#8E92A4]">
                  {duration > 0 ? formatTime(duration) : activeTrack.durationLabel}
                </span>
              </div>

              {/* Equalizer Bars */}
              <div className="mt-4 h-12 flex items-end justify-between gap-1 px-1">
                {eqHeights.map((lvl, idx) => (
                  <div
                    key={idx}
                    className="flex-1 rounded-t transition-all duration-100"
                    style={{
                      height: `${lvl}%`,
                      background:
                        idx % 3 === 0 ? '#FF1E56' : idx % 3 === 1 ? '#3B82F6' : '#B8FF00',
                      opacity: isPlaying ? 0.92 : 0.25,
                    }}
                  />
                ))}
              </div>
            </div>

            {audioError && (
              <div className="mb-4 p-3 rounded-lg border border-[#FF1E56]/50 bg-[#FF1E56]/12 flex items-center gap-2 font-mono-hud text-[11px] text-[#FF1E56]">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{audioError}</span>
              </div>
            )}

            {/* Transport & Volume Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous cassette track"
                  className="p-3 rounded-full border border-white/15 bg-[#040509] hover:border-[#3B82F6] text-[#F4F1EA] cursor-pointer"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause cassette' : 'Play cassette'}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF1E56] hover:bg-[#ff3266] text-[#F4F1EA] font-mono-hud text-xs font-bold tracking-[0.1em] uppercase shadow-[0_0_24px_rgba(255,30,86,0.45)] cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isPlaying ? 'PAUSE TAPE' : 'BAJAO TAPE ♪'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next cassette track"
                  className="p-3 rounded-full border border-white/15 bg-[#040509] hover:border-[#3B82F6] text-[#F4F1EA] cursor-pointer"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                  className="p-2 rounded-lg border border-white/15 text-[#F4F1EA] hover:border-[#B8FF00] cursor-pointer"
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4 text-[#FF1E56]" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-[#B8FF00]" />
                  )}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={(e) => {
                    setVolume(parseFloat(e.target.value));
                    if (isMuted) setIsMuted(false);
                  }}
                  aria-label="Cassette volume"
                  className="w-24 accent-[#FF1E56] cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Right: Tracklist Inlay Card */}
          <div className="lg:col-span-5 rounded-2xl border border-white/15 bg-[#0B0D15] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="font-mono-hud text-xs tracking-[0.14em] text-[#FF9F1C]">
                  INLAY CARD // 90s HITS
                </span>
                <span className="font-mono-hud text-[10px] text-[#8E92A4]">ALIEN STEREO</span>
              </div>

              <div className="mt-4 space-y-3">
                {CASSETTE_TRACKS.map((track, idx) => {
                  const selected = idx === activeTrackIdx;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => selectTrack(idx)}
                      data-cursor="play"
                      className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                        selected
                          ? 'border-[#FF1E56] bg-[#FF1E56]/12 shadow-[0_0_24px_rgba(255,30,86,0.18)]'
                          : 'border-white/10 bg-[#040509]/70 hover:border-white/30'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span
                          className={`font-mono-hud text-[10px] tracking-[0.12em] ${
                            selected ? 'text-[#B8FF00]' : 'text-[#3B82F6]'
                          }`}
                        >
                          {track.side}
                        </span>
                        <span className="font-mono-hud text-[11px] text-[#8E92A4]">
                          {track.durationLabel}
                        </span>
                      </div>
                      <div className="font-syne font-bold text-sm text-[#F4F1EA] chromatic-hover">
                        {track.title}
                      </div>
                      <div className="font-mono-hud text-[10px] text-[#8E92A4] mt-1">
                        {track.artist}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 p-3.5 rounded-lg border border-[#3B82F6]/30 bg-[#3B82F6]/10 font-mono-hud text-[11px] text-[#93C5FD]">
              PRO TIP: Drop your own Bollywood MP3s as{' '}
              <code className="text-[#B8FF00]">/public/songs/track1.mp3</code>..
              <code className="text-[#B8FF00]">track4.mp3</code> to auto-override!
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
