import { ArrowLeft, Heart, Music, Pause, Play } from "lucide-react";

/**
 * Compact top navigation bar showing current story progress (1-8),
 * a back button after unlocking, and a floating mini music pill when audio is active.
 */
export function Navigation({
  currentScreen,
  totalScreens = 8,
  canGoBack,
  onBack,
  musicState,
  onToggleMusic,
  onOpenPlaylist,
}) {
  return (
    <header className="sticky top-0 z-30 w-full px-4 pt-3 pb-2 pointer-events-none">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
        {/* Back Button */}
        <div className="w-24 flex justify-start pointer-events-auto">
          {canGoBack && (
            <button
              type="button"
              onClick={onBack}
              aria-label="Go to previous screen"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/80 hover:bg-white backdrop-blur-md text-rose-700 text-xs font-semibold border border-pink-200 shadow-xs transition cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back</span>
            </button>
          )}
        </div>

        {/* Heart Step Progress Dots */}
        <nav
          aria-label="Story progress"
          className="pointer-events-auto flex items-center gap-1.5 bg-white/75 backdrop-blur-md px-3 py-1.5 rounded-full border border-pink-100 shadow-xs"
        >
          {Array.from({ length: totalScreens }, (_, idx) => {
            const step = idx + 1;
            const active = step === currentScreen;
            const completed = step < currentScreen;
            return (
              <span
                key={step}
                aria-current={active ? "step" : undefined}
                title={`Screen ${step} of ${totalScreens}`}
                className="inline-flex items-center justify-center"
              >
                {active ? (
                  <Heart
                    className="w-3.5 h-3.5 text-rose-500 fill-rose-500 transition-transform scale-110"
                    aria-hidden="true"
                  />
                ) : (
                  <span
                    className={`w-2 h-2 rounded-full transition-colors ${
                      completed ? "bg-rose-400" : "bg-pink-200"
                    }`}
                  />
                )}
              </span>
            );
          })}
        </nav>

        {/* Mini Music Pill (visible if a song has started or on screens 5+) */}
        <div className="w-24 flex justify-end pointer-events-auto">
          {musicState?.hasInteracted && currentScreen !== 5 && (
            <div className="inline-flex items-center bg-white/85 backdrop-blur-md rounded-full border border-pink-200 shadow-xs overflow-hidden">
              <button
                type="button"
                onClick={onToggleMusic}
                aria-label={musicState.isPlaying ? "Pause music" : "Play music"}
                className="px-2.5 py-1.5 text-rose-600 hover:bg-pink-50 transition cursor-pointer flex items-center"
              >
                {musicState.isPlaying ? (
                  <Pause className="w-3.5 h-3.5 fill-rose-500" aria-hidden="true" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-rose-500" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={onOpenPlaylist}
                aria-label="Go to playlist"
                className="pr-2.5 py-1.5 text-rose-700 hover:bg-pink-50 transition cursor-pointer flex items-center"
              >
                <Music className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
