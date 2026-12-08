import { motion, useReducedMotion } from "framer-motion";

const FLOATING_ITEMS = [
  { id: 1, left: "8%", delay: 0, duration: 9, size: 16, symbol: "💗" },
  { id: 2, left: "18%", delay: 2.1, duration: 11, size: 14, symbol: "✨" },
  { id: 3, left: "32%", delay: 1.2, duration: 10, size: 18, symbol: "🌸" },
  { id: 4, left: "54%", delay: 3.4, duration: 12, size: 15, symbol: "💕" },
  { id: 5, left: "72%", delay: 0.7, duration: 9.5, size: 17, symbol: "🌷" },
  { id: 6, left: "86%", delay: 2.8, duration: 11.5, size: 15, symbol: "✨" },
  { id: 7, left: "93%", delay: 1.6, duration: 10.5, size: 16, symbol: "💖" },
];

export function AmbientEffects({ variant = "hearts" }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {FLOATING_ITEMS.map((item) => {
        const icon =
          variant === "petals"
            ? item.id % 2 === 0
              ? "🌸"
              : "🌷"
            : variant === "notes"
              ? item.id % 2 === 0
                ? "♪"
                : "♫"
              : item.symbol;

        return (
          <motion.span
            key={item.id}
            className="absolute -bottom-8 select-none opacity-45 text-rose-500"
            style={{ left: item.left, fontSize: `${item.size}px` }}
            initial={{ y: 0, opacity: 0, rotate: -10 }}
            animate={{
              y: "-108dvh",
              opacity: [0, 0.55, 0.55, 0],
              x: [0, 14, -12, 6],
              rotate: [-10, 12, -8, 10],
            }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {icon}
          </motion.span>
        );
      })}
    </div>
  );
}
