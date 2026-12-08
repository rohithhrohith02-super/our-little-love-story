# Our Little Love Story ❤️

An interactive, mobile-first 8-screen digital love letter website built with React, Vite, Tailwind CSS, Framer Motion, Lucide React, and a genuinely scannable Heart-Shaped QR Code.

## ✨ Personalization (One Config File!)

Open `src/config/loveStoryConfig.js` to customize everything in one place:

- **Names & Title**: `websiteTitle`, `myName`, `herName`
- **4-Digit Secret Code**: `secretCode` (default `"1402"` — never displayed on screen)
- **QR Code Target URL**: `deployedUrl` (leave `""` to auto-detect the live site URL, or set your deployed URL e.g. `"https://our-love-story.vercel.app"`)
- **Couple Photographs**: Drop photos into `public/images/` and update `src` paths in `loveStoryConfig.js`
- **Playlist Songs**: Drop MP3 files into `public/music/` and update `src` paths in `screen5.playlist` (or upload an MP3 directly inside the player!). Built-in romantic music-box melodies play automatically while `src` is `null`.
- **Tulip Messages, Gifts & Final Love Letter**: Edit any text directly inside `loveStoryConfig.js`.

## 🚀 Installation & Local Testing

```bash
npm install
npm run dev
```

### Testing the Heart QR Code on Your Phone
1. Start the dev server (`npm run dev`). Vite is configured with `host: true`, so it prints a **Network** URL like `http://192.168.x.x:5173`.
2. Open that Network URL on your laptop browser so the QR code automatically encodes `http://192.168.x.x:5173/?screen=password`.
3. Point your phone camera (on the same Wi-Fi) at the Heart QR Code — it will open directly to **Screen 2 (Secret Password Entry)**!

## 🌐 Deployment

### Option 1: Vercel (Recommended)
1. Push this folder to GitHub or install Vercel CLI (`npm i -g vercel`).
2. Run `vercel --prod`.
3. Optionally paste your live Vercel URL into `deployedUrl` inside `src/config/loveStoryConfig.js` and redeploy, or leave `deployedUrl: ""` so it adapts automatically.

### Option 2: Netlify
1. Run `npm run build` (outputs to `dist/`).
2. Drag and drop the `dist/` folder into [Netlify Drop](https://app.netlify.com/drop) or connect your Git repository with build command `npm run build` and publish directory `dist`.
