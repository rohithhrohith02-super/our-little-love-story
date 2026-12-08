import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { TulipBouquet } from "../components/TulipBouquet";
import { triggerRomanticConfetti } from "../utils/confetti";
import { loveStoryConfig } from "../config/loveStoryConfig";

export function Tulips({ onNext }) {
  const { screen4 } = loveStoryConfig;
  const [petalCount, setPetalCount] = useState(0);

  const handleBloom = () => {
    setPetalCount((c) => c + 1);
    triggerRomanticConfetti("medium");
  };

  return (
    <section className="relative z-10 w-full max-w-5xl mx-auto px-4 py-4 sm:py-8 flex flex-col items-center text-center">
      {/* Decorative Floral Border Frame */}
      <div className="relative w-full rounded-[2rem] bg-white/55 backdrop-blur-md border-2 border-pink-200/80 shadow-[0_22px_55px_rgba(190,24,93,0.12)] px-4 py-6 sm:px-8 sm:py-9 overflow-hidden">
        {/* Corner floral accents */}
        <span className="absolute top-3 left-4 text-2xl opacity-75 select-none" aria-hidden="true">
          🌸
        </span>
        <span className="absolute top-3 right-4 text-2xl opacity-75 select-none" aria-hidden="true">
          🌷
        </span>
        <span className="absolute bottom-3 left-4 text-2xl opacity-75 select-none" aria-hidden="true">
          🌷
        </span>
        <span className="absolute bottom-3 right-4 text-2xl opacity-75 select-none" aria-hidden="true">
          🌸
        </span>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-5"
        >
          <h1 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-rose-700 leading-tight">
            {screen4.heading}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base font-medium text-rose-700/85">
            {screen4.subtitle}
          </p>
        </motion.div>

        {/* Responsive Bouquet + Speech Bubbles Composition */}
        <div className="relative grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-5 items-center my-2">
          {/* Left Speech Bubbles (Desktop) */}
          <div className="flex flex-col gap-3.5 items-center md:items-end order-2 md:order-1">
            {screen4.messages.slice(0, 2).map((msg, i) => (
              <motion.button
                key={msg}
                type="button"
                onClick={handleBloom}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.12 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="relative max-w-[230px] bg-white px-4 py-2.5 rounded-2xl rounded-br-sm border border-pink-200 shadow-sm text-rose-700 font-handwriting text-xl sm:text-2xl leading-snug cursor-pointer"
              >
                {msg}
              </motion.button>
            ))}
          </div>

          {/* Center Floating Pink Tulip Bouquet */}
          <div className="order-1 md:order-2 flex flex-col items-center">
            <TulipBouquet onBloomTap={handleBloom} />
            <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-rose-500">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              {petalCount > 0 ? "Blooming with love! 🌷" : "Tap the bouquet to sprinkle petals"}
            </span>
          </div>

          {/* Right Speech Bubbles (Desktop) */}
          <div className="flex flex-col gap-3.5 items-center md:items-start order-3">
            {screen4.messages.slice(2, 5).map((msg, i) => (
              <motion.button
                key={msg}
                type="button"
                onClick={handleBloom}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.12 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="relative max-w-[230px] bg-white px-4 py-2.5 rounded-2xl rounded-bl-sm border border-pink-200 shadow-sm text-rose-700 font-handwriting text-xl sm:text-2xl leading-snug cursor-pointer"
              >
                {msg}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="mt-7">
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 active:scale-95 text-white font-semibold text-base shadow-lg shadow-rose-300/60 transition cursor-pointer"
          >
            <span>{screen4.nextButtonText}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
