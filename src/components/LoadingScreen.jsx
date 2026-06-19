import { useEffect, useState } from 'react'

const LINES = [
  '> Initializing secure environment...',
  '> Loading cybersecurity modules...',
  '> Establishing encrypted connection...',
  '> Authenticating credentials...',
  '> Access granted. Welcome.',
]

export default function LoadingScreen({ onDone }) {
  const [lineIndex, setLineIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const [charIndex, setCharIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    if (lineIndex >= LINES.length) {
      setTimeout(() => setFadeOut(true), 400)
      setTimeout(() => onDone(), 900)
      return
    }
    const line = LINES[lineIndex]
    if (charIndex < line.length) {
      const t = setTimeout(() => {
        setTyped(line.slice(0, charIndex + 1))
        setCharIndex(c => c + 1)
        setProgress(Math.round(((lineIndex + charIndex / line.length) / LINES.length) * 100))
      }, 28)
      return () => clearTimeout(t)
    } else {
      const t = setTimeout(() => {
        setLineIndex(l => l + 1)
        setCharIndex(0)
        setTyped('')
        setProgress(Math.round(((lineIndex + 1) / LINES.length) * 100))
      }, 320)
      return () => clearTimeout(t)
    }
  }, [lineIndex, charIndex, onDone])

  return (
    <div className={`fixed inset-0 z-[9999] bg-tok-black flex flex-col items-center justify-center transition-opacity duration-500 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
      {/* Ambient glows */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-tok-pink/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-tok-purple/10 blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-lg px-6 flex flex-col items-center gap-8">
        {/* Logo */}
        <div className="flex flex-col items-center gap-3">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-tok-pink to-tok-purple flex items-center justify-center shadow-neon-pink">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" className="w-8 h-8">
              <path d="M12 2L4 6v6c0 5.5 3.6 10.7 8 12 4.4-1.3 8-6.5 8-12V6L12 2z"/>
            </svg>
          </div>
          <span className="font-display text-2xl tracking-[0.4em] text-tok-white">
            DINESH<span className="text-tok-pink">.</span>M
          </span>
        </div>

        {/* Terminal window */}
        <div className="w-full bg-tok-panel border border-tok-border rounded-2xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-tok-border bg-tok-void">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
            <span className="font-mono text-xs text-tok-muted ml-2 tracking-widest">SYSTEM INIT</span>
          </div>
          <div className="p-5 min-h-[160px]">
            {LINES.slice(0, lineIndex).map((l, i) => (
              <div key={i} className="font-mono text-xs text-tok-muted mb-2 flex items-center gap-2">
                <span className="text-tok-pink">✓</span>{l.slice(2)}
              </div>
            ))}
            {lineIndex < LINES.length && (
              <div className="font-mono text-xs text-tok-pink flex items-center gap-1">
                {typed}
                <span className="inline-block w-2 h-3.5 bg-tok-pink animate-pulse ml-0.5" />
              </div>
            )}
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full">
          <div className="flex justify-between font-mono text-xs text-tok-muted mb-2">
            <span>Loading portfolio</span>
            <span className="text-tok-pink">{progress}%</span>
          </div>
          <div className="h-1.5 bg-tok-panel rounded-full overflow-hidden border border-tok-border">
            <div
              className="h-full rounded-full transition-all duration-200"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #ff2d78, #9b30ff, #00d4ff)',
                boxShadow: '0 0 8px #ff2d7880',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
