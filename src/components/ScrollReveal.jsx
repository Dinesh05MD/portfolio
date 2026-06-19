import { useEffect, useRef, useState } from 'react'

export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up', // 'up' | 'left' | 'right' | 'none'
  threshold = 0.15,
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.unobserve(el) } },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  const base = 'transition-all ease-out'
  const duration = 'duration-700'
  const hidden = {
    up:    'opacity-0 translate-y-10',
    left:  'opacity-0 -translate-x-10',
    right: 'opacity-0 translate-x-10',
    none:  'opacity-0',
  }[direction]
  const shown = 'opacity-100 translate-y-0 translate-x-0'

  return (
    <div
      ref={ref}
      className={`${base} ${duration} ${visible ? shown : hidden} ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
    >
      {children}
    </div>
  )
}
