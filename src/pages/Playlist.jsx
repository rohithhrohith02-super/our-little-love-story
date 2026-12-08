import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MusicPlayer } from "../components/MusicPlayer";
import { loveStoryConfig } from "../config/loveStoryConfig";

export function Playlist({
  tracks,
  currentIndex,
  isPlaying,
  currentTime,
  duration,
  onTogglePlay,
  onPrev,
  onNextTrack,
  onSelectTrack,
  onSeek,
  onUploadFile,
  onNext,
}) {
  const { screen5 } = loveStoryConfig;

  return (
    <section className="relative z-10 w-full max-w-4xl mx-auto px-4 py-4 sm:py-6 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-5"
      >
        <h1 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-rose-700 leading-tight">
          {screen5.heading}
        </h1>
        <p className="mt-1.5 text-base sm:text-lg font-medium text-rose-800/80">
          {screen5.subtitle}
        </p>
      </motion.div>

      <MusicPlayer
        tracks={tracks}
        currentIndex={currentIndex}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        onTogglePlay={onTogglePlay}
        onPrev={onPrev}
        onNext={onNextTrack}
        onSelectTrack={onSelectTrack}
        onSeek={onSeek}
        onUploadFile={onUploadFile}
      />

      <div className="mt-7">
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 active:scale-95 text-white font-semibold text-base shadow-lg shadow-rose-300/60 transition cursor-pointer"
        >
          <span>{screen5.nextButtonText}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
