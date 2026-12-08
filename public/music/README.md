# Custom Music Folder

Place your MP3 or M4A audio files here and reference them in `src/config/loveStoryConfig.js` inside `screen5.playlist`, for example:

```js
{
  id: "track-1",
  title: "Our Song",
  artist: "Favorite Artist",
  durationLabel: "3:24",
  src: "/music/our-song.mp3",
}
```

Note: While `src` is `null`, the built-in romantic Web Audio music-box synthesizer plays an original melody automatically, and you can also upload an MP3 directly in the player UI!
