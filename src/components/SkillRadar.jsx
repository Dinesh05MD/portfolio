import { useEffect, useRef } from 'react'

const SKILLS = [
  { label: 'Offensive',   value: 0.80 },
  { label: 'Defensive',   value: 0.73 },
  { label: 'Networking',  value: 0.82 },
  { label: 'Programming', value: 0.75 },
  { label: 'Forensics',   value: 0.68 },
  { label: 'Cryptography',value: 0.70 },
]

export default function SkillRadar({ size = 280 }) {
  const canvasRef   = useRef(null)
  const animRef     = useRef(null)
  const progressRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx  = canvas.getContext('2d')
    const DPR  = window.devicePixelRatio || 1
    canvas.width  = size * DPR
    canvas.height = size * DPR
    canvas.style.width  = size + 'px'
    canvas.style.height = size + 'px'
    ctx.scale(DPR, DPR)

    const cx = size / 2, cy = size / 2
    const R  = size / 2 - 36
    const N  = SKILLS.length
    const LEVELS = 5
    const angleOf = i => (i / N) * Math.PI * 2 - Math.PI / 2

    // Detect light mode
    const isLight = () => document.documentElement.getAttribute('data-theme') === 'light'

    function drawFrame(t) {
      ctx.clearRect(0, 0, size, size)
      const light = isLight()

      // Colors based on theme
      const gridColor   = light ? 'rgba(100,60,180,0.18)' : 'rgba(155,48,255,0.15)'
      const gridColorHi = light ? 'rgba(100,60,180,0.30)' : 'rgba(155,48,255,0.25)'
      const spokeColor  = light ? 'rgba(100,60,180,0.15)' : 'rgba(155,48,255,0.2)'
      const fillStart   = light ? 'rgba(180,0,60,0.22)'   : 'rgba(255,45,120,0.25)'
      const fillMid     = light ? 'rgba(100,0,160,0.15)'  : 'rgba(155,48,255,0.18)'
      const fillEnd     = light ? 'rgba(0,80,160,0.06)'   : 'rgba(0,212,255,0.05)'
      const strokeA     = light ? '#cc0055'  : '#ff2d78'
      const strokeB     = light ? '#7700cc'  : '#9b30ff'
      const strokeC     = light ? '#0055bb'  : '#00d4ff'
      const dotColor    = light ? '#cc0055'  : '#ff2d78'
      const dotGlow     = light ? '#cc0055'  : '#ff2d78'
      const labelColor  = light ? '#5500aa'  : '#c084fc'
      const pulse       = 0.5 + 0.5 * Math.sin(t * 0.002)

      // Grid rings
      for (let l = 1; l <= LEVELS; l++) {
        const r = (l / LEVELS) * R
        ctx.beginPath()
        for (let i = 0; i < N; i++) {
          const a = angleOf(i)
          const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a)
          i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
        }
        ctx.closePath()
        ctx.strokeStyle = l === LEVELS ? gridColorHi : gridColor
        ctx.lineWidth   = l === LEVELS ? 1.5 : 0.8
        ctx.stroke()
      }

      // Spokes
      for (let i = 0; i < N; i++) {
        const a = angleOf(i)
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.lineTo(cx + R * Math.cos(a), cy + R * Math.sin(a))
        ctx.strokeStyle = spokeColor
        ctx.lineWidth   = 0.8
        ctx.stroke()
      }

      // Animated data polygon
      const prog = Math.min(progressRef.current, 1)
      ctx.beginPath()
      for (let i = 0; i < N; i++) {
        const a = angleOf(i)
        const v = SKILLS[i].value * prog
        const x = cx + R * v * Math.cos(a)
        const y = cy + R * v * Math.sin(a)
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
      }
      ctx.closePath()

      // Fill
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, R)
      grad.addColorStop(0,   fillStart)
      grad.addColorStop(0.6, fillMid)
      grad.addColorStop(1,   fillEnd)
      ctx.fillStyle = grad
      ctx.fill()

      // Stroke gradient
      const lineGrad = ctx.createLinearGradient(cx - R, cy, cx + R, cy)
      lineGrad.addColorStop(0,   strokeA)
      lineGrad.addColorStop(0.5, strokeB)
      lineGrad.addColorStop(1,   strokeC)
      ctx.strokeStyle = lineGrad
      ctx.lineWidth   = 2
      ctx.shadowColor = dotGlow
      ctx.shadowBlur  = light ? 4 : 8
      ctx.stroke()
      ctx.shadowBlur  = 0

      // Dots
      for (let i = 0; i < N; i++) {
        const a = angleOf(i)
        const v = SKILLS[i].value * prog
        const x = cx + R * v * Math.cos(a)
        const y = cy + R * v * Math.sin(a)
        ctx.beginPath()
        ctx.arc(x, y, 4, 0, Math.PI * 2)
        ctx.fillStyle   = dotColor
        ctx.shadowColor = dotGlow
        ctx.shadowBlur  = light ? 6 : 12
        ctx.fill()
        ctx.shadowBlur  = 0
      }

      // Labels
      ctx.textAlign    = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillStyle    = labelColor
      ctx.font         = `600 12px "Space Grotesk", sans-serif`
      for (let i = 0; i < N; i++) {
        const a  = angleOf(i)
        const lx = cx + (R + 22) * Math.cos(a)
        const ly = cy + (R + 22) * Math.sin(a)
        ctx.fillText(SKILLS[i].label, lx, ly)
      }

      if (progressRef.current < 1) progressRef.current += 0.012
      animRef.current = requestAnimationFrame(ts => drawFrame(ts))
    }

    animRef.current = requestAnimationFrame(ts => drawFrame(ts))
    return () => cancelAnimationFrame(animRef.current)
  }, [size])

  return (
    <div className="flex flex-col items-center gap-2">
      <canvas ref={canvasRef} className="drop-shadow-[0_0_18px_rgba(255,45,120,0.25)]" />
      <p className="font-mono text-xs text-tok-muted tracking-widest">SKILL RADAR</p>
    </div>
  )
}
