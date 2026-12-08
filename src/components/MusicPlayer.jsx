import { useRef } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Music,
  Upload,
  Heart,
  Volume2,
} from "lucide-react";

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

/**
 * Interactive romantic vinyl music player supporting both configured/uploaded MP3s
 * and the built-in romantic Web Audio music-box synthesizer.
 */
export function MusicPlayer({
  tracks,
  currentIndex,
  isPlaying,
  currentTime,
  duration,
  onTogglePlay,
  onPrev,
  onNext,
  onSelectTrack,
  onSeek,
  onUploadFile,
}) {
  const fileInputRef = useRef(null);
  const currentTrack = tracks[currentIndex] || tracks[0];
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onUploadFile(file);
    e.target.value = "";
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-white/80 backdrop-blur-md rounded-3xl border border-pink-100 shadow-[0_20px_50px_rgba(190,24,93,0.14)] p-5 sm:p-8">
      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6 md:gap-8 items-center">
        {/* Left: Small Album Cover Area + Upload Option */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-2xl overflow-hidden bg-gradient-to-br from-pink-100 via-rose-100 to-peach-100 border-2 border-white shadow-md flex flex-col items-center justify-center relative">
            {currentTrack?.coverSrc ? (
              <img
                src={currentTrack.coverSrc}
                alt={`${currentTrack.title} album cover`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-center p-4">
                <div className="w-14 h-14 rounded-full bg-white/85 flex items-center justify-center shadow-sm mb-2">
                  <Heart
                    className="w-7 h-7 text-rose-500 fill-rose-400"
                    aria-hidden="true"
                  />
                </div>
                <span className="font-cursive text-2xl text-rose-700 leading-none">
                  Our Song
                </span>
                <span className="text-[11px] font-semibold text-rose-500/80 mt-1">
                  Track {currentIndex + 1} of {tracks.length}
                </span>
              </div>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            onChange={handleFileChange}
            className="sr-only"
            id="custom-mp3-upload"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-pink-50 hover:bg-pink-100 text-rose-700 border border-pink-200 transition cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            Add Your Own MP3
          </button>
        </div>

        {/* Center/Right: Spinning Vinyl Record + Playback Controls */}
        <div className="flex flex-col items-center">
          {/* Large Black Vinyl Record with Pink Center Label */}
          <div className="relative w-52 h-52 sm:w-60 sm:h-60 mb-5 flex items-center justify-center">
            {/* Vinyl Disc */}
            <div
              data-playing={isPlaying ? "true" : "false"}
              className="vinyl-disc relative w-full h-full rounded-full bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-950 shadow-[0_18px_38px_rgba(30,10,20,0.32)] flex items-center justify-center border-4 border-neutral-800"
              aria-hidden="true"
            >
              {/* Vinyl Grooves */}
              <div className="absolute inset-3 rounded-full border border-white/10" />
              <div className="absolute inset-6 rounded-full border border-white/10" />
              <div className="absolute inset-10 rounded-full border border-white/10" />
              <div className="absolute inset-14 rounded-full border border-white/10" />

              {/* Specular Vinyl Sheen */}
              <div
                className="absolute inset-0 rounded-full opacity-25 pointer-events-none"
                style={{
                  background:
                    "conic-gradient(from 45deg, transparent 0deg, rgba(255,255,255,0.45) 30deg, transparent 70deg, transparent 180deg, rgba(255,255,255,0.35) 210deg, transparent 250deg)",
                }}
              />

              {/* Beautiful Pink Center Label */}
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-pink-300 via-rose-400 to-pink-500 border-4 border-pink-100 shadow-inner flex flex-col items-center justify-center text-white px-2 text-center">
                <Music className="w-4 h-4 mb-0.5 opacity-90" />
                <span className="text-[9px] font-bold uppercase tracking-wider leading-tight line-clamp-2">
                  {currentTrack?.title}
                </span>
                {/* Spindle Hole */}
                <div className="w-3.5 h-3.5 rounded-full bg-neutral-900 border-2 border-pink-100 mt-1" />
              </div>
            </div>

            {/* Tonearm Needle */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: isPlaying ? 22 : 2 }}
              transition={{ type: "spring", stiffness: 120, damping: 16 }}
              style={{ originX: "80%", originY: "15%" }}
              className="absolute -top-2 -right-2 w-16 h-24 pointer-events-none"
            >
              <svg viewBox="0 0 80 120" className="w-full h-full drop-shadow-md">
                <circle cx="58" cy="18" r="12" fill="#f9a8d4" stroke="#ffffff" strokeWidth="3" />
                <path
                  d="M58 18 L52 78 L34 102"
                  stroke="#e5e7eb"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <rect x="26" y="96" width="12" height="16" rx="3" transform="rotate(35 32 104)" fill="#be185d" />
              </svg>
            </motion.div>
          </div>

          {/* Song Title & Artist */}
          <div className="text-center mb-4">
            <h2 className="font-cursive text-3xl sm:text-4xl text-rose-700 leading-tight">
              {currentTrack?.title}
            </h2>
            <p className="text-sm font-semibold text-rose-500 mt-0.5">
              {currentTrack?.artist}
            </p>
            {currentTrack?.note && (
              <p className="font-handwriting text-lg text-rose-700/80 mt-1">
                “{currentTrack.note}”
              </p>
            )}
          </div>

          {/* Progress Bar */}
          <div className="w-full max-w-sm mb-4">
            <input
              type="range"
              min={0}
              max={duration || 100}
              step={0.5}
              value={currentTime}
              onChange={(e) => onSeek(Number(e.target.value))}
              aria-label="Song progress"
              className="w-full accent-rose-500 cursor-pointer h-2 rounded-full"
              style={{
                background: `linear-gradient(to right, #f43f75 ${progressPct}%, #fecddf ${progressPct}%)`,
              }}
            />
            <div className="flex justify-between text-xs font-semibold text-rose-600/80 mt-1">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Play / Pause / Prev / Next Controls */}
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous song"
              className="w-12 h-12 rounded-full bg-pink-50 hover:bg-pink-100 active:scale-95 text-rose-700 flex items-center justify-center border border-pink-200 transition cursor-pointer"
            >
              <SkipBack className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? "Pause music" : "Play music"}
              className="w-16 h-16 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 active:scale-95 text-white shadow-lg shadow-rose-300/70 flex items-center justify-center transition cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-7 h-7 fill-white" aria-hidden="true" />
              ) : (
                <Play className="w-7 h-7 fill-white ml-0.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onNext}
              aria-label="Next song"
              className="w-12 h-12 rounded-full bg-pink-50 hover:bg-pink-100 active:scale-95 text-rose-700 flex items-center justify-center border border-pink-200 transition cursor-pointer"
            >
              <SkipForward className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Playlist Track Selector */}
      <div className="mt-6 pt-5 border-t border-pink-100">
        <p className="text-xs font-bold uppercase tracking-wider text-rose-500 mb-2.5 flex items-center gap-1.5">
          <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
          Up Next In Our Playlist
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {tracks.map((track, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => onSelectTrack(idx)}
                className={`text-left px-3.5 py-2.5 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-2 ${
                  active
                    ? "bg-gradient-to-r from-rose-50 to-pink-50 border-rose-300 shadow-xs"
                    : "bg-white/70 hover:bg-pink-50/70 border-pink-100"
                }`}
              >
                <div className="min-w-0">
                  <p className="font-semibold text-sm text-rose-800 truncate">
                    {track.title}
                  </p>
                  <p className="text-xs text-rose-500/85 truncate">{track.artist}</p>
                </div>
                <span className="text-xs font-semibold text-rose-500 shrink-0">
                  {active && isPlaying ? "♪ Playing" : track.durationLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
