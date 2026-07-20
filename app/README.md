# Michelle L. Taylor — Video Cover Letter (with audio narration)

A React implementation of the 8-slide "VP, Enterprise Quality at Trane Technologies"
deck from Claude Design, now with **Michelle's recorded narration overlaid**. The
audio is the master clock: each slide appears exactly when its part of the narration
begins, so the visuals and voice stay locked together no matter how you play, pause,
or scrub.

## Run it

```bash
cd app
npm install
npm run dev      # http://localhost:5173  (live-reload dev server)
# or
npm run build && npm run preview   # production build
```

The deck renders on a fixed 1920×1080 canvas that auto-scales to fit any window,
letterboxed — so it looks identical whether previewed or recorded.

## How the audio sync works

- The narration lives at `public/audio/narration.mp3` (Michelle's recording,
  `Michelle_Trane_Cover_Deck.mp3`, 130.3s).
- `src/deckData.js` holds **`CUES`** — the time, in seconds, at which each slide
  becomes active:

  ```js
  export const CUES = [0, 10.72, 25.9, 44.62, 66.34, 83.32, 100.24, 117.46]
  ```

- On every audio frame the app picks the slide whose cue the playhead has most
  recently passed. Because the slide is derived from `audio.currentTime`, the deck
  can never drift out of sync — pausing, seeking, or replaying the audio moves the
  slides with it.

These cue points were placed by detecting the natural pauses between spoken sections
in the actual recording, then matching them to the eight slides in order.

## Fine-tuning the timing (no code required)

If any slide feels a beat early or late:

1. Play the deck and press **`T`** to open the **Tune sync** panel.
2. When you reach the moment a slide *should* switch, click **"Set this slide's
   start = now"** (or nudge ±0.25s).
3. Copy the printed `CUES = [...]` array and paste it over the one in
   `src/deckData.js` to save it.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `Space` | Play / pause narration |
| `→` / `←` | Jump to next / previous slide (audio follows) |
| `R` | Restart from the beginning |
| `C` | Show / hide the on-screen captions |
| `H` | Hide / show all playback controls (use before screen-recording) |
| `T` | Open the cue-point tuning panel |

## Recording the final video

1. Open the deck full-screen in your browser.
2. Press **`C`** to hide captions (the spoken words are already on the slides) and
   **`H`** to hide the controls for a clean frame.
3. Press **`Space`** to start narration, and screen-record the window.
4. Stop recording when the Close slide finishes (~2:10).

## Add Michelle's headshot

The cover has a placeholder circle. Drop a photo at `public/headshot.jpg`, then set
`HEADSHOT_SRC` at the top of `src/Slides.jsx`:

```js
const HEADSHOT_SRC = `${import.meta.env.BASE_URL}headshot.jpg`
```

## Replacing the narration audio

If Michelle re-records, replace `public/audio/narration.mp3` and re-check the cue
points with the Tune panel (durations may shift with a new take).

## Project layout

```
app/
  index.html            Google Fonts (Inter, Roboto Mono) + root
  src/
    main.jsx            React entry
    App.jsx             canvas scaling, audio-master-clock sync, controls, captions, tuning
    Slides.jsx          the 8 slides, 1:1 with the Claude Design prototype
    deckData.js         CUES (slide start times), SCRIPTS (captions), labels
    deck.css            full palette + per-slide layout, ported from the prototype
  public/audio/narration.mp3
```
