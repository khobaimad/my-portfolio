import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { reduceMotion } from '../hooks.js'

const FACTS = [
  ['fa-solid fa-location-dot', 'Casablanca, Morocco'],
  ['fa-solid fa-laptop-code', 'Freelance full-stack developer'],
  ['fa-solid fa-graduation-cap', 'Baccalauréat in Physics, 2026'],
  ['fa-solid fa-circle-check', 'Open to new projects'],
]
const LAYERS = 14, STEP = 2

export default function FactCarousel() {
  const [index, setIndex] = useState(0)
  const card = useRef(null)
  const busy = useRef(false)
  const swipe = useRef(null)
  const [icon, label] = FACTS[index]

  async function goTo(n, dir) {
    n = (n + FACTS.length) % FACTS.length
    if (busy.current || n === index) return
    if (reduceMotion) return setIndex(n)
    busy.current = true
    const el = card.current
    const turn = (from, to, duration, easing) => el.animate(
      [{ transform: `rotateY(${from}deg)` }, { transform: `rotateY(${to}deg)` }],
      { duration, easing, fill: 'forwards' },
    ).finished
    await turn(0, -90 * dir, 240, 'ease-in')
    flushSync(() => setIndex(n))
    await turn(90 * dir, 0, 300, 'ease-out')
    el.getAnimations().forEach((a) => a.cancel())
    busy.current = false
  }
  function swipeEnd(e) {
    if (swipe.current === null) return
    const dx = e.clientX - swipe.current
    swipe.current = null
    if (Math.abs(dx) > 40) goTo(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1)
  }

  return (
    <div className="fact-carousel" role="group" aria-roledescription="carousel" aria-label="Quick facts"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') goTo(index - 1, -1)
        if (e.key === 'ArrowRight') goTo(index + 1, 1)
      }}>
      <button className="fact-btn" aria-label="Previous fact" onClick={() => goTo(index - 1, -1)}><i className="fa-solid fa-chevron-left" /></button>
      <div className="fact-stage" onPointerDown={(e) => { swipe.current = e.clientX }} onPointerCancel={() => { swipe.current = null }} onPointerUp={swipeEnd}>
        <div className="fact-card" ref={card}>
          <div className="icon3d" aria-hidden="true">
            {Array.from({ length: LAYERS }, (_, n) => (
              <i key={n} className={icon + (n === LAYERS - 1 ? ' front' : '')}
                style={{ '--z': `${(n - (LAYERS - 1) / 2) * STEP}px`, '--t': n / (LAYERS - 1) }} />
            ))}
          </div>
          <p className="fact-label" aria-live="polite">{label}</p>
        </div>
      </div>
      <button className="fact-btn" aria-label="Next fact" onClick={() => goTo(index + 1, 1)}><i className="fa-solid fa-chevron-right" /></button>
      <div className="fact-dots">
        {FACTS.map((_, n) => (
          <button key={n} aria-label={`Fact ${n + 1}`} aria-current={n === index} onClick={() => goTo(n, n > index ? 1 : -1)} />
        ))}
      </div>
    </div>
  )
}
