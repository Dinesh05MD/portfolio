import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

export default function PageTransition({ children }) {
  const location = useLocation()
  const [display, setDisplay] = useState(children)
  const [phase, setPhase] = useState('idle') // idle | out | in

  useEffect(() => {
    setPhase('out')
    const t1 = setTimeout(() => {
      setDisplay(children)
      setPhase('in')
    }, 220)
    const t2 = setTimeout(() => setPhase('idle'), 500)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [location.pathname])

  // Keep children in sync when not transitioning
  useEffect(() => {
    if (phase === 'idle') setDisplay(children)
  }, [children, phase])

  const style = {
    transition: 'opacity 220ms ease, transform 220ms ease',
    opacity:    phase === 'out' ? 0 : 1,
    transform:  phase === 'out' ? 'translateY(14px)' : 'translateY(0)',
  }

  return <div style={style}>{display}</div>
}
