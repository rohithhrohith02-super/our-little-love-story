import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart, Sparkles, Ticket } from "lucide-react";
import { GiftBox } from "../components/GiftBox";
import { PhotoFrame } from "../components/PhotoFrame";
import { triggerRomanticConfetti } from "../utils/confetti";
import { loveStoryConfig } from "../config/loveStoryConfig";
import { playSparkleChime } from "../utils/synthMusic";

const GIFT_STYLES = [
  { boxColor: "#ffd6e6", ribbonColor: "#e11d74", ribbonStyle: "satin" },
  { boxColor: "#ffe9df", ribbonColor: "#f43f75", ribbonStyle: "pearl" },
  { boxColor: "#ffe4ee", ribbonColor: "#db2777", ribbonStyle: "sparkle" },
];

export function Gifts({ onNext }) {
  const { screen6 } = loveStoryConfig;
  const [openedIds, setOpenedIds] = useState([]);
  const [selectedGift, setSelectedGift] = useState(null);

  const handleOpen = (gift) => {
    if (!openedIds.includes(gift.id)) {
      setOpenedIds((prev) => [...prev, gift.id]);
      triggerRomanticConfetti("medium");
      playSparkleChime();
    }
    setSelectedGift(gift);
  };

  return (
    <section className="relative z-10 w-full max-w-4xl mx-auto px-4 py-4 sm:py-6 flex flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-rose-700 leading-tight">
          {screen6.heading}
        </h1>
        <p className="mt-1.5 text-base sm:text-lg font-medium text-rose-800/80">
          {screen6.subtitle}
        </p>
      </motion.div>

      {/* 3 Gifts Horizontal on Desktop / Responsive Grid on Mobile */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 w-full max-w-3xl place-items-center">
        {screen6.gifts.map((gift, idx) => {
          const style = GIFT_STYLES[idx % GIFT_STYLES.length];
          const isOpen = openedIds.includes(gift.id);
          return (
            <motion.div
              key={gift.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * idx }}
              className="w-full flex justify-center"
            >
              <GiftBox
                isOpen={isOpen}
                onClick={() => handleOpen(gift)}
                label={gift.boxTitle}
                tag={gift.tag}
                boxColor={style.boxColor}
                ribbonColor={style.ribbonColor}
                ribbonStyle={style.ribbonStyle}
                size="md"
              />
            </motion.div>
          );
        })}
      </div>

      {/* Interactive Gift Surprise Reveal Panel */}
      <AnimatePresence mode="wait">
        {selectedGift && (
          <motion.div
            key={selectedGift.id}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.35 }}
            className="mt-6 w-full max-w-xl bg-white/90 backdrop-blur-md rounded-3xl border-2 border-pink-200 shadow-[0_20px_48px_rgba(190,24,93,0.15)] p-5 sm:p-7"
          >
            <h2 className="font-cursive text-3xl sm:text-4xl text-rose-700 mb-3">
              {selectedGift.title}
            </h2>

            {selectedGift.type === "message" && (
              <div className="space-y-3">
                <p className="text-base sm:text-lg text-rose-900/90 leading-relaxed font-medium">
                  {selectedGift.message}
                </p>
                <div className="flex justify-center gap-1.5 pt-1 text-rose-500">
                  <Heart className="w-4 h-4 fill-rose-500" aria-hidden="true" />
                  <Heart className="w-4 h-4 fill-rose-400" aria-hidden="true" />
                  <Heart className="w-4 h-4 fill-rose-500" aria-hidden="true" />
                </div>
              </div>
            )}

            {selectedGift.type === "photo" && (
              <div className="max-w-sm mx-auto">
                <PhotoFrame
                  shape="polaroid"
                  src={selectedGift.photoSrc}
                  alt={selectedGift.photoAlt}
                  caption={selectedGift.photoCaption}
                />
                {selectedGift.dateLabel && (
                  <p className="mt-2.5 text-xs font-bold uppercase tracking-wider text-rose-500">
                    {selectedGift.dateLabel}
                  </p>
                )}
              </div>
            )}

            {selectedGift.type === "animation" && (
              <div className="space-y-4">
                <p className="text-base sm:text-lg text-rose-900/90 leading-relaxed font-medium">
                  {selectedGift.message}
                </p>
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: [1, 1.03, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-gradient-to-r from-pink-100 via-rose-100 to-peach-100 border-2 border-dashed border-rose-400 text-rose-700 font-bold shadow-sm"
                >
                  <Ticket className="w-5 h-5 text-rose-500" aria-hidden="true" />
                  <span className="tracking-wide">{selectedGift.couponCode}</span>
                  <Sparkles className="w-4 h-4 text-rose-500" aria-hidden="true" />
                </motion.div>
                <div>
                  <button
                    type="button"
                    onClick={() => triggerRomanticConfetti("grand")}
                    className="text-xs font-semibold text-rose-600 underline underline-offset-4 hover:text-rose-700 cursor-pointer"
                  >
                    Send more floating hearts 💕
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-8">
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 active:scale-95 text-white font-semibold text-base shadow-lg shadow-rose-300/60 transition cursor-pointer"
        >
          <span>{screen6.nextButtonText}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
