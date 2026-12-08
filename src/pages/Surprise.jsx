import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart, Sparkles, X } from "lucide-react";
import { GiftBox } from "../components/GiftBox";
import { PhotoFrame } from "../components/PhotoFrame";
import { triggerRomanticConfetti } from "../utils/confetti";
import { loveStoryConfig } from "../config/loveStoryConfig";
import { playSparkleChime } from "../utils/synthMusic";

export function Surprise({ onNext }) {
  const { screen7 } = loveStoryConfig;
  const [opened, setOpened] = useState(false);

  const handleReveal = () => {
    setOpened(true);
    playSparkleChime();
    triggerRomanticConfetti("grand");
  };

  useEffect(() => {
    if (!opened) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpened(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [opened]);

  return (
    <section className="relative z-10 w-full max-w-3xl mx-auto px-4 py-6 sm:py-10 flex flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/85 border border-pink-200 text-xs font-semibold text-rose-600 shadow-2xs mb-3">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          A Special Moment
        </span>

        <h1 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-rose-700 leading-tight">
          {screen7.heading}
        </h1>
        <p className="mt-2 text-base sm:text-lg font-medium text-rose-800/85">
          {screen7.prompt}
        </p>
      </motion.div>

      {/* Glowing Centerpiece Gift Box */}
      <div className="my-8 sm:my-10">
        <GiftBox
          isOpen={opened}
          onClick={handleReveal}
          boxColor="#ffd6e6"
          ribbonColor="#e11d74"
          ribbonStyle="sparkle"
          size="lg"
          glow={true}
        />
      </div>

      <button
        type="button"
        onClick={handleReveal}
        className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 active:scale-95 text-white font-semibold text-base shadow-lg shadow-rose-300/70 transition cursor-pointer"
      >
        <Heart className="w-4 h-4 fill-white" aria-hidden="true" />
        <span>{screen7.tapButtonText}</span>
      </button>

      {/* Full-Screen Romantic Reveal Overlay */}
      <AnimatePresence>
        {opened && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="fixed inset-0 z-50 bg-gradient-to-br from-pink-100/95 via-rose-50/95 to-orange-50/95 backdrop-blur-lg flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 12, opacity: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 20 }}
              className="relative w-full max-w-xl bg-white/95 rounded-[2rem] border-2 border-pink-200 shadow-[0_28px_70px_rgba(190,24,93,0.24)] p-6 sm:p-9 text-center"
            >
              <button
                type="button"
                onClick={() => setOpened(false)}
                aria-label="Close reveal"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-pink-50 hover:bg-pink-100 text-rose-600 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <p className="text-xs font-bold uppercase tracking-widest text-rose-500 mb-2">
                Just For You ✨
              </p>

              <h2 className="font-cursive text-4xl sm:text-5xl text-rose-700 leading-tight mb-5">
                {screen7.revealTitle}
              </h2>

              <div className="max-w-sm mx-auto mb-5">
                <PhotoFrame
                  shape="polaroid"
                  src={screen7.revealPhotoSrc}
                  alt={screen7.revealPhotoAlt}
                  caption={`${loveStoryConfig.myName} & ${loveStoryConfig.herName} ♡`}
                />
              </div>

              <p className="font-handwriting text-2xl sm:text-3xl text-rose-800 leading-snug mb-7">
                “{screen7.revealMessage}”
              </p>

              <button
                type="button"
                autoFocus
                onClick={() => {
                  setOpened(false);
                  onNext();
                }}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 active:scale-95 text-white font-semibold text-base shadow-lg shadow-rose-300/70 transition cursor-pointer"
              >
                <span>{screen7.continueButtonText}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
