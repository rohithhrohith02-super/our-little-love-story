import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { HeartQRCode } from "../components/HeartQRCode";
import { loveStoryConfig } from "../config/loveStoryConfig";

export function Welcome({ onNext }) {
  const { screen1, deployedUrl } = loveStoryConfig;

  const qrTargetUrl = useMemo(() => {
    const base =
      deployedUrl && deployedUrl.trim().length > 0
        ? deployedUrl.trim().replace(/\/+$/, "")
        : `${window.location.origin}${window.location.pathname}`;
    const separator = base.includes("?") ? "&" : "?";
    return `${base}${separator}screen=password`;
  }, [deployedUrl]);

  return (
    <section className="relative z-10 w-full max-w-2xl mx-auto px-4 py-4 sm:py-8 flex flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-3"
      >
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/80 border border-pink-200 text-xs font-semibold text-rose-600 shadow-2xs mb-3">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          For {loveStoryConfig.herName}
        </span>

        <h1 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-rose-700 leading-tight drop-shadow-2xs">
          {screen1.heading}
        </h1>
        <p className="mt-2 text-base sm:text-lg font-medium text-rose-800/85">
          {screen1.subtitle}
        </p>
      </motion.div>

      {/* Real Scannable Heart-Shaped QR Code */}
      <div className="my-2 sm:my-4 w-full flex justify-center">
        <HeartQRCode url={qrTargetUrl} />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.5 }}
        className="mt-3 flex flex-col items-center gap-4"
      >
        <p className="font-handwriting text-xl sm:text-2xl text-rose-700">
          {screen1.instruction}
        </p>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 active:scale-95 text-white font-semibold text-base shadow-lg shadow-rose-300/60 transition cursor-pointer"
        >
          <span>{screen1.buttonText}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </motion.div>
    </section>
  );
}
