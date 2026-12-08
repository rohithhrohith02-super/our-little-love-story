import { motion } from "framer-motion";

function CuteHeartCharacter() {
  return (
    <svg
      viewBox="0 0 180 200"
      className="w-28 h-32 sm:w-36 sm:h-40 drop-shadow-[0_10px_20px_rgba(190,24,93,0.14)]"
      role="img"
      aria-label="Cute bunny character holding a pink heart"
    >
      {/* Bunny Ears */}
      <ellipse cx="64" cy="40" rx="14" ry="34" transform="rotate(-10 64 40)" fill="#fff5f8" stroke="#f9a8d4" strokeWidth="3" />
      <ellipse cx="64" cy="42" rx="7" ry="22" transform="rotate(-10 64 42)" fill="#fbcfe8" />
      <ellipse cx="116" cy="40" rx="14" ry="34" transform="rotate(10 116 40)" fill="#fff5f8" stroke="#f9a8d4" strokeWidth="3" />
      <ellipse cx="116" cy="42" rx="7" ry="22" transform="rotate(10 116 42)" fill="#fbcfe8" />

      {/* Head & Body */}
      <circle cx="90" cy="88" r="42" fill="#ffffff" stroke="#f9a8d4" strokeWidth="3" />
      <ellipse cx="90" cy="148" rx="34" ry="36" fill="#ffffff" stroke="#f9a8d4" strokeWidth="3" />

      {/* Sweet Face */}
      <circle cx="74" cy="84" r="4.5" fill="#5c1934" />
      <circle cx="106" cy="84" r="4.5" fill="#5c1934" />
      <circle cx="75.5" cy="82.5" r="1.5" fill="#ffffff" />
      <circle cx="107.5" cy="82.5" r="1.5" fill="#ffffff" />
      {/* Rosy Cheeks */}
      <ellipse cx="64" cy="94" rx="7" ry="4.5" fill="#fda4c5" opacity="0.7" />
      <ellipse cx="116" cy="94" rx="7" ry="4.5" fill="#fda4c5" opacity="0.7" />
      {/* Tiny Smile */}
      <path d="M84 93 Q90 99 96 93" stroke="#9d174d" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Big Heart Held in Paws */}
      <path
        d="M90 166 C90 166 56 144 56 122 C56 109 66 100 77 100 C83.5 100 87.8 103.5 90 107.5 C92.2 103.5 96.5 100 103 100 C114 100 124 109 124 122 C124 144 90 166 90 166 Z"
        fill="#f43f75"
        stroke="#be185d"
        strokeWidth="2.5"
      />
      <path
        d="M68 117 C68 112 72 108 77 108"
        stroke="#ffe4ee"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Little Paws */}
      <ellipse cx="62" cy="134" rx="11" ry="8" transform="rotate(-20 62 134)" fill="#ffffff" stroke="#f9a8d4" strokeWidth="2.5" />
      <ellipse cx="118" cy="134" rx="11" ry="8" transform="rotate(20 118 134)" fill="#ffffff" stroke="#f9a8d4" strokeWidth="2.5" />
    </svg>
  );
}

function DecorativeFlowers() {
  return (
    <svg
      viewBox="0 0 160 210"
      className="w-24 h-32 sm:w-32 sm:h-40 drop-shadow-[0_10px_20px_rgba(190,24,93,0.12)]"
      role="img"
      aria-label="Decorative pink flowers"
    >
      {/* Stems */}
      <path d="M55 190 Q52 130 48 85" stroke="#539e6d" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <path d="M85 195 Q92 125 105 68" stroke="#4d9a6a" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <path d="M105 192 Q115 145 124 115" stroke="#6ab483" strokeWidth="4" strokeLinecap="round" fill="none" />

      {/* Leaves */}
      <path d="M53 155 C28 140 28 118 52 132 Z" fill="#6ab483" />
      <path d="M98 145 C124 130 128 106 101 122 Z" fill="#539e6d" />

      {/* Tulip 1 */}
      <g transform="translate(48 78) rotate(-10)">
        <path d="M0 -24 C-14 -16 -14 4 0 16 C14 4 14 -16 0 -24 Z" fill="#e11d74" />
        <path d="M-2 16 C-20 12 -20 -12 -10 -20 C-4 -14 -2 -2 -2 16 Z" fill="#fda4c5" />
        <path d="M2 16 C20 12 20 -12 10 -20 C4 -14 2 -2 2 16 Z" fill="#fda4c5" />
      </g>

      {/* Tulip 2 */}
      <g transform="translate(106 60) rotate(12)">
        <path d="M0 -26 C-15 -18 -15 4 0 18 C15 4 15 -18 0 -26 Z" fill="#be185d" />
        <path d="M-2 18 C-22 14 -22 -14 -10 -22 C-4 -15 -2 -2 -2 18 Z" fill="#fbcfe8" />
        <path d="M2 18 C22 14 22 -14 10 -22 C4 -15 2 -2 2 18 Z" fill="#fbcfe8" />
      </g>

      {/* Blossom 3 */}
      <g transform="translate(126 112)">
        <circle cx="0" cy="-10" r="8" fill="#fda4c5" />
        <circle cx="10" cy="-2" r="8" fill="#fda4c5" />
        <circle cx="6" cy="9" r="8" fill="#fbcfe8" />
        <circle cx="-6" cy="9" r="8" fill="#fbcfe8" />
        <circle cx="-10" cy="-2" r="8" fill="#fda4c5" />
        <circle cx="0" cy="1" r="5.5" fill="#ffd3c2" />
      </g>
    </svg>
  );
}

/**
 * Pink stationery paper love letter with cute character holding a heart on the left
 * and decorative pink flowers on the right.
 */
export function LoveLetter({
  herName,
  myName,
  salutation,
  paragraphs,
  closing,
  signaturePrefix,
}) {
  return (
    <div className="relative w-full max-w-4xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-[150px_1fr_150px] gap-4 items-end">
        {/* Left: Cute Cartoon Character Holding a Heart */}
        <motion.div
          className="hidden lg:flex justify-center pb-4"
          initial={{ x: -24, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <CuteHeartCharacter />
        </motion.div>

        {/* Center: Handwritten-Style Stationery Paper */}
        <motion.article
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65 }}
          className="stationery-paper relative rounded-3xl border-2 border-pink-200/80 shadow-[0_22px_55px_rgba(190,24,93,0.16)] px-6 py-7 sm:px-10 sm:py-10 max-w-2xl mx-auto w-full"
        >
          {/* Wax Heart Seal Top Decoration */}
          <div className="flex justify-center -mt-12 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 shadow-lg flex items-center justify-center text-white text-xl border-4 border-pink-50">
              💌
            </div>
          </div>

          <p className="font-handwriting text-2xl sm:text-3xl text-rose-700 font-bold mb-4">
            {salutation || `My Dearest ${herName},`}
          </p>

          <div className="space-y-4 font-handwriting text-xl sm:text-2xl text-rose-900/90 leading-relaxed">
            {paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>

          <div className="mt-7 pt-4 border-t border-pink-200/70 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <p className="font-cursive text-3xl sm:text-4xl text-rose-600">
              {closing}
            </p>
            <p className="font-handwriting text-xl text-rose-700">
              {signaturePrefix}{" "}
              <span className="font-bold text-rose-600">{myName}</span>
            </p>
          </div>
        </motion.article>

        {/* Right: Decorative Flowers */}
        <motion.div
          className="hidden lg:flex justify-center pb-4"
          initial={{ x: 24, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
        >
          <DecorativeFlowers />
        </motion.div>
      </div>

      {/* Mobile & Tablet Companion Illustrations Row */}
      <div className="flex lg:hidden items-end justify-center gap-6 mt-4">
        <CuteHeartCharacter />
        <DecorativeFlowers />
      </div>
    </div>
  );
}
