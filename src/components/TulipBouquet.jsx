import { motion, useReducedMotion } from "framer-motion";

function Tulip({ x, y, scale = 1, rotate = 0, petalLight = "#fda4c5", petalDark = "#e11d74" }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* Stem */}
      <path
        d="M0 15 Q -4 68 2 128"
        stroke="#4d9a6a"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      {/* Leaf */}
      <path
        d="M-1 85 C-26 68 -28 40 -4 52 C-1 63 -1 75 -1 85 Z"
        fill="#6ab483"
      />
      <path
        d="M1 95 C26 78 28 50 4 62 C1 72 1 85 1 95 Z"
        fill="#539e6d"
      />
      {/* Center back petal */}
      <path
        d="M0 -34 C-14 -24 -16 -2 0 18 C16 -2 14 -24 0 -34 Z"
        fill={petalDark}
      />
      {/* Left front petal */}
      <path
        d="M-2 18 C-25 14 -28 -14 -14 -28 C-6 -20 -2 -6 -2 18 Z"
        fill={petalLight}
      />
      {/* Right front petal */}
      <path
        d="M2 18 C25 14 28 -14 14 -28 C6 -20 2 -6 2 18 Z"
        fill={petalLight}
      />
      {/* Soft highlight */}
      <path
        d="M-10 -16 C-12 -5 -10 4 -4 11"
        stroke="#fff5f8"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.65"
      />
    </g>
  );
}

/**
 * Hand-crafted SVG bouquet of pink tulips wrapped in pastel stationery paper
 * with a satin rose ribbon bow and gently drifting petals.
 */
export function TulipBouquet({ onBloomTap }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={onBloomTap}
      aria-label="Tap the pink tulip bouquet for a petal shower"
      className="relative mx-auto block w-64 sm:w-76 bg-transparent border-0 p-0 cursor-pointer focus:outline-none"
      whileTap={{ scale: 0.97 }}
    >
      <div
        className="absolute inset-6 rounded-full bg-rose-300/30 blur-3xl -z-10"
        aria-hidden="true"
      />

      <motion.svg
        viewBox="0 0 320 340"
        className="w-full h-auto drop-shadow-[0_18px_36px_rgba(190,24,93,0.18)]"
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { y: [0, -9, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Back Tulip Row */}
        <Tulip x={105} y={96} scale={0.88} rotate={-16} petalLight="#fbcfe8" petalDark="#ec4899" />
        <Tulip x={160} y={76} scale={0.96} rotate={0} petalLight="#fda4c5" petalDark="#e11d74" />
        <Tulip x={215} y={96} scale={0.88} rotate={16} petalLight="#fbcfe8" petalDark="#ec4899" />

        {/* Front Tulip Row */}
        <Tulip x={84} y={132} scale={0.85} rotate={-24} petalLight="#ffd6e6" petalDark="#f43f75" />
        <Tulip x={132} y={122} scale={0.92} rotate={-8} petalLight="#fda4c5" petalDark="#be185d" />
        <Tulip x={188} y={122} scale={0.92} rotate={8} petalLight="#fda4c5" petalDark="#be185d" />
        <Tulip x={236} y={132} scale={0.85} rotate={24} petalLight="#ffd6e6" petalDark="#f43f75" />

        {/* Bouquet Wrapping Paper */}
        <path
          d="M72 178 L248 178 L186 306 C174 322 146 322 134 306 Z"
          fill="#fff0f5"
          stroke="#fda4c5"
          strokeWidth="3"
        />
        <path
          d="M95 178 L160 315 L225 178"
          fill="#ffe4ee"
          opacity="0.7"
        />
        {/* Paper Fold Flaps */}
        <path
          d="M72 178 C105 196 135 196 160 184 C185 196 215 196 248 178 L226 162 C200 176 182 174 160 165 C138 174 120 176 94 162 Z"
          fill="#ffffff"
          stroke="#fbcfe8"
          strokeWidth="2.5"
        />

        {/* Satin Ribbon & Bow */}
        <rect x="128" y="232" width="64" height="14" rx="7" fill="#f43f75" />
        <path
          d="M156 238 C134 218 112 232 125 246 C133 254 148 245 156 238 Z"
          fill="#e11d74"
        />
        <path
          d="M164 238 C186 218 208 232 195 246 C187 254 172 245 164 238 Z"
          fill="#e11d74"
        />
        {/* Ribbon Tails */}
        <path d="M152 244 L138 282 L150 276 L158 245 Z" fill="#f43f75" />
        <path d="M168 244 L182 282 L170 276 L162 245 Z" fill="#f43f75" />
        <circle cx="160" cy="239" r="8" fill="#be185d" />
        <circle cx="160" cy="239" r="3" fill="#ffe4ee" />
      </motion.svg>
    </motion.button>
  );
}
