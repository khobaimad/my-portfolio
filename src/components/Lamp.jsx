import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { reduceMotion } from '../hooks.js'

const REST = 364, MAX = 70, TRIGGER = 28, SNAP = 70, TILT = 18

export default function Lamp() {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light')
  const [used, setUsed] = useState(false)
  const [dy, setDy] = useState(0)
  const [cutY, setCutY] = useState(null)
  const svg = useRef(null)
  const body = useRef(null)
  const drag = useRef({ on: false, start: 0, dy: 0, frame: 0 })
  const last = useRef(null)
  const off = useRef({ x: 0, y: 0, r: 0 })           // where the fallen lamp sits (svg units)
  const carry = useRef({ on: false, sx: 0, sy: 0, ox: 0, oy: 0 })
  const landed = useRef(false)

  useEffect(() => {
    const d = drag.current
    return () => cancelAnimationFrame(d.frame)
  }, [])

  function setTheme(next) {
    const root = document.documentElement
    root.classList.add('theme-fade')
    root.dataset.theme = next ? 'light' : 'dark'
    try { localStorage.setItem('theme', root.dataset.theme) } catch { /* storage blocked */ }
    setTimeout(() => root.classList.remove('theme-fade'), 600)
    setLight(next)
  }
  function toggle() {
    if (cutY === null) setTheme(!light) // no power while the wire is cut
  }

  // ----- fallen lamp -----
  const tf = (x, y, r) => `translate(${x}px, ${y}px) rotate(${r}deg)`
  const place = (x, y, r) => {
    off.current = { x, y, r }
    body.current.style.transform = x || y || r ? tf(x, y, r) : ''
  }
  const floorDrop = () => {
    const m = svg.current.getScreenCTM()
    const floor = svg.current.closest('.hero').getBoundingClientRect().bottom
    return Math.max(0, (floor - (m.f + 290 * m.d)) / m.d - 28)
  }
  // animate from where the lamp is now to a new place, then keep it there
  function tween(to, ms, easing, done) {
    const from = off.current
    const a = body.current.animate(
      [{ transform: tf(from.x, from.y, from.r), easing }, { transform: tf(to.x, to.y, to.r) }],
      { duration: reduceMotion ? 1 : ms, fill: 'forwards' },
    )
    a.onfinish = () => { place(to.x, to.y, to.r); a.cancel(); done?.() }
  }
  function fall(y) {
    setCutY(y)
    setUsed(true)
    setTheme(false)
    landed.current = false
    const drop = floorDrop()
    const a = body.current.animate([
      { transform: tf(0, 0, 0), easing: 'cubic-bezier(.5,0,1,.6)' },
      { transform: tf(0, drop, TILT - 4), offset: 0.6, easing: 'ease-out' },
      { transform: tf(0, drop - 40, TILT + 2), offset: 0.78, easing: 'ease-in' },
      { transform: tf(0, drop, TILT) },
    ], { duration: reduceMotion ? 1 : 1100, fill: 'forwards' })
    a.onfinish = () => { place(0, drop, TILT); a.cancel(); landed.current = true }
  }

  // did the pressed pointer cross the wire between two moves?
  const slash = useEffectEvent((e) => {
    const from = last.current
    const to = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current.getScreenCTM().inverse())
    last.current = to
    if (!from || !(e.buttons & 1) || drag.current.on || cutY !== null) return
    if ((from.x - 130) * (to.x - 130) > 0 || from.x === to.x) return
    const y = from.y + ((130 - from.x) / (to.x - from.x)) * (to.y - from.y)
    if (y > 9 && y < 162) fall(y)
  })

  useEffect(() => {
    const move = (e) => slash(e)
    const reset = () => { last.current = null }
    const events = ['pointerdown', 'pointerup', 'pointercancel']
    window.addEventListener('pointermove', move)
    events.forEach((n) => window.addEventListener(n, reset))
    return () => {
      window.removeEventListener('pointermove', move)
      events.forEach((n) => window.removeEventListener(n, reset))
    }
  }, [])

  // pick the fallen lamp up and carry it
  function grab(e) {
    if (cutY === null || !landed.current) return
    const c = carry.current
    c.on = true
    c.sx = e.clientX
    c.sy = e.clientY
    c.ox = off.current.x
    c.oy = off.current.y
    place(c.ox, c.oy, 0)
    e.currentTarget.setPointerCapture(e.pointerId)
    e.preventDefault()
  }
  function carryMove(e) {
    const c = carry.current
    if (!c.on) return
    const s = svg.current.getScreenCTM().a
    place(c.ox + (e.clientX - c.sx) / s, c.oy + (e.clientY - c.sy) / s, 0)
  }
  function drop() {
    const c = carry.current
    if (!c.on) return
    c.on = false
    const { x, y } = off.current
    if (Math.hypot(x, y) < SNAP) {
      landed.current = false
      tween({ x: 0, y: 0, r: 0 }, 250, 'ease-out', () => { place(0, 0, 0); setCutY(null) })
    } else {
      tween({ x, y: floorDrop(), r: TILT }, 500, 'cubic-bezier(.5,0,1,.6)')
    }
  }

  // ----- pull cord -----
  function pull(y) {
    drag.current.dy = Math.max(-10, Math.min(MAX, y))
    setDy(drag.current.dy)
  }
  function springBack() {
    if (reduceMotion) return pull(0)
    let v = 0
    const step = () => {
      const d = drag.current
      v = (v - d.dy * 0.2) * 0.8
      pull(d.dy + v)
      if (Math.abs(d.dy) > 0.2 || Math.abs(v) > 0.2) d.frame = requestAnimationFrame(step)
      else pull(0)
    }
    step()
  }
  function down(e) {
    if (cutY !== null) return
    cancelAnimationFrame(drag.current.frame)
    drag.current.on = true
    drag.current.start = e.clientY
    e.currentTarget.setPointerCapture(e.pointerId)
    e.preventDefault()
  }
  function move(e) {
    if (!drag.current.on) return
    const scale = svg.current.getBoundingClientRect().height / 480
    pull((e.clientY - drag.current.start) / scale)
  }
  function release(ok) {
    if (!drag.current.on) return
    drag.current.on = false
    setUsed(true)
    const tap = drag.current.dy < 4
    if (ok && (drag.current.dy >= TRIGGER || tap)) toggle()
    if (ok && tap) pull(18)
    springBack()
  }
  function key(e) {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    cancelAnimationFrame(drag.current.frame)
    setUsed(true)
    toggle()
    pull(40)
    springBack()
  }

  return (
    <div className={'lamp-stage' + (used ? ' used' : '') + (cutY !== null ? ' cut' : '')}>
      <svg className="lamp" ref={svg} viewBox="0 0 260 480" role="group" aria-label="Pull-cord lamp that switches the page between dark and light">
        <defs>
          <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd37a" stopOpacity=".55" />
            <stop offset="1" stopColor="#ffd37a" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect className="mount" x="104" y="0" width="52" height="9" rx="2" />
        <line className="wire" x1="130" y1="9" x2="130" y2={cutY ?? 166} />
        <g className="lamp-body" ref={body} onPointerDown={grab} onPointerMove={carryMove}
          onPointerUp={drop} onPointerCancel={drop}>
          {cutY !== null && <line className="wire" x1="130" y1={cutY + 6} x2="130" y2="166" />}
          <polygon className="cone" points="64,286 196,286 310,520 -50,520" fill="url(#cone)" />
          <rect className="cap" x="118" y="162" width="24" height="20" rx="3" />
          <circle className="bulb" cx="130" cy="289" r="16" />
          <path className="shade" d="M106 182 H154 L212 282 Q214 290 204 290 H56 Q46 290 48 282 Z" />
          <line className="cord" x1="196" y1="290" x2="196" y2={REST + dy} />
          <g id="cordHandle" role="button" tabIndex="0" aria-pressed={light} aria-label="Pull the cord to switch the light"
            transform={`translate(0 ${dy})`} onPointerDown={down} onPointerMove={move}
            onPointerUp={() => release(true)} onPointerCancel={() => release(false)} onKeyDown={key}>
            <circle cx="196" cy="374" r="24" fill="transparent" />
            <circle className="bead" cx="196" cy="374" r="9" />
          </g>
        </g>
        <text className="lamp-hint" x="178" y="378" textAnchor="end">pull me</text>
      </svg>
    </div>
  )
}
