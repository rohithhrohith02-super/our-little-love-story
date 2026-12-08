import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AmbientEffects } from "./components/AmbientEffects";
import { Navigation } from "./components/Navigation";
import { loveStoryConfig } from "./config/loveStoryConfig";
import { RomanticSynthPlayer } from "./utils/synthMusic";

import { Welcome } from "./pages/Welcome";
import { Password } from "./pages/Password";
import { Unlock } from "./pages/Unlock";
import { Tulips } from "./pages/Tulips";
import { Playlist } from "./pages/Playlist";
import { Gifts } from "./pages/Gifts";
import { Surprise } from "./pages/Surprise";
import { FinalLetter } from "./pages/FinalLetter";

function parseDurationLabel(label) {
  if (!label || !label.includes(":")) return 48;
  const [m, s] = label.split(":").map(Number);
  return (m || 0) * 60 + (s || 0) || 48;
}

function getInitialScreen() {
  if (typeof window === "undefined") return 1;
  const params = new URLSearchParams(window.location.search);
  const screenParam = params.get("screen");
  if (screenParam === "password" || window.location.hash === "#password") {
    return 2;
  }
  return 1;
}

export default function App() {
  const [screen, setScreen] = useState(getInitialScreen);
  const [unlocked, setUnlocked] = useState(false);

  // Playlist & Audio Engine State (supports both real MP3 URLs/uploads & built-in synth)
  const [tracks, setTracks] = useState(() => loveStoryConfig.screen5.playlist);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteractedMusic, setHasInteractedMusic] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(() =>
    parseDurationLabel(loveStoryConfig.screen5.playlist[0]?.durationLabel)
  );

  const audioRef = useRef(null);
  const synthRef = useRef(null);
  const uploadedUrlsRef = useRef([]);

  const currentTrack = tracks[trackIndex] || tracks[0];
  const isCustomAudio = Boolean(currentTrack?.src);

  // Set document title from centralized config
  useEffect(() => {
    document.title = loveStoryConfig.websiteTitle;
  }, []);

  // Initialize HTML5 <audio> & Web Audio synth engine once
  useEffect(() => {
    const audio = new Audio();
    audio.preload = "metadata";
    audioRef.current = audio;

    const synth = new RomanticSynthPlayer();
    synthRef.current = synth;

    const uploadedUrls = uploadedUrlsRef.current;

    return () => {
      audio.pause();
      audio.src = "";
      synth.destroy();
      uploadedUrls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const switchToTrack = useCallback(
    (nextIndex, trackList = tracks) => {
      const target = trackList[nextIndex];
      setTrackIndex(nextIndex);
      setCurrentTime(0);
      setDuration(parseDurationLabel(target?.durationLabel));
    },
    [tracks]
  );

  const handleNextTrack = useCallback(() => {
    switchToTrack((trackIndex + 1) % tracks.length);
  }, [switchToTrack, trackIndex, tracks.length]);

  const handlePrevTrack = useCallback(() => {
    switchToTrack((trackIndex - 1 + tracks.length) % tracks.length);
  }, [switchToTrack, trackIndex, tracks.length]);

  // Bind audio & synth listeners to current track
  useEffect(() => {
    const audio = audioRef.current;
    const synth = synthRef.current;
    if (!audio || !synth || !currentTrack) return;

    audio.pause();
    synth.pause();

    if (currentTrack.src) {
      audio.src = currentTrack.src;
      audio.currentTime = 0;

      const onMeta = () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          setDuration(audio.duration);
        }
      };
      const onTime = () => setCurrentTime(audio.currentTime);
      const onEnded = () => handleNextTrack();

      audio.addEventListener("loadedmetadata", onMeta);
      audio.addEventListener("timeupdate", onTime);
      audio.addEventListener("ended", onEnded);

      if (isPlaying) {
        audio.play().catch(() => setIsPlaying(false));
      }

      return () => {
        audio.removeEventListener("loadedmetadata", onMeta);
        audio.removeEventListener("timeupdate", onTime);
        audio.removeEventListener("ended", onEnded);
      };
    }

    const targetDur = parseDurationLabel(currentTrack.durationLabel);
    synth.onTimeUpdate = (t, d) => {
      setCurrentTime(t);
      setDuration(d);
    };
    synth.onEnded = () => handleNextTrack();
    synth.setTrack(currentTrack.melodyId, targetDur);

    if (isPlaying) {
      synth.play();
    }
    // Intentionally re-run only when trackIndex or tracks list changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackIndex, tracks]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    const synth = synthRef.current;
    if (!audio || !synth) return;

    setHasInteractedMusic(true);

    if (isPlaying) {
      if (isCustomAudio) {
        audio.pause();
      } else {
        synth.pause();
      }
      setIsPlaying(false);
    } else if (isCustomAudio) {
      audio.play().then(
        () => setIsPlaying(true),
        () => setIsPlaying(false)
      );
    } else {
      synth.play();
      setIsPlaying(true);
    }
  }, [isCustomAudio, isPlaying]);

  const handleSelectTrack = useCallback(
    (idx) => {
      setHasInteractedMusic(true);
      switchToTrack(idx);
      setIsPlaying(true);
    },
    [switchToTrack]
  );

  const handleSeek = useCallback(
    (seconds) => {
      setCurrentTime(seconds);
      if (isCustomAudio && audioRef.current) {
        audioRef.current.currentTime = seconds;
      } else if (synthRef.current) {
        synthRef.current.seek(seconds);
      }
    },
    [isCustomAudio]
  );

  const handleUploadFile = useCallback(
    (file) => {
      const objectUrl = URL.createObjectURL(file);
      uploadedUrlsRef.current.push(objectUrl);

      const cleanTitle = file.name.replace(/\.[^/.]+$/, "");
      const newTrack = {
        id: `uploaded-${Date.now()}`,
        title: cleanTitle || "Our Special Song",
        artist: "Uploaded Audio",
        durationLabel: "Custom",
        coverSrc: null,
        src: objectUrl,
        note: "Added just for us 💕",
      };

      const updated = [...tracks, newTrack];
      setTracks(updated);
      switchToTrack(updated.length - 1, updated);
      setHasInteractedMusic(true);
      setIsPlaying(true);
    },
    [switchToTrack, tracks]
  );

  // Screen navigation helpers
  const goToScreen = useCallback((nextScreen) => {
    setScreen(nextScreen);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleBack = useCallback(() => {
    if (screen <= 1) return;
    // Do not jump backwards into Password screen once unlocked unless going to Welcome
    if (screen === 3 && unlocked) {
      goToScreen(1);
      return;
    }
    goToScreen(screen - 1);
  }, [goToScreen, screen, unlocked]);

  const handleRestart = useCallback(() => {
    setUnlocked(false);
    if (window.location.search.includes("screen=password")) {
      window.history.replaceState({}, "", window.location.pathname);
    }
    goToScreen(1);
  }, [goToScreen]);

  const ambientVariant =
    screen === 4 ? "petals" : screen === 5 ? "notes" : "hearts";

  return (
    <div className="min-h-[100dvh] bg-romantic-gradient flex flex-col relative overflow-x-clip pb-[max(1.5rem,env(safe-area-inset-bottom,0px))]">
      <AmbientEffects variant={ambientVariant} />

      <Navigation
        currentScreen={screen}
        totalScreens={8}
        canGoBack={screen > 1}
        onBack={handleBack}
        musicState={{ isPlaying, hasInteracted: hasInteractedMusic }}
        onToggleMusic={togglePlay}
        onOpenPlaylist={() => goToScreen(5)}
      />

      <main className="flex-1 flex items-center justify-center w-full py-2 sm:py-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.38, ease: "easeOut" }}
            className="w-full"
          >
            {screen === 1 && <Welcome onNext={() => goToScreen(2)} />}

            {screen === 2 && (
              <Password
                onUnlock={() => {
                  setUnlocked(true);
                  goToScreen(3);
                }}
              />
            )}

            {screen === 3 && <Unlock onNext={() => goToScreen(4)} />}

            {screen === 4 && <Tulips onNext={() => goToScreen(5)} />}

            {screen === 5 && (
              <Playlist
                tracks={tracks}
                currentIndex={trackIndex}
                isPlaying={isPlaying}
                currentTime={currentTime}
                duration={duration}
                onTogglePlay={togglePlay}
                onPrev={handlePrevTrack}
                onNextTrack={handleNextTrack}
                onSelectTrack={handleSelectTrack}
                onSeek={handleSeek}
                onUploadFile={handleUploadFile}
                onNext={() => goToScreen(6)}
              />
            )}

            {screen === 6 && <Gifts onNext={() => goToScreen(7)} />}

            {screen === 7 && <Surprise onNext={() => goToScreen(8)} />}

            {screen === 8 && <FinalLetter onRestart={handleRestart} />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
