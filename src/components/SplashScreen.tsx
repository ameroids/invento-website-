import { useEffect, useState } from 'react'

export default function SplashScreen() {
  const [visible, setVisible] = useState(true)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setFading(true), 6400)
    const hideTimer = window.setTimeout(() => setVisible(false), 7650)
    return () => {
      window.clearTimeout(fadeTimer)
      window.clearTimeout(hideTimer)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: '#09142c',
        opacity: fading ? 0 : 1,
        transform: fading ? 'scale(1.03)' : 'scale(1)',
        transition: 'opacity 1.2s cubic-bezier(0.22, 1, 0.36, 1), transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)',
        pointerEvents: fading ? 'none' : 'auto',
      }}
    >
      <iframe
        src="/splash.html"
        title="INVENTO Coats Splash"
        style={{ width: '100%', height: '100%', border: 0, display: 'block' }}
      />
      <button
        type="button"
        onClick={() => {
          setFading(true)
          window.setTimeout(() => setVisible(false), 350)
        }}
        style={{
          position: 'fixed',
          right: 20,
          bottom: 20,
          zIndex: 10000,
          padding: '8px 16px',
          borderRadius: 999,
          border: '1px solid rgba(255,255,255,0.28)',
          background: 'rgba(9, 20, 44, 0.72)',
          color: '#f4f7fb',
          fontSize: '0.8rem',
          fontWeight: 600,
          cursor: 'pointer',
          backdropFilter: 'blur(6px)',
        }}
      >
        Skip →
      </button>
    </div>
  )
}
