import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import DarkModeToggle from './DarkModeToggle'

const links = [
  { label: 'Home',     path: '/' },
  { label: 'About',    path: '/about' },
  { label: 'Skills',   path: '/skills' },
  { label: 'Projects', path: '/projects' },
  { label: 'Certs',    path: '/certifications' },
  { label: 'Blog',     path: '/blog' },
  { label: 'Contact',  path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)
  const loc = useLocation()

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])
  useEffect(() => setOpen(false), [loc.pathname])

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-tok-void/90 backdrop-blur-xl border-b border-tok-border' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-tok-pink to-tok-purple flex items-center justify-center shadow-neon-pink group-hover:scale-110 transition-transform duration-300">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" className="w-4 h-4">
              <path d="M12 2L4 6v6c0 5.5 3.6 10.7 8 12 4.4-1.3 8-6.5 8-12V6L12 2z"/>
            </svg>
          </div>
          <span className="font-display text-lg tracking-widest text-tok-white group-hover:text-tok-pink transition-colors duration-300">
            DINESH<span className="text-tok-pink">.</span>M
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map(l => {
            const active = loc.pathname === l.path
            return (
              <Link key={l.path} to={l.path}
                className={`relative px-3.5 py-2 font-mono text-xs tracking-widest uppercase transition-all duration-200 group ${
                  active ? 'text-tok-pink' : 'text-tok-muted hover:text-tok-white'
                }`}>
                {l.label}
                <span className={`absolute bottom-0 left-0 h-px bg-gradient-to-r from-tok-pink to-tok-purple transition-all duration-300 ${
                  active ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            )
          })}
          <div className="ml-3 flex items-center gap-3">
            <DarkModeToggle />
            <Link to="/contact" className="btn-pink px-4 py-2 text-xs rounded-lg">
              <span>Hire Me</span>
            </Link>
          </div>
        </div>

        {/* Mobile right side */}
        <div className="md:hidden flex items-center gap-3">
          <DarkModeToggle />
          <button onClick={() => setOpen(o => !o)} className="p-2 flex flex-col gap-1.5">
            <span className={`block w-5 h-0.5 bg-tok-pink transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-5 h-0.5 bg-tok-pink transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-0.5 bg-tok-pink transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 bg-tok-void/95 backdrop-blur-xl border-b border-tok-border ${open ? 'max-h-screen' : 'max-h-0'}`}>
        <div className="px-4 py-4 flex flex-col gap-1">
          {links.map(l => (
            <Link key={l.path} to={l.path}
              className={`px-4 py-3 font-mono text-sm rounded-lg transition-all duration-200 ${
                loc.pathname === l.path
                  ? 'bg-tok-pink/10 text-tok-pink border-l-2 border-tok-pink'
                  : 'text-tok-muted hover:text-tok-white hover:bg-white/5'
              }`}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
