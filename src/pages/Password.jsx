import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { PhotoFrame } from "../components/PhotoFrame";
import { SecretCode } from "../components/SecretCode";
import { loveStoryConfig } from "../config/loveStoryConfig";
import { playSparkleChime } from "../utils/synthMusic";
import { triggerRomanticConfetti } from "../utils/confetti";

export function Password({ onUnlock }) {
  const { screen2, secretCode } = loveStoryConfig;

  const handleSuccess = () => {
    playSparkleChime();
    triggerRomanticConfetti("medium");
    window.setTimeout(() => {
      onUnlock();
    }, 450);
  };

  return (
    <section className="relative z-10 w-full max-w-3xl mx-auto px-4 py-4 sm:py-6 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-5"
      >
        <h1 className="font-cursive text-4xl sm:text-5xl text-rose-700 leading-tight">
          {screen2.heading}
        </h1>
        <p className="text-sm sm:text-base text-rose-700/80 font-medium mt-1 flex items-center justify-center gap-1.5">
          <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" aria-hidden="true" />
          <span>{screen2.hintLabel}</span>
          <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" aria-hidden="true" />
        </p>
      </motion.div>

      <div className="w-full grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 md:gap-8 items-center justify-items-center">
        {/* Two Cute Heart-Shaped Photo Frames on Top/Left */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="flex flex-row md:flex-col items-center justify-center gap-4 sm:gap-5"
        >
          <PhotoFrame
            shape="heart"
            src={screen2.leftPhoto.src}
            alt={screen2.leftPhoto.alt}
            caption={screen2.leftPhoto.caption}
            focalPoint={screen2.leftPhoto.focalPoint || "left"}
            className="-rotate-6"
          />
          <PhotoFrame
            shape="heart"
            src={screen2.rightPhoto.src}
            alt={screen2.rightPhoto.alt}
            caption={screen2.rightPhoto.caption}
            focalPoint={screen2.rightPhoto.focalPoint || "right"}
            className="rotate-6"
          />
        </motion.div>

        {/* Numeric Keypad & 4 Secret Input Boxes */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="w-full"
        >
          <SecretCode
            expectedCode={secretCode}
            errorMessage={screen2.errorMessage}
            onSuccess={handleSuccess}
          />
        </motion.div>
      </div>
    </section>
  );
}
