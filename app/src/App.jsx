import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SLIDES } from './Slides.jsx'
import { AUDIO_SRC, CUES, SCRIPTS, SLIDE_LABELS } from './deckData.js'

const DESIGN_W = 1920
const DESIGN_H = 1080

// Largest cue index whose time is <= t → the slide that should be showing.
function slideIndexAt(t, cues) {
  let idx = 0
  for (let i = 0; i < cues.length; i++) {
    if (t + 1e-3 >= cues[i]) idx = i
    else break
  }
  return idx
}

function fmt(sec) {
  if (!isFinite(sec)) return '0:00'
  const s = Math.max(0, Math.floor(sec))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export default function App() {
  const audioRef = useRef(null)
  const canvasRef = useRef(null)
  const rafRef = useRef(0)

  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [captionsOn, setCaptionsOn] = useState(true)
  const [chromeHidden, setChromeHidden] = useState(false)
  const [tuneOpen, setTuneOpen] = useState(false)
  // Live-tunable copy of the cue points (session only; paste back to persist).
  const [cues, setCues] = useState(CUES)

  const index = useMemo(() => slideIndexAt(time, cues), [time, cues])
  const started = time > 0.05

  // ── Canvas auto-scale: fit 1920×1080 into the viewport, letterboxed. ──
  useEffect(() => {
    const fit = () => {
      const scale = Math.min(window.innerWidth / DESIGN_W, window.innerHeight / DESIGN_H)
      if (canvasRef.current) canvasRef.current.style.transform = `scale(${scale})`
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  // ── Audio drives the clock. rAF samples currentTime while playing so the
  //    slide + seek bar track the audio exactly; events cover pause/scrub. ──
  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    const sync = () => setTime(a.currentTime)
    const onLoaded = () => setDuration(a.duration || 0)
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onEnded = () => setPlaying(false)
    a.addEventListener('loadedmetadata', onLoaded)
    a.addEventListener('play', onPlay)
    a.addEventListener('pause', onPause)
    a.addEventListener('ended', onEnded)
    a.addEventListener('timeupdate', sync)
    a.addEventListener('seeking', sync)
    a.addEventListener('seeked', sync)
    return () => {
      a.removeEventListener('loadedmetadata', onLoaded)
      a.removeEventListener('play', onPlay)
      a.removeEventListener('pause', onPause)
      a.removeEventListener('ended', onEnded)
      a.removeEventListener('timeupdate', sync)
      a.removeEventListener('seeking', sync)
      a.removeEventListener('seeked', sync)
    }
  }, [])

  useEffect(() => {
    const a = audioRef.current
    if (!playing || !a) return
    const loop = () => {
      setTime(a.currentTime)
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [playing])

  // ── Controls ──
  const togglePlay = useCallback(() => {
    const a = audioRef.current
    if (!a) return
    if (a.paused) a.play().catch(() => {})
    else a.pause()
  }, [])

  const restart = useCallback(() => {
    const a = audioRef.current
    if (!a) return
    a.currentTime = 0
    setTime(0)
  }, [])

  const seekTo = useCallback((t) => {
    const a = audioRef.current
    if (!a) return
    const clamped = Math.max(0, Math.min(t, a.duration || t))
    a.currentTime = clamped
    setTime(clamped)
  }, [])

  const goToSlide = useCallback(
    (i) => {
      const n = Math.max(0, Math.min(i, cues.length - 1))
      seekTo(cues[n] + 0.02)
    },
    [cues, seekTo],
  )

  // ── Keyboard shortcuts ──
  useEffect(() => {
    const onKey = (e) => {
      if (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return
      if (e.code === 'Space') {
        e.preventDefault()
        togglePlay()
      } else if (e.code === 'ArrowRight') {
        goToSlide(index + 1)
      } else if (e.code === 'ArrowLeft') {
        goToSlide(index - 1)
      } else if (e.key === 'r' || e.key === 'R') {
        restart()
      } else if (e.key === 't' || e.key === 'T') {
        setTuneOpen((v) => !v)
      } else if (e.key === 'c' || e.key === 'C') {
        setCaptionsOn((v) => !v)
      } else if (e.key === 'h' || e.key === 'H') {
        setChromeHidden((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [togglePlay, goToSlide, restart, index])

  // ── Tune panel: set the current slide's start cue to "now". ──
  const setCurrentCueToNow = () => {
    setCues((prev) => {
      const next = [...prev]
      next[index] = Math.round(time * 100) / 100
      return next.sort((a, b) => a - b)
    })
  }
  const nudgeCurrentCue = (delta) => {
    setCues((prev) => {
      const next = [...prev]
      next[index] = Math.max(0, Math.round((next[index] + delta) * 100) / 100)
      return next
    })
  }
  const resetCues = () => setCues(CUES)

  return (
    <div className="stage">
      <div className="canvas" ref={canvasRef}>
        {SLIDES.map((Slide, i) => (
          <div key={i} className={`slide-wrap${i === index ? ' is-active' : ''}`}>
            <Slide />
          </div>
        ))}
      </div>

      <audio ref={audioRef} src={AUDIO_SRC} preload="auto" />

      <div className="chrome" style={chromeHidden ? { display: 'none' } : undefined}>
        {captionsOn && started && SCRIPTS[index] && (
          <div className="caption">{SCRIPTS[index]}</div>
        )}

        {tuneOpen && (
          <div className="tune">
            <div className="tune__row">
              <span className="tune__title">Tune sync</span>
              <span>
                Slide {index + 1} — <strong>{SLIDE_LABELS[index]}</strong> · starts at{' '}
                {cues[index].toFixed(2)}s · now {time.toFixed(2)}s
              </span>
            </div>
            <div className="tune__row">
              <button onClick={() => nudgeCurrentCue(-0.25)}>−0.25s</button>
              <button onClick={() => nudgeCurrentCue(0.25)}>+0.25s</button>
              <button className="primary" onClick={setCurrentCueToNow}>
                Set this slide's start = now
              </button>
              <button onClick={resetCues}>Reset</button>
            </div>
            <code>CUES = [{cues.map((c) => c.toFixed(2)).join(', ')}]</code>
            <div className="tune__row" style={{ color: '#8fa6b4' }}>
              Paste this array into <strong>src/deckData.js</strong> to save your timing.
            </div>
          </div>
        )}

        <div className="controls">
          <button className="btn-play" onClick={togglePlay}>
            {playing ? 'Pause' : started ? 'Resume' : 'Play narration'}
          </button>
          <button className="btn-ghost" onClick={restart}>
            Restart
          </button>
          <div className="seek">
            <span className="time">{fmt(time)}</span>
            <input
              type="range"
              min={0}
              max={duration || 130}
              step={0.05}
              value={Math.min(time, duration || 130)}
              onChange={(e) => seekTo(parseFloat(e.target.value))}
              aria-label="Seek narration"
            />
            <span className="time">{fmt(duration)}</span>
          </div>
          <span className="hint">
            {index + 1}/{SLIDES.length} · {SLIDE_LABELS[index]}
          </span>
        </div>
      </div>
    </div>
  )
}
