import { useCallback, useEffect, useState } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { Delete, Heart, Sparkles } from "lucide-react";

const KEYPAD_KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

export function SecretCode({ expectedCode, errorMessage, onSuccess }) {
  const [digits, setDigits] = useState("");
  const [error, setError] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const shakeControls = useAnimationControls();

  const triggerError = useCallback(() => {
    setError(errorMessage);
    setDigits("");
    shakeControls.start({
      x: [0, -10, 10, -8, 8, -4, 4, 0],
      transition: { duration: 0.42 },
    });
  }, [errorMessage, shakeControls]);

  const handleDigit = useCallback(
    (digit) => {
      if (unlocked) return;
      setError("");
      setDigits((prev) => (prev.length < 4 ? prev + digit : prev));
    },
    [unlocked]
  );

  const handleDelete = useCallback(() => {
    if (unlocked) return;
    setError("");
    setDigits((prev) => prev.slice(0, -1));
  }, [unlocked]);

  const handleSubmit = useCallback(() => {
    if (unlocked) return;
    if (digits.length < 4) {
      setError("Please enter all 4 digits, sweetheart 💕");
      shakeControls.start({
        x: [0, -6, 6, -4, 4, 0],
        transition: { duration: 0.3 },
      });
      return;
    }

    if (digits === String(expectedCode)) {
      setError("");
      setUnlocked(true);
      onSuccess();
    } else {
      triggerError();
    }
  }, [digits, expectedCode, onSuccess, shakeControls, triggerError, unlocked]);

  // Support desktop keyboard input as well as touch keypad
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key >= "0" && e.key <= "9") {
        handleDigit(e.key);
      } else if (e.key === "Backspace") {
        handleDelete();
      } else if (e.key === "Enter") {
        handleSubmit();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleDelete, handleDigit, handleSubmit]);

  return (
    <div className="w-full max-w-xs mx-auto flex flex-col items-center">
      {/* 4 Secret Code Display Boxes */}
      <motion.div
        animate={shakeControls}
        className="flex items-center justify-center gap-3 mb-3"
        aria-label="4-digit secret code entry"
      >
        {[0, 1, 2, 3].map((idx) => {
          const filled = idx < digits.length;
          return (
            <motion.div
              key={idx}
              animate={filled ? { scale: [1, 1.12, 1] } : { scale: 1 }}
              transition={{ duration: 0.2 }}
              className={`w-13 h-14 sm:w-14 sm:h-16 rounded-2xl flex items-center justify-center border-2 transition-colors shadow-sm ${
                error
                  ? "border-rose-500 bg-rose-50"
                  : filled
                    ? "border-rose-500 bg-white shadow-[0_6px_16px_rgba(244,63,117,0.18)]"
                    : "border-pink-200 bg-white/80"
              }`}
            >
              {filled ? (
                <Heart
                  className="w-6 h-6 text-rose-500 fill-rose-500"
                  aria-hidden="true"
                />
              ) : (
                <span className="w-2.5 h-2.5 rounded-full bg-pink-200" />
              )}
            </motion.div>
          );
        })}
      </motion.div>

      {/* Live Error Feedback */}
      <div className="min-h-[2.25rem] flex items-center justify-center text-center mb-2 px-2">
        {error ? (
          <p
            role="alert"
            className="text-sm font-semibold text-rose-600 bg-white/85 px-3.5 py-1 rounded-full border border-rose-200 shadow-xs"
          >
            {error}
          </p>
        ) : (
          <p className="text-xs font-medium text-rose-700/75 flex items-center gap-1">
            <Heart className="w-3 h-3 fill-rose-400 text-rose-400" aria-hidden="true" />
            Tap the numbers to unlock
            <Heart className="w-3 h-3 fill-rose-400 text-rose-400" aria-hidden="true" />
          </p>
        )}
      </div>

      {/* Cute Numeric Keypad 0-9 + Delete + Submit */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3 w-full bg-white/70 backdrop-blur-md p-4 rounded-3xl border border-pink-100 shadow-[0_14px_34px_rgba(190,24,93,0.1)]">
        {KEYPAD_KEYS.map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => handleDigit(num)}
            className="h-13 sm:h-14 rounded-2xl bg-white hover:bg-pink-50 active:scale-95 text-rose-700 font-bold text-xl border border-pink-100 shadow-xs transition flex items-center justify-center cursor-pointer"
          >
            {num}
          </button>
        ))}

        {/* Delete Button */}
        <button
          type="button"
          onClick={handleDelete}
          aria-label="Delete last digit"
          className="h-13 sm:h-14 rounded-2xl bg-pink-50/90 hover:bg-pink-100 active:scale-95 text-rose-700 font-semibold border border-pink-200/70 transition flex items-center justify-center cursor-pointer"
        >
          <Delete className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Zero */}
        <button
          type="button"
          onClick={() => handleDigit("0")}
          className="h-13 sm:h-14 rounded-2xl bg-white hover:bg-pink-50 active:scale-95 text-rose-700 font-bold text-xl border border-pink-100 shadow-xs transition flex items-center justify-center cursor-pointer"
        >
          0
        </button>

        {/* Submit Button */}
        <button
          type="button"
          onClick={handleSubmit}
          aria-label="Submit secret code"
          className="h-13 sm:h-14 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 active:scale-95 text-white font-semibold text-sm shadow-md shadow-rose-300/60 transition flex items-center justify-center gap-1 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          <span>Unlock</span>
        </button>
      </div>
    </div>
  );
}
