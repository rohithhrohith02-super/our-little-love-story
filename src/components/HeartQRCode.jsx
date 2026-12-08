import { useEffect, useMemo, useRef, useState } from "react";
import QRCode from "qrcode";
import { motion } from "framer-motion";
import { Download, Check, Copy } from "lucide-react";

/**
 * Generates a REAL, scannable rose-pink QR code with Error Correction Level 'H',
 * generous pure-white 4-module quiet zone, crisp finder patterns, and a heart-shaped
 * romantic outer frame. Scanning the QR opens the website directly at `?screen=password`.
 */
export function HeartQRCode({ url }) {
  const [copied, setCopied] = useState(false);
  const svgRef = useRef(null);

  const matrix = useMemo(() => {
    try {
      const qr = QRCode.create(url, { errorCorrectionLevel: "H" });
      return {
        size: qr.modules.size,
        data: qr.modules.data,
      };
    } catch {
      return null;
    }
  }, [url]);

  const [copyTimeoutId, setCopyTimeoutId] = useState(null);
  useEffect(() => {
    return () => {
      if (copyTimeoutId) window.clearTimeout(copyTimeoutId);
    };
  }, [copyTimeoutId]);

  if (!matrix) return null;

  const { size, data } = matrix;
  const quietZone = 4; // Required 4-module white border for reliable phone scanning
  const totalModules = size + quietZone * 2;
  const cell = 10;
  const qrBoxSize = totalModules * cell;

  // Compact center heart cutout (< 6% of modules; EC Level H recovers up to 30%)
  const center = (size - 1) / 2;
  const cutoutRadius = size * 0.095;

  const isFinderArea = (r, c) => {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= size - 7;
    const inBottomLeft = r >= size - 7 && c < 7;
    return inTopLeft || inTopRight || inBottomLeft;
  };

  const isInsideCenterHeart = (r, c) => {
    const dx = Math.abs(c - center);
    const dy = Math.abs(r - center);
    return dx < cutoutRadius && dy < cutoutRadius;
  };

  // Build SVG module elements in high-contrast deep rose-pink on pure white
  const modules = [];
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      const isDark = Boolean(data[r * size + c]);
      if (!isDark) continue;
      if (isInsideCenterHeart(r, c)) continue;

      const x = (c + quietZone) * cell;
      const y = (r + quietZone) * cell;

      if (isFinderArea(r, c)) {
        modules.push(
          <rect
            key={`${r}-${c}`}
            x={x}
            y={y}
            width={cell + 0.25}
            height={cell + 0.25}
            fill="#881337"
          />
        );
      } else {
        modules.push(
          <rect
            key={`${r}-${c}`}
            x={x + 0.2}
            y={y + 0.2}
            width={cell - 0.4}
            height={cell - 0.4}
            rx={2.2}
            fill="#9d174d"
          />
        );
      }
    }
  }

  // Position the square QR comfortably inside the wide upper/middle white heart interior
  // so no corner ever touches the pink heart border
  const qrRenderSize = 216;
  const qrOffsetX = (560 - qrRenderSize) / 2; // 172..388
  const qrOffsetY = 112; // 112..328
  const qrScale = qrRenderSize / qrBoxSize;

  const handleDownloadPng = () => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(svgEl);
    const svgBlob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
    const blobUrl = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 1120;
      canvas.height = 1040;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff5f8";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(blobUrl);

      const pngUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = "our-love-story-heart-qr.png";
      link.href = pngUrl;
      link.click();
    };
    img.src = blobUrl;
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      const id = window.setTimeout(() => setCopied(false), 2000);
      setCopyTimeoutId(id);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="flex flex-col items-center">
      <motion.div
        className="relative w-full max-w-[330px] sm:max-w-[360px]"
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        {/* Ambient pink glow behind the heart */}
        <div
          className="absolute inset-6 rounded-full bg-rose-400/25 blur-3xl -z-10"
          aria-hidden="true"
        />

        <svg
          ref={svgRef}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 560 520"
          className="w-full h-auto drop-shadow-[0_20px_40px_rgba(190,24,93,0.2)]"
          role="img"
          aria-label={`Scannable heart-shaped QR code linking to ${url}`}
        >
          <defs>
            <linearGradient id="outerHeartBorder" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fda4c5" />
              <stop offset="50%" stopColor="#f43f75" />
              <stop offset="100%" stopColor="#be185d" />
            </linearGradient>
          </defs>

          {/* Decorative outer floating mini-hearts */}
          <path
            d="M66 112 C66 112 48 99 48 86 C48 78 54 73 60 73 C63.5 73 65.2 75.2 66 77 C66.8 75.2 68.5 73 72 73 C78 73 84 78 84 86 C84 99 66 112 66 112 Z"
            fill="#fda4c5"
            opacity="0.85"
          />
          <path
            d="M494 122 C494 122 476 109 476 96 C476 88 482 83 488 83 C491.5 83 493.2 85.2 494 87 C494.8 85.2 496.5 83 500 83 C506 83 512 88 512 96 C512 109 494 122 494 122 Z"
            fill="#f43f75"
            opacity="0.7"
          />
          <circle cx="88" cy="404" r="6" fill="#fda4c5" opacity="0.8" />
          <circle cx="472" cy="396" r="8" fill="#ffd3c2" opacity="0.9" />

          {/* Main giant heart silhouette with generous pure-white interior */}
          <path
            d="M280 500 C280 500 22 360 22 174 C22 76 100 20 182 20 C230 20 264 46 280 78 C296 46 330 20 378 20 C460 20 538 76 538 174 C538 360 280 500 280 500 Z"
            fill="#ffffff"
            stroke="url(#outerHeartBorder)"
            strokeWidth="10"
          />

          {/* Subtle dashed inner heart lace trim well outside the QR quiet zone */}
          <path
            d="M280 480 C280 480 40 346 40 176 C40 90 108 38 184 38 C228 38 262 62 280 92 C298 62 332 38 376 38 C452 38 520 90 520 176 C520 346 280 480 280 480 Z"
            fill="none"
            stroke="#fbcfe8"
            strokeWidth="2.5"
            strokeDasharray="6 6"
          />

          {/* Real scannable QR matrix scaled cleanly inside the white heart */}
          <g transform={`translate(${qrOffsetX}, ${qrOffsetY}) scale(${qrScale})`}>
            <rect
              x="0"
              y="0"
              width={qrBoxSize}
              height={qrBoxSize}
              rx={16 / qrScale}
              fill="#ffffff"
            />
            {modules}

            {/* Tiny rose-pink heart emblem safely inside EC Level H center */}
            <g transform={`translate(${qrBoxSize / 2}, ${qrBoxSize / 2})`}>
              <circle r={qrBoxSize * 0.068} fill="#ffffff" />
              <path
                d="M0 15 C0 15 -18 2 -18 -9 C-18 -15.5 -12.5 -20 -6.5 -20 C-2.8 -20 -0.8 -17.8 0 -15.5 C0.8 -17.8 2.8 -20 6.5 -20 C12.5 -20 18 -15.5 18 -9 C18 2 0 15 0 15 Z"
                fill="#e11d74"
                transform={`scale(${(qrBoxSize * 0.0017).toFixed(4)})`}
              />
            </g>
          </g>

          {/* Cute tiny caption inside bottom tip of the heart */}
          <text
            x="280"
            y="386"
            textAnchor="middle"
            fill="#be185d"
            fontSize="16"
            fontWeight="700"
            fontFamily="Quicksand, sans-serif"
            opacity="0.85"
          >
            SCAN WITH LOVE ♥
          </text>
        </svg>
      </motion.div>

      {/* Utility actions to save/copy the scannable QR */}
      <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={handleDownloadPng}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-white/85 hover:bg-white text-rose-700 border border-pink-200 shadow-sm transition active:scale-95 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          Save Heart QR
        </button>

        <button
          type="button"
          onClick={handleCopyUrl}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-white/85 hover:bg-white text-rose-700 border border-pink-200 shadow-sm transition active:scale-95 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              Link Copied!
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              Copy QR Link
            </>
          )}
        </button>
      </div>
    </div>
  );
}
