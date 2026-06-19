import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import ScrollReveal from '../components/ScrollReveal'

const ROLES = ['Cybersecurity Enthusiast','Network Engineer','Ethical Hacker','CTF Player','Security Researcher']

function useTyping(words, spd = 75, pause = 2200) {
  const [text, setText]   = useState('')
  const [wi, setWi]       = useState(0)
  const [ci, setCi]       = useState(0)
  const [del, setDel]     = useState(false)
  useEffect(() => {
    const w = words[wi]; let t
    if (!del && ci <= w.length)      t = setTimeout(() => { setText(w.slice(0,ci)); setCi(i=>i+1) }, spd)
    else if (!del && ci > w.length)  t = setTimeout(() => setDel(true), pause)
    else if (del && ci >= 0)         t = setTimeout(() => { setText(w.slice(0,ci)); setCi(i=>i-1) }, spd/2)
    else { setDel(false); setWi(i=>(i+1)%words.length) }
    return () => clearTimeout(t)
  }, [ci, del, wi, words, spd, pause])
  return text
}

function Stars() {
  const stars = useRef([])
  if (!stars.current.length) {
    stars.current = Array.from({length:100},(_,i)=>({
      id:i, x:Math.random()*100, y:Math.random()*100,
      size:Math.random()*2+0.5,
      dur:(Math.random()*4+2).toFixed(1),
      delay:(Math.random()*4).toFixed(1),
    }))
  }
  return (
    <div className="starfield">
      {stars.current.map(s=>(
        <div key={s.id} className="star" style={{
          left:`${s.x}%`,top:`${s.y}%`,
          width:s.size,height:s.size,
          '--dur':`${s.dur}s`,'--delay':`${s.delay}s`,
        }}/>
      ))}
    </div>
  )
}

const STATS = [
  {v:'10+',l:'Projects'},{v:'50+',l:'CTF Challenges'},{v:'5+',l:'Certifications'},{v:'∞',l:'Coffee Cups'},
]

export default function Home() {
  const typed = useTyping(ROLES)
  const [show, setShow] = useState(false)
  useEffect(()=>{ setTimeout(()=>setShow(true),100) },[])

  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden">
      <Stars/>
      {/* Ambient glows */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-1/4 -left-32 w-80 h-80 rounded-full bg-tok-purple/20 blur-[100px]"/>
        <div className="absolute top-1/3 -right-32 w-80 h-80 rounded-full bg-tok-pink/15 blur-[100px]"/>
        <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-96 h-64 rounded-full bg-tok-blue/10 blur-[120px]"/>
      </div>

      {/* Hero */}
      <div className={`relative z-10 flex-1 flex flex-col justify-center px-4 sm:px-6 pt-24 pb-12 transition-all duration-700 ${show?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`}>
        <div className="max-w-4xl mx-auto w-full">
          {/* Status pill */}
          <div className="flex items-center gap-3 mb-10">
            <div className="flex items-center gap-2 bg-tok-panel border border-tok-border rounded-full px-4 py-1.5 badge-glow">
              <span className="w-2 h-2 rounded-full bg-tok-pink animate-pulse"/>
              <span className="font-mono text-xs text-tok-pink tracking-widest">AVAILABLE FOR HIRE</span>
            </div>
          </div>

          {/* Name */}
          <div className="mb-2 overflow-hidden">
            <p className="font-mono text-sm text-tok-muted tracking-[0.3em] mb-3">Hello, I'm</p>
            <div className="relative inline-block">
              <h1 className="glitch-wrap font-display text-6xl sm:text-8xl md:text-9xl text-tok-white leading-none tracking-widest"
                data-text="DINESH M">DINESH M</h1>
              <div className="absolute -bottom-2 left-0 w-full h-px bg-gradient-to-r from-tok-pink via-tok-purple to-tok-blue"/>
            </div>
          </div>

          {/* Typing */}
          <div className="flex items-center gap-3 mt-6 mb-6">
            <span className="font-mono text-tok-pink text-lg">{'>'}</span>
            <span className="font-mono text-xl sm:text-2xl text-tok-blue tracking-wide">
              {typed}<span className="inline-block w-0.5 h-6 bg-tok-blue align-middle ml-1 animate-pulse"/>
            </span>
          </div>

          <p className="text-tok-muted text-base sm:text-lg leading-relaxed max-w-2xl mb-10">
            Exploring the intersection of{' '}
            <span className="text-tok-pink font-medium">offensive security</span> and{' '}
            <span className="text-tok-blue font-medium">network architecture</span>.
            Passionate about CTF challenges, vulnerability research, and building secure systems.
          </p>

          {/* CTA */}
          <div className="flex flex-wrap gap-4 mb-14">
            <a href="https://github.com/dineshm" target="_blank" rel="noopener noreferrer"
              className="btn-pink px-6 py-3 rounded-xl text-sm flex items-center gap-2">
              <span className="flex items-center gap-2">
                <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
                GitHub
              </span>
            </a>
            <a href="https://linkedin.com/in/dineshm" target="_blank" rel="noopener noreferrer"
              className="btn-blue px-6 py-3 rounded-xl text-sm flex items-center gap-2">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              LinkedIn
            </a>
            <a href="/resume.pdf" download className="btn-outline px-6 py-3 rounded-xl text-sm flex items-center gap-2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Resume
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {STATS.map((s,i)=>(
              <ScrollReveal key={s.l} delay={i*80} direction="up">
                <div className="tok-card rounded-xl p-4 text-center group">
                  <div className="font-display text-3xl text-tok-white group-hover:text-tok-pink transition-colors duration-300 mb-1">{s.v}</div>
                  <div className="font-mono text-xs text-tok-muted tracking-wide">{s.l}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* Quick nav */}
      <div className="relative z-10 px-4 sm:px-6 pb-16">
        <div className="max-w-4xl mx-auto">
          <div className="neon-divider mb-8"/>
          <ScrollReveal direction="up" delay={100}>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                {l:'Projects',       p:'/projects',       c:'from-tok-pink/10 to-tok-purple/10'},
                {l:'Blog',           p:'/blog',           c:'from-tok-blue/10 to-tok-purple/10'},
                {l:'Skills',         p:'/skills',         c:'from-tok-purple/10 to-tok-pink/10'},
                {l:'Certifications', p:'/certifications', c:'from-tok-pink/10 to-tok-blue/10'},
                {l:'About Me',       p:'/about',          c:'from-tok-blue/10 to-tok-purple/10'},
                {l:'Contact',        p:'/contact',        c:'from-tok-purple/10 to-tok-pink/10'},
              ].map(i=>(
                <Link key={i.p} to={i.p}
                  className={`tok-card rounded-xl p-4 flex items-center justify-between group bg-gradient-to-br ${i.c}`}>
                  <span className="font-display text-sm tracking-wide text-tok-white group-hover:text-tok-pink transition-colors duration-300">{i.l}</span>
                  <span className="text-tok-muted group-hover:text-tok-pink group-hover:translate-x-1 transition-all duration-200">→</span>
                </Link>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  )
}
