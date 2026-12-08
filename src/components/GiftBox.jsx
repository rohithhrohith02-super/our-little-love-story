import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

/**
 * Reusable interactive gift box illustration with animated lid, pink bow,
 * and distinct ribbon styles ("satin", "pearl", "sparkle").
 */
export function GiftBox({
  isOpen = false,
  onClick,
  label,
  tag,
  boxColor = "#ffd6e6",
  ribbonColor = "#f43f75",
  ribbonStyle = "satin",
  size = "md",
  glow = false,
}) {
  const sizeClass =
    size === "lg"
      ? "w-48 h-48 sm:w-56 sm:h-56"
      : size === "sm"
        ? "w-28 h-28 sm:w-32 sm:h-32"
        : "w-36 h-36 sm:w-40 sm:h-40";

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-expanded={isOpen}
      aria-label={label ? `${isOpen ? "Opened" : "Open"} ${label}` : "Open gift box"}
      whileHover={{ y: -4, scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      className="group relative flex flex-col items-center focus:outline-none cursor-pointer bg-transparent border-0 p-2"
    >
      {glow && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-2 rounded-full bg-rose-400/30 blur-2xl -z-10"
          animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.55, 0.9, 0.55] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      <div className={`relative ${sizeClass} flex items-center justify-center`}>
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full overflow-visible drop-shadow-[0_14px_24px_rgba(190,24,93,0.18)]"
          aria-hidden="true"
        >
          {/* Soft floor shadow */}
          <ellipse cx="100" cy="182" rx="62" ry="10" fill="rgba(190,24,93,0.12)" />

          {/* Bursting hearts when open */}
          {isOpen && (
            <motion.g
              initial={{ opacity: 0, y: 12, scale: 0.5 }}
              animate={{ opacity: 1, y: -18, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <path
                d="M100 58 C100 58 84 46 84 34 C84 27 89.5 22 95 22 C98 22 99.4 24 100 25.5 C100.6 24 102 22 105 22 C110.5 22 116 27 116 34 C116 46 100 58 100 58 Z"
                fill="#f43f75"
              />
              <circle cx="65" cy="40" r="4" fill="#fb7185" />
              <circle cx="136" cy="36" r="4.5" fill="#fda4c5" />
            </motion.g>
          )}

          {/* Gift Box Base */}
          <rect
            x="38"
            y="88"
            width="124"
            height="88"
            rx="14"
            fill={boxColor}
            stroke="#f9a8d4"
            strokeWidth="2.5"
          />
          {/* Subtle base shading */}
          <rect
            x="38"
            y="88"
            width="124"
            height="16"
            fill="rgba(157,23,77,0.08)"
          />

          {/* Vertical Ribbon on Base */}
          <rect x="88" y="88" width="24" height="88" fill={ribbonColor} rx="2" />

          {/* Distinct Ribbon Pattern Details */}
          {ribbonStyle === "pearl" && (
            <g fill="#fff5f8">
              <circle cx="100" cy="105" r="3.5" />
              <circle cx="100" cy="125" r="3.5" />
              <circle cx="100" cy="145" r="3.5" />
              <circle cx="100" cy="165" r="3.5" />
            </g>
          )}
          {ribbonStyle === "sparkle" && (
            <g fill="#fff7ed">
              <path d="M100 102 L103 110 L111 113 L103 116 L100 124 L97 116 L89 113 L97 110 Z" />
              <path d="M100 138 L102 144 L108 146 L102 148 L100 154 L98 148 L92 146 L98 144 Z" />
            </g>
          )}

          {/* Animated Lid + Bow */}
          <motion.g
            animate={
              isOpen
                ? { y: -30, rotate: -14, x: -10 }
                : { y: 0, rotate: 0, x: 0 }
            }
            transition={{ type: "spring", stiffness: 220, damping: 16 }}
            style={{ originX: "40px", originY: "80px" }}
          >
            {/* Lid */}
            <rect
              x="30"
              y="66"
              width="140"
              height="28"
              rx="10"
              fill={boxColor}
              stroke="#f9a8d4"
              strokeWidth="2.5"
            />
            {/* Horizontal lid ribbon */}
            <rect x="88" y="66" width="24" height="28" fill={ribbonColor} />

            {/* Cute Bow Loops */}
            <path
              d="M96 66 C74 36 44 46 54 64 C60 73 84 69 96 66 Z"
              fill={ribbonColor}
              stroke="#be185d"
              strokeWidth="1.5"
            />
            <path
              d="M104 66 C126 36 156 46 146 64 C140 73 116 69 104 66 Z"
              fill={ribbonColor}
              stroke="#be185d"
              strokeWidth="1.5"
            />
            {/* Bow Center Knot */}
            <circle
              cx="100"
              cy="64"
              r="11"
              fill={ribbonColor}
              stroke="#be185d"
              strokeWidth="1.5"
            />
            <circle cx="100" cy="64" r="4" fill="#ffe4ee" />
          </motion.g>
        </svg>
      </div>

      {(label || tag) && (
        <div className="mt-1.5 text-center">
          {label && (
            <p className="font-semibold text-rose-800 text-sm sm:text-base flex items-center justify-center gap-1">
              <span>{label}</span>
              {!isOpen && (
                <Sparkles className="w-3.5 h-3.5 text-rose-500" aria-hidden="true" />
              )}
            </p>
          )}
          {tag && (
            <span className="inline-block mt-0.5 text-xs font-medium px-2.5 py-0.5 rounded-full bg-white/85 text-rose-600 border border-pink-200 shadow-2xs">
              {isOpen ? "Opened ✨" : tag}
            </span>
          )}
        </div>
      )}
    </motion.button>
  );
}
