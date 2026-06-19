import { useState, useEffect } from 'react'

export default function DarkModeToggle() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return true
    return localStorage.getItem('theme') !== 'light'
  })

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.setAttribute('data-theme', 'dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.setAttribute('data-theme', 'light')
      localStorage.setItem('theme', 'light')
    }
  }, [dark])

  return (
    <button
      onClick={() => setDark(d => !d)}
      className="relative w-12 h-6 rounded-full border border-tok-border bg-tok-panel transition-all duration-300 hover:border-tok-pink group"
      aria-label="Toggle theme"
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <div className={`absolute top-0.5 w-5 h-5 rounded-full transition-all duration-300 flex items-center justify-center text-xs ${
        dark
          ? 'left-0.5 bg-gradient-to-br from-tok-purple to-tok-pink shadow-neon-pink'
          : 'left-[calc(100%-22px)] bg-gradient-to-br from-yellow-400 to-orange-400'
      }`}>
        {dark ? '🌙' : '☀️'}
      </div>
    </button>
  )
}
