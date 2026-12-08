import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import { GiftBox } from "../components/GiftBox";
import { triggerRomanticConfetti } from "../utils/confetti";
import { loveStoryConfig } from "../config/loveStoryConfig";
import { playSparkleChime } from "../utils/synthMusic";

export function Unlock({ onNext }) {
  const { screen3 } = loveStoryConfig;
  const [openedIds, setOpenedIds] = useState([]);
  const [activeGift, setActiveGift] = useState(null);

  const handleOpenGift = (gift) => {
    const firstTime = !openedIds.includes(gift.id);
    if (firstTime) {
      setOpenedIds((prev) => [...prev, gift.id]);
      triggerRomanticConfetti("medium");
      playSparkleChime();
    }
    setActiveGift(gift);
  };

  return (
    <section className="relative z-10 w-full max-w-4xl mx-auto px-4 py-4 sm:py-8 flex flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/85 border border-pink-200 text-xs font-semibold text-rose-600 shadow-2xs mb-3">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          Secret Code Accepted!
        </span>

        <h1 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-rose-700 leading-tight">
          {screen3.heading}
        </h1>
        <p className="mt-2 text-base sm:text-lg font-medium text-rose-800/85">
          {screen3.subtitle}
        </p>
        <p className="mt-1 text-xs sm:text-sm text-rose-600/80 font-medium">
          Tap each gift box below to peek inside ({openedIds.length}/{screen3.gifts.length} opened)
        </p>
      </motion.div>

      {/* Three Large Illustrated Gift Boxes */}
      <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 w-full max-w-3xl place-items-center">
        {screen3.gifts.map((gift, index) => {
          const isOpen = openedIds.includes(gift.id);
          return (
            <motion.div
              key={gift.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.45 }}
              className="w-full flex justify-center"
            >
              <GiftBox
                isOpen={isOpen}
                onClick={() => handleOpenGift(gift)}
                label={gift.label}
                tag={isOpen ? "Tap to read" : "Tap to open"}
                boxColor={gift.boxColor}
                ribbonColor={gift.ribbonColor}
                ribbonStyle="satin"
                size="md"
              />
            </motion.div>
          );
        })}
      </div>

      {/* Revealed Surprise Message Panel */}
      <AnimatePresence mode="wait">
        {activeGift && (
          <motion.div
            key={activeGift.id}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.35 }}
            className="mt-6 w-full max-w-xl bg-white/90 backdrop-blur-md rounded-3xl border-2 border-pink-200 shadow-[0_18px_40px_rgba(190,24,93,0.14)] p-5 sm:p-6 text-center"
          >
            <div className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-pink-100 text-rose-600 mb-2">
              <Heart className="w-4 h-4 fill-rose-500" aria-hidden="true" />
            </div>
            <h2 className="font-cursive text-3xl text-rose-700">
              {activeGift.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-rose-900/90 leading-relaxed font-medium">
              {activeGift.message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Next Button */}
      <div className="mt-8">
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 active:scale-95 text-white font-semibold text-base shadow-lg shadow-rose-300/60 transition cursor-pointer"
        >
          <span>{screen3.nextButtonText}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
