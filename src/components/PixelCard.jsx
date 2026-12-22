import { useEffect, useRef } from 'react'
import { reduceMotion } from '../hooks.js'

const ORIGINS = {
  center: [0.5, 0.5], top: [0.5, 0], bottom: [0.5, 1], left: [0, 0.5], right: [1, 0.5],
  'top-left': [0, 0], 'top-right': [1, 0], 'bottom-left': [0, 1], 'bottom-right': [1, 1],
}
const SPREAD = 0.45, PULSE_MS = 700
const DEFAULT_COLORS = ['#830000', '#BC0202', '#FF0000']

export default function PixelCard({
  as: Tag = 'div', children, className = '', style,
  colors = DEFAULT_COLORS, glowColor = '#BC0202', shape = 'square', origin = 'center',
  gap = 5, pixelSize = 2, speed = 35, revealDuration = 600, spotlight = 0.5, glow = 0.5,
  opacity = 0.35, fade = 0.7, trigger = 'hover', radius = 24, clickPulse = false, intro = false,
}) {
  const box = useRef(null)
  const canvas = useRef(null)
  const colorsKey = colors.join(',')

  useEffect(() => {
    const el = box.current, cv = canvas.current, ctx = cv.getContext('2d')
    const palette = colorsKey.split(',')
    const [ox, oy] = ORIGINS[origin] ?? ORIGINS.center
    const mouse = { x: -1e4, y: -1e4 }
    const pulses = []
    const timers = []
    let W = 0, H = 0, px = [], r = 0, target = trigger === 'always' ? 1 : 0
    let frame = 0, last = 0, hover = false, introOn = false

    function draw(now) {
      ctx.clearRect(0, 0, W, H)
      const light = document.documentElement.dataset.theme === 'light'
      const base = opacity * (light ? 0.8 : 1)
      const t = (now / 1000) * (speed / 18)
      const reach = r * (1 + SPREAD)
      for (const p of px) {
        let a = Math.min(1, Math.max(0, (reach - p.d) / SPREAD))
        a *= 1 - fade * p.d * p.d
        if (!reduceMotion) a *= 0.65 + 0.35 * Math.sin(t + p.ph)
        let alpha = a * base
        if (hover && r > 0) alpha += spotlight * r * Math.max(0, 1 - Math.hypot(p.x - mouse.x, p.y - mouse.y) / 90)
        for (const q of pulses) {
          const age = now - q.t0
          const gapToRing = Math.abs(Math.hypot(p.x - q.x, p.y - q.y) - age * 0.45)
          if (gapToRing < 24) alpha += (1 - gapToRing / 24) * (1 - age / PULSE_MS) * 0.9
        }
        if (alpha < 0.01) continue
        ctx.globalAlpha = Math.min(1, alpha)
        ctx.fillStyle = p.c
        if (shape === 'circle') {
          ctx.beginPath(); ctx.arc(p.x, p.y, pixelSize / 2, 0, 6.2832); ctx.fill()
        } else ctx.fillRect(p.x - pixelSize / 2, p.y - pixelSize / 2, pixelSize, pixelSize)
      }
      ctx.globalAlpha = 1
      el.style.boxShadow = r > 0 && glow
        ? `0 0 32px color-mix(in srgb, ${glowColor} ${Math.round(glow * r * 100)}%, transparent)` : ''
    }

    function build() {
      const dpr = window.devicePixelRatio || 1
      W = el.clientWidth; H = el.clientHeight
      cv.width = W * dpr; cv.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const step = gap + pixelSize
      const maxD = Math.hypot(Math.max(ox, 1 - ox) * W, Math.max(oy, 1 - oy) * H) || 1
      px = []
      for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) {
        const cx = x + pixelSize / 2, cy = y + pixelSize / 2
        px.push({ x: cx, y: cy, d: Math.hypot(cx - ox * W, cy - oy * H) / maxD,
          c: palette[Math.floor(Math.random() * palette.length)], ph: Math.random() * 6.28 })
      }
      draw(performance.now())
    }

    function loop(now) {
      const dt = last ? now - last : 16
      last = now
      if (reduceMotion) r = target
      else r = Math.min(1, Math.max(0, r + (target > r ? 1 : -1) * (dt / revealDuration)))
      if (Math.abs(target - r) < 0.001) r = target
      for (let i = pulses.length - 1; i >= 0; i--) if (now - pulses[i].t0 > PULSE_MS) pulses.splice(i, 1)
      draw(now)
      const keep = r !== target || pulses.length || (target === 1 && !reduceMotion)
      frame = keep ? requestAnimationFrame(loop) : 0
      if (!keep) last = 0
    }
    const start = () => { if (!frame) frame = requestAnimationFrame(loop) }

    const enter = () => { hover = true; if (trigger !== 'always') target = 1; start() }
    const leave = () => {
      hover = false; mouse.x = mouse.y = -1e4
      if (trigger !== 'always' && !introOn) target = 0
      start()
    }
    const move = (e) => {
      const b = el.getBoundingClientRect()
      mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top
    }
    const down = (e) => {
      if (!clickPulse) return
      const b = el.getBoundingClientRect()
      pulses.push({ x: e.clientX - b.left, y: e.clientY - b.top, t0: performance.now() })
      start()
    }
    el.addEventListener('pointerenter', enter)
    el.addEventListener('pointerleave', leave)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerdown', down)
    el.addEventListener('focusin', enter)
    el.addEventListener('focusout', leave)

    const resize = new ResizeObserver(build)
    resize.observe(el)
    let view
    if (intro) {
      view = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return
        view.disconnect()
        introOn = true; target = 1; start()
        timers.push(setTimeout(() => {
          introOn = false
          if (!hover && trigger !== 'always') target = 0
          start()
        }, revealDuration + 700))
      }, { threshold: 0.3 })
      view.observe(el)
    }
    if (target) start()

    return () => {
      cancelAnimationFrame(frame)
      timers.forEach(clearTimeout)
      resize.disconnect(); view?.disconnect()
      for (const [n, f] of [['pointerenter', enter], ['pointerleave', leave], ['pointermove', move],
        ['pointerdown', down], ['focusin', enter], ['focusout', leave]]) el.removeEventListener(n, f)
    }
  }, [colorsKey, glowColor, shape, origin, gap, pixelSize, speed, revealDuration, spotlight, glow, opacity, fade, trigger, clickPulse, intro])

  return (
    <Tag ref={box} className={'pixel-card ' + className} style={{ borderRadius: radius, ...style }}>
      <canvas ref={canvas} aria-hidden="true" />
      {children}
    </Tag>
  )
}
