import { useId, useState } from "react";
import { Heart, Camera } from "lucide-react";

const FOCAL_PRESERVE = {
  left: "xMinYMid slice",
  center: "xMidYMid slice",
  right: "xMaxYMid slice",
};

/**
 * Displays either a real couple photograph (from config) or a sweet,
 * non-broken illustrated romantic placeholder inside a heart or polaroid frame.
 */
export function PhotoFrame({
  src,
  alt = "Our sweet memory",
  caption,
  shape = "heart",
  focalPoint = "center",
  className = "",
}) {
  const [imgError, setImgError] = useState(false);
  const clipId = useId();
  const showImage = Boolean(src) && !imgError;

  if (shape === "heart") {
    return (
      <figure className={`flex flex-col items-center gap-1.5 ${className}`}>
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_10px_20px_rgba(225,29,116,0.18)]">
          <svg
            viewBox="0 0 120 112"
            className="w-full h-full overflow-visible"
            role="img"
            aria-label={alt}
          >
            <defs>
              <clipPath id={clipId}>
                <path d="M60 102 C60 102 10 72 10 38 C10 19 25 8 41 8 C51 8 57 14 60 20 C63 14 69 8 79 8 C95 8 110 19 110 38 C110 72 60 102 60 102 Z" />
              </clipPath>
              <linearGradient id={`${clipId}-grad`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fff0f6" />
                <stop offset="100%" stopColor="#ffd6e6" />
              </linearGradient>
            </defs>

            {/* Outer soft white & rose border */}
            <path
              d="M60 105 C60 105 7 73 7 38 C7 17 24 5 41 5 C51 5 57 10 60 16 C63 10 69 5 79 5 C96 5 113 17 113 38 C113 73 60 105 60 105 Z"
              fill="#ffffff"
              stroke="#fda4c5"
              strokeWidth="3"
            />

            <g clipPath={`url(#${clipId})`}>
              <rect width="120" height="112" fill={`url(#${clipId}-grad)`} />
              {showImage ? (
                <image
                  href={src}
                  width="120"
                  height="112"
                  preserveAspectRatio={FOCAL_PRESERVE[focalPoint] || "xMidYMid slice"}
                  onError={() => setImgError(true)}
                />
              ) : (
                <g transform="translate(0, 4)">
                  {/* Romantic minimalist placeholder silhouettes */}
                  <circle cx="46" cy="44" r="11" fill="#f9a8d4" />
                  <path
                    d="M28 84 C28 66 36 58 46 58 C56 58 63 66 63 84 Z"
                    fill="#f472b6"
                  />
                  <circle cx="74" cy="46" r="10.5" fill="#fbcfe8" />
                  <path
                    d="M57 84 C57 67 65 59 74 59 C83 59 91 67 91 84 Z"
                    fill="#fb7185"
                  />
                  <path
                    d="M60 32 C60 32 54 27 54 23 C54 20.5 56.5 19 58.5 20.5 C59.3 21.1 59.8 22 60 22.8 C60.2 22 60.7 21.1 61.5 20.5 C63.5 19 66 20.5 66 23 C66 27 60 32 60 32 Z"
                    fill="#e11d74"
                  />
                </g>
              )}
            </g>
          </svg>
        </div>
        {caption && (
          <figcaption className="font-handwriting text-base text-rose-700/90 leading-tight">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  // Polaroid or rounded portrait frame for Screens 5, 6, 7
  return (
    <figure
      className={`bg-white p-3 pb-4 rounded-2xl shadow-[0_14px_34px_rgba(190,24,93,0.14)] border border-pink-100 ${className}`}
    >
      <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-gradient-to-br from-pink-50 via-rose-50 to-orange-50 flex items-center justify-center">
        {showImage ? (
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center px-4 py-6">
            <div className="w-14 h-14 rounded-full bg-pink-100/90 flex items-center justify-center mb-2 text-rose-500 shadow-inner">
              <Camera className="w-6 h-6" aria-hidden="true" />
            </div>
            <p className="font-handwriting text-xl text-rose-700 leading-snug">
              Your Favorite Photo Goes Here
            </p>
            <p className="text-xs text-rose-500/80 mt-1">
              Add your image in <code className="bg-pink-100 px-1.5 py-0.5 rounded">loveStoryConfig.js</code>
            </p>
          </div>
        )}
        <Heart
          className="w-5 h-5 text-rose-500 fill-rose-400/80 absolute top-2.5 right-2.5 drop-shadow-sm"
          aria-hidden="true"
        />
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-center font-handwriting text-xl text-rose-700 leading-snug">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
