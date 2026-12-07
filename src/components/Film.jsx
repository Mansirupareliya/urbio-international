import { useEffect, useRef, useState } from 'react';
import { useInView } from '../hooks/useInView';
import { Expand, Pause, Play } from './Icons';
import Reveal from './Reveal';

const VIDEO_SRC = '/video/urbio-film.mp4?v=2'; // bump ?v= when the file is replaced

const fmt = (s) => {
  const t = Number.isFinite(s) ? Math.max(0, s) : 0;
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
};

const SoundOn = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 9h4l5-4v14l-5-4H4Z" />
    <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />
  </svg>
);
const SoundOff = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 9h4l5-4v14l-5-4H4Z" />
    <path d="m17 9 5 6M22 9l-5 6" />
  </svg>
);

export default function Film() {
  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const [wrapRef, inView] = useInView({ threshold: 0.35, once: false });
  const [wantPlay, setWantPlay] = useState(true); // user intent (play/pause button)
  const [playing, setPlaying] = useState(false); // actual video state
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Play while the film is on screen (and the visitor has not paused it).
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (inView && wantPlay) v.play().catch(() => setWantPlay(false));
    else v.pause();
  }, [inView, wantPlay]);

  const toggle = () => setWantPlay((p) => !p);

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const seek = (e) => {
    const v = videoRef.current;
    if (!v || !duration) return;
    const r = e.currentTarget.getBoundingClientRect();
    v.currentTime = Math.min(duration, Math.max(0, ((e.clientX - r.left) / r.width) * duration));
  };

  const fullscreen = () => {
    const el = playerRef.current;
    if (!document.fullscreenElement) el?.requestFullscreen?.();
    else document.exitFullscreen?.();
  };

  const pct = duration ? (time / duration) * 100 : 0;

  return (
    <section className="section film" id="film">
      <div className="container">
        <div className="section-head section-head--center">
          <Reveal>
            <p className="eyebrow eyebrow--light">The Urbio film</p>
            <h2 className="h2 h2--light">
              From soil to <em>spoon</em>
            </h2>
          </Reveal>
        </div>

        <div ref={wrapRef}>
          <Reveal variant="zoom">
            <div
              ref={playerRef}
              className={`player ${playing ? 'is-playing' : 'is-paused'}`}
              onKeyDown={(e) => {
                const v = videoRef.current;
                if (e.key === ' ' || e.key === 'k') {
                  e.preventDefault();
                  toggle();
                }
                if (e.key === 'm') toggleMute();
                if (e.key === 'f') fullscreen();
                if (v && e.key === 'ArrowRight') v.currentTime = Math.min(duration, v.currentTime + 5);
                if (v && e.key === 'ArrowLeft') v.currentTime = Math.max(0, v.currentTime - 5);
              }}
              tabIndex={0}
              aria-label="Urbio brand film. Space to play or pause, M to mute, F for fullscreen, arrow keys to skip 5 seconds."
            >
              <div className="player__stage" onClick={toggle}>
                <video
                  ref={videoRef}
                  className="player__video"
                  src={VIDEO_SRC}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
                  onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                  onDurationChange={(e) => setDuration(e.currentTarget.duration)}
                />
                <div className="player__vignette" />

                <button
                  className="player__big"
                  aria-label={playing ? 'Pause film' : 'Play film'}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle();
                  }}
                >
                  {playing ? <Pause size={28} /> : <Play size={30} />}
                </button>
              </div>

              <div className="player__controls">
                <button className="player__btn" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>
                  {playing ? <Pause size={18} /> : <Play size={18} />}
                </button>
                <div
                  className="player__progress"
                  role="slider"
                  tabIndex={0}
                  aria-label="Seek"
                  aria-valuemin={0}
                  aria-valuemax={Math.round(duration)}
                  aria-valuenow={Math.round(time)}
                  onClick={seek}
                >
                  <span className="player__progress-fill" style={{ width: `${pct}%` }} />
                  <span className="player__progress-knob" style={{ left: `${pct}%` }} />
                </div>
                <span className="player__time">
                  {fmt(time)} / {fmt(duration)}
                </span>
                <button className="player__btn" onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'}>
                  {muted ? <SoundOff /> : <SoundOn />}
                </button>
                <button className="player__btn" onClick={fullscreen} aria-label="Fullscreen">
                  <Expand size={18} />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
