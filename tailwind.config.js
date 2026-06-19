/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body:    ['"Plus Jakarta Sans"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        tok: {
          black:   '#05050f',
          void:    '#080818',
          panel:   '#0d0d2b',
          border:  '#1a1a3e',
          pink:    '#ff2d78',
          hotpink: '#ff006e',
          blue:    '#00d4ff',
          purple:  '#9b30ff',
          violet:  '#6a0dad',
          star:    '#c084fc',
          white:   '#f0e6ff',
          muted:   '#6b6b9a',
          teal:    '#00ffe1',
        }
      },
      animation: {
        'float':        'float 6s ease-in-out infinite',
        'star-twinkle': 'star-twinkle 3s ease-in-out infinite',
        'neon-pulse':   'neon-pulse 2s ease-in-out infinite',
        'slide-in':     'slide-in 0.5s ease forwards',
        'glitch':       'glitch 4s infinite',
        'scan':         'scan 10s linear infinite',
        'orbit':        'orbit 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-14px)' },
        },
        'star-twinkle': {
          '0%,100%': { opacity: '0.2', transform: 'scale(1)' },
          '50%':     { opacity: '1',   transform: 'scale(1.4)' },
        },
        'neon-pulse': {
          '0%,100%': { boxShadow: '0 0 6px #ff2d78, 0 0 20px #ff2d7840' },
          '50%':     { boxShadow: '0 0 20px #ff2d78, 0 0 60px #ff2d7880, 0 0 100px #ff2d7820' },
        },
        'slide-in': {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        glitch: {
          '0%,88%,100%': { clipPath: 'inset(0 0 100% 0)', transform: 'translate(0)' },
          '90%': { clipPath: 'inset(20% 0 60% 0)', transform: 'translate(-4px, 2px)', filter: 'hue-rotate(90deg)' },
          '92%': { clipPath: 'inset(50% 0 30% 0)', transform: 'translate(4px, -2px)', filter: 'hue-rotate(-90deg)' },
          '94%': { clipPath: 'inset(70% 0 10% 0)', transform: 'translate(-2px, 1px)' },
          '96%': { clipPath: 'inset(0 0 100% 0)', transform: 'translate(0)' },
        },
        scan: {
          '0%':   { top: '-4px' },
          '100%': { top: '100vh' },
        },
        orbit: {
          from: { transform: 'rotate(0deg) translateX(120px) rotate(0deg)' },
          to:   { transform: 'rotate(360deg) translateX(120px) rotate(-360deg)' },
        },
      },
      boxShadow: {
        'neon-pink':   '0 0 8px #ff2d78, 0 0 25px #ff2d7850',
        'neon-blue':   '0 0 8px #00d4ff, 0 0 25px #00d4ff50',
        'neon-purple': '0 0 8px #9b30ff, 0 0 25px #9b30ff50',
        'card':        '0 4px 30px #ff2d7810, 0 0 0 1px #1a1a3e',
      },
    },
  },
  plugins: [],
}
