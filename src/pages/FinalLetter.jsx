import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { LoveLetter } from "../components/LoveLetter";
import { loveStoryConfig } from "../config/loveStoryConfig";

export function FinalLetter({ onRestart }) {
  const { screen8, herName, myName } = loveStoryConfig;

  return (
    <section className="relative z-10 w-full max-w-5xl mx-auto px-4 py-4 sm:py-8 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <h1 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-rose-700 leading-tight">
          {screen8.heading}
        </h1>
      </motion.div>

      <LoveLetter
        herName={herName}
        myName={myName}
        salutation={screen8.salutation}
        paragraphs={screen8.paragraphs}
        closing={screen8.closing}
        signaturePrefix={screen8.signaturePrefix}
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-9 mb-4"
      >
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 active:scale-95 text-white font-semibold text-base shadow-lg shadow-rose-300/70 transition cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>{screen8.replayButtonText}</span>
        </button>
      </motion.div>
    </section>
  );
}
