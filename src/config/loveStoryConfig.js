/**
 * ============================================================================
 * OUR LITTLE LOVE STORY ❤️ — CENTRAL PERSONALIZATION SETTINGS
 * ============================================================================
 * Edit ONLY this file to customize names, the 4-digit secret code, photos,
 * romantic messages, favorite flowers, playlist songs, and the final letter!
 *
 * Tips for replacing photos & music:
 * 1. Put your photos inside `public/images/` (e.g., `public/images/us-1.jpg`)
 *    and set the path below to `"/images/us-1.jpg"`.
 * 2. Put your MP3 files inside `public/music/` (e.g., `public/music/our-song.mp3`)
 *    and set `src: "/music/our-song.mp3"` on any playlist track.
 *    (While `src` is null/empty, the built-in romantic music-box synthesizer
 *    plays an original melody automatically so the player works right away!)
 * ============================================================================
 */

export const loveStoryConfig = {
  // Website & Couple Info
  websiteTitle: "Our Little Love Story ❤️",
  myName: "Your Love",
  herName: "Sweetheart",

  // 4-Digit Secret Code (Screen 2) — Never shown anywhere on screen!
  secretCode: "1402",

  // Deployed Website URL for the Heart QR Code (Screen 1)
  // Leave empty ("") to automatically use the current website URL (recommended
  // so it works seamlessly on localhost, LAN mobile testing, Vercel, or Netlify).
  // Or set your exact production URL, e.g. "https://our-little-love-story.vercel.app"
  deployedUrl: "",

  // Screen 1: Heart-Shaped QR Code
  screen1: {
    heading: "A Little Surprise For You ❤️",
    subtitle: "Some surprises are meant to be discovered.",
    instruction: "Scan this heart to unlock something special.",
    buttonText: "Open Secret Code",
  },

  // Screen 2: Secret Password Entry
  screen2: {
    heading: "Enter Our Secret Code 💗",
    hintLabel: "Enter our 4-digit special code",
    errorMessage: "Oops! That's not our secret. Try again, sweetheart! 💕",
    // Replace `null` with your couple photo paths, e.g. "/images/couple-1.jpg"
    leftPhoto: {
      src: "/images/couple-photo.jpg",
      alt: "Our sweet memory together",
      caption: "Us ♡",
      focalPoint: "left",
    },
    rightPhoto: {
      src: "/images/couple-photo.jpg",
      alt: "Another favorite moment of us",
      caption: "Forever",
      focalPoint: "right",
    },
  },

  // Screen 3: You Unlocked It!
  screen3: {
    heading: "You Unlocked It! 💖",
    subtitle: "Your surprises are waiting for you.",
    nextButtonText: "Next Surprise",
    gifts: [
      {
        id: "unlock-1",
        label: "Sweet Note",
        ribbonColor: "#f43f75",
        boxColor: "#ffd6e6",
        title: "First Little Note 💌",
        message:
          "Every single day with you feels like my favorite chapter. Thank you for filling my world with warmth and laughter.",
      },
      {
        id: "unlock-2",
        label: "Warm Hug",
        ribbonColor: "#e11d74",
        boxColor: "#ffe4ee",
        title: "One Endless Hug 🤗",
        message:
          "Redeemable anytime, anywhere — especially on days when you just need to feel safe in my arms.",
      },
      {
        id: "unlock-3",
        label: "Little Promise",
        ribbonColor: "#fb7185",
        boxColor: "#ffe9df",
        title: "A Promise From Me 🌷",
        message:
          "No matter how busy life gets, I will always make time to celebrate you and remind you how deeply you are loved.",
      },
    ],
  },

  // Screen 4: Your Favorite Tulips
  screen4: {
    heading: "Your Favorite Tulips 🌷",
    favoriteFlowerName: "Pink Tulips",
    subtitle: "Handpicked just for you, because you deserve flowers every day.",
    nextButtonText: "Listen To Our Playlist",
    messages: [
      "You make my heart bloom.",
      "I choose you every day.",
      "Life feels sweeter with you.",
      "My love for you keeps growing.",
      "You make every moment sweeter.",
    ],
  },

  // Screen 5: A Playlist Made For You
  screen5: {
    heading: "A Playlist Made For You",
    subtitle: "Songs that somehow sound like us.",
    nextButtonText: "Open More Surprises",
    // Add your own MP3 files in `public/music/` and point `src` to "/music/filename.mp3".
    // If `src` is `null`, the built-in romantic music-box synthesizer plays the `melodyId` track.
    playlist: [
      {
        id: "track-1",
        title: "Pink Tulip Waltz",
        artist: "Our Little Story • Music Box",
        durationLabel: "0:48",
        coverSrc: "/images/couple-photo.jpg",
        src: null, // Optional: "/music/song-1.mp3"
        melodyId: "tulip-waltz",
        note: "Soft, warm, and gentle — just like your smile.",
      },
      {
        id: "track-2",
        title: "Starlight Promise",
        artist: "Late Night Whispers • Piano",
        durationLabel: "0:52",
        coverSrc: "/images/couple-photo.jpg",
        src: null,
        melodyId: "starlight-promise",
        note: "For every quiet night we talked until we fell asleep.",
      },
      {
        id: "track-3",
        title: "Forever & Always",
        artist: "Sweetheart Sessions • Harp & Chimes",
        durationLabel: "0:45",
        coverSrc: "/images/couple-photo.jpg",
        src: null,
        melodyId: "forever-always",
        note: "The soundtrack to every memory we haven't made yet.",
      },
    ],
  },

  // Screen 6: Three Little Surprises For You
  screen6: {
    heading: "Three Little Surprises For You 🎁",
    subtitle: "Tap each ribboned box to unwrap a little piece of my heart.",
    nextButtonText: "One Final Surprise",
    gifts: [
      {
        id: "gift-1",
        type: "message",
        boxTitle: "Gift 1",
        tag: "Romantic Note",
        ribbonStyle: "satin",
        title: "Why I Adore You 💗",
        message:
          "It's the tiny things you do without even realizing — the way your eyes light up when you're excited, your gentle kindness, and how simply holding your hand makes everything feel right.",
      },
      {
        id: "gift-2",
        type: "photo",
        boxTitle: "Gift 2",
        tag: "Special Memory",
        ribbonStyle: "pearl",
        title: "My Favorite Memory Of Us 📸",
        photoSrc: "/images/couple-photo.jpg",
        photoAlt: "A cherished photograph of our favorite memory together",
        photoCaption: "The moment I knew my favorite place in the world is right beside you.",
        dateLabel: "A day I'll never forget ♡",
      },
      {
        id: "gift-3",
        type: "animation",
        boxTitle: "Gift 3",
        tag: "Love Coupon",
        ribbonStyle: "sparkle",
        title: "A Thousand Kisses & A Date Night ✨",
        message:
          "You just unlocked an official Love Coupon: one dreamy dinner & dessert date of your choice, unlimited forehead kisses, and zero chores for the whole day!",
        couponCode: "LOVE-YOU-1000",
      },
    ],
  },

  // Screen 7: A Special Surprise
  screen7: {
    heading: "One More Surprise For You! 💝",
    prompt: "Tap this special gift to unwrap what's inside...",
    tapButtonText: "Open My Surprise 💝",
    revealTitle: "To My Favorite Person In The World",
    revealPhotoSrc: "/images/couple-photo.jpg",
    revealPhotoAlt: "Our special surprise photograph",
    revealMessage:
      "If I could go back and choose all over again, I would still find you in every lifetime, fall for your smile every single time, and love you even deeper.",
    continueButtonText: "Read My Letter ❤️",
  },

  // Screen 8: A Letter From My Heart
  screen8: {
    heading: "A Letter From My Heart ❤️",
    salutation: "My Dearest,",
    paragraphs: [
      "You make my life feel more beautiful and meaningful, and I feel so lucky to have you.",
      "You make me smile, you make me feel safe, and you bring so much happiness into my world.",
      "I want you to know that you are truly special to me.",
      "Thank you for being you and for filling my heart with so much love.",
      "No matter what happens, I will always choose you.",
    ],
    closing: "Always, Forever. ❤️",
    signaturePrefix: "Yours forever,",
    replayButtonText: "Read Our Story Again ❤️",
  },
};
