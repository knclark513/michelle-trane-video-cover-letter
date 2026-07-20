// ─────────────────────────────────────────────────────────────────────────
// Deck data: narration cue points + caption scripts.
//
// AUDIO SYNC MODEL — the audio track is the master clock.
// `cues[i]` is the time (in seconds, into narration.mp3) at which slide i
// becomes active. The active slide is whichever cue the audio's currentTime
// has most recently passed, so pausing, scrubbing, or replaying the audio
// moves the slides with it — they can never drift.
//
// The cue points below were derived by snapping the script's per-slide
// timings to the strongest natural pauses detected in Michelle's actual
// recording (total 130.3s). To fine-tune any boundary, either edit a number
// here directly, or use the on-screen "Tune sync" panel (press "T" while
// playing) which lets you nudge the current slide's start and copies the
// updated array back here.
// ─────────────────────────────────────────────────────────────────────────

export const AUDIO_SRC = `${import.meta.env.BASE_URL}audio/narration.mp3`

// Slide start times, in seconds. Length must equal the number of slides.
export const CUES = [0, 10.72, 25.9, 44.62, 66.34, 83.32, 100.24, 117.46]

// Caption lines shown (optionally) while each slide is on screen.
export const SCRIPTS = [
  "Hello, I'm Michelle Taylor. Rather than a traditional cover letter, I wanted to speak with you directly about leading Enterprise Quality at Trane Technologies.",
  "I know Trane from the inside. From 2021 to 2024 I led Advanced Quality Planning for Commercial HVAC — our largest revenue business. I'm not starting from a blank page; I'm returning to build on work I helped begin.",
  "This role carries a clear mandate — a 50% reduction in Cost of Poor Quality by 2030, a unified global quality management system, and a culture where quality is everyone's responsibility.",
  "Within my first 90 days at Trane, I led the Quality Critical Strategic Decisions process — the five-year roadmap to make quality Trane's competitive advantage, connecting field reliability data back to engineering and design.",
  "The results were real: $100 million in quality improvements, $48.5 million in cost savings, and $3.5 billion in revenue growth supported by embedding reliability into new product development.",
  "Cutting COPQ in half is achievable with rigor — an operating model that lifts first-pass yield, design for manufacturing that reduces warranty cost, and data and AI that turn field signals into engineering action.",
  "I've led 400-person, six-continent organizations across automotive, industrial, and utility sectors. And I lead with purpose, as co-chair of the Black Employee Network.",
  "Quality can be Trane's greatest competitive advantage. I'd be honored to lead that work. Thank you — let's boldly go.",
]

export const SLIDE_LABELS = [
  'Cover',
  'Return to Trane',
  'The Mandate',
  'Competitive Advantage',
  'Proven Impact',
  'COPQ Roadmap',
  'Breadth',
  'Close',
]
