import { useCallback, useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

// Warm, inspiring modern instrumental chord progression (Fmaj7 -> G6 -> Em7 -> Am7)
const CHORDS: number[][] = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [196.0, 246.94, 293.66, 329.63], // G6
  [164.81, 196.0, 246.94, 293.66], // Em7
  [110.0, 220.0, 261.63, 329.63],  // Am7
]

export default function AmbientMusic() {
  const [playing, setPlaying] = useState(false)
  const ctxRef = useRef<AudioContext | null>(null)
  const timerRef = useRef<number | null>(null)
  const chordIdxRef = useRef(0)
  const userMutedRef = useRef(false)

  const playChord = useCallback((ctx: AudioContext) => {
    const now = ctx.currentTime
    const freqs = CHORDS[chordIdxRef.current % CHORDS.length]
    chordIdxRef.current += 1

    const master = ctx.createGain()
    master.gain.setValueAtTime(0.0001, now)
    master.gain.linearRampToValueAtTime(0.11, now + 1.1)
    master.gain.linearRampToValueAtTime(0.08, now + 3.2)
    master.gain.exponentialRampToValueAtTime(0.0001, now + 4.8)
    master.connect(ctx.destination)

    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator()
      const filter = ctx.createBiquadFilter()
      const g = ctx.createGain()

      osc.type = i === 0 ? 'sine' : 'triangle'
      osc.frequency.setValueAtTime(f, now)

      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(950, now)
      filter.frequency.exponentialRampToValueAtTime(420, now + 4.6)

      g.gain.setValueAtTime(i === 0 ? 0.45 : 0.24, now)

      osc.connect(filter)
      filter.connect(g)
      g.connect(master)
      osc.start(now + i * 0.08)
      osc.stop(now + 4.9)
    })

    // Gentle high bell-like melody note
    const noteFreq = freqs[freqs.length - 1] * 2
    const bell = ctx.createOscillator()
    const bellGain = ctx.createGain()
    bell.type = 'sine'
    bell.frequency.setValueAtTime(noteFreq, now + 0.9)
    bellGain.gain.setValueAtTime(0.0001, now + 0.9)
    bellGain.gain.linearRampToValueAtTime(0.09, now + 1.05)
    bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4)
    bell.connect(bellGain)
    bellGain.connect(master)
    bell.start(now + 0.9)
    bell.stop(now + 3.6)
  }, [])

  const stop = useCallback(() => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
    const ctx = ctxRef.current
    ctxRef.current = null
    if (ctx && ctx.state !== 'closed') {
      void ctx.close()
    }
    setPlaying(false)
  }, [])

  const start = useCallback(async () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return
      const ctx = !ctxRef.current || ctxRef.current.state === 'closed' ? new AudioCtx() : ctxRef.current
      ctxRef.current = ctx
      if (ctx.state === 'suspended') {
        await ctx.resume()
      }
      if (ctx.state !== 'running') return
      if (!timerRef.current) {
        playChord(ctx)
        timerRef.current = window.setInterval(() => {
          if (ctxRef.current && ctxRef.current.state === 'running') {
            playChord(ctxRef.current)
          }
        }, 4400)
      }
      setPlaying(true)
    } catch {
      // Ignore autoplay blocks
    }
  }, [playChord])

  useEffect(() => {
    void start()

    const unlock = () => {
      if (!userMutedRef.current && !timerRef.current) {
        void start()
      }
    }
    window.addEventListener('pointerdown', unlock, { passive: true })
    window.addEventListener('keydown', unlock, { passive: true })

    return () => {
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
      stop()
    }
  }, [start, stop])

  const handleToggle = () => {
    if (playing) {
      userMutedRef.current = true
      stop()
    } else {
      userMutedRef.current = false
      void start()
    }
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={playing ? 'Mute background music' : 'Play background music'}
      title={playing ? 'Mute music' : 'Play instrumental music'}
      style={{
        position: 'fixed',
        left: 20,
        bottom: 20,
        zIndex: 9998,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '10px 14px',
        borderRadius: 999,
        border: '1px solid rgba(12, 29, 66, 0.14)',
        background: playing ? 'rgba(12, 29, 66, 0.9)' : 'rgba(255, 255, 255, 0.94)',
        color: playing ? '#ffffff' : '#0c1d42',
        fontSize: '0.78rem',
        fontWeight: 700,
        cursor: 'pointer',
        boxShadow: '0 8px 24px rgba(12, 29, 66, 0.16)',
        backdropFilter: 'blur(8px)',
        transition: 'all 0.25s ease',
      }}
    >
      {playing ? <Volume2 size={16} /> : <VolumeX size={16} />}
      <span>{playing ? 'Music On' : 'Music'}</span>
    </button>
  )
}
