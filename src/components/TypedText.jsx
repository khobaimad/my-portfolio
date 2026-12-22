import { Fragment, useEffect, useState } from 'react'
import { reduceMotion, useInView } from '../hooks.js'

const PARAS = [
  "I'm Imad, a full-stack developer from Casablanca, Morocco. I build web apps from the interface to the data behind it, and I care about code that is clean, readable and fast.",
  'I earned my Baccalauréat in Physics in 2026 with Honors (Mention Bien). That background taught me to think logically and solve problems step by step, which is exactly how I approach code.',
  "I'm working as a freelancer and I'm open to new projects, so I'd love to hear about yours.",
]
const ALL = PARAS.join('')
const ENDS = PARAS.map((_, i) => PARAS.slice(0, i + 1).join('').length)

export default function TypedText() {
  const [ref, seen] = useInView(0.25)
  const [count, setCount] = useState(reduceMotion ? ALL.length : 0)
  const [hideCaret, setHideCaret] = useState(reduceMotion)

  useEffect(() => {
    if (!seen || hideCaret) return
    const last = ALL[count - 1]
    const delay = count === ALL.length ? 2500
      : (last === '.' ? 260 : last === ',' ? 110 : 0) + (ENDS.includes(count) ? 250 : 0) + 9 + Math.random() * 15
    const t = setTimeout(() => (count === ALL.length ? setHideCaret(true) : setCount(count + 1)), delay)
    return () => clearTimeout(t)
  }, [seen, count, hideCaret])

  const caret = !hideCaret && <span className="type-caret" aria-hidden="true" />

  return (
    <div className="about-text" ref={ref}>
      {PARAS.map((text, p) => {
        const start = ENDS[p] - text.length
        return (
          <p key={p}>
            <span className="sr-only">{text}</span>
            <span aria-hidden="true">
              {p === 0 && count === 0 && caret}
              {text.split('').map((c, i) => (
                <Fragment key={i}>
                  <span className={start + i < count ? 'ch on' : 'ch'}>{c}</span>
                  {start + i === count - 1 && caret}
                </Fragment>
              ))}
            </span>
          </p>
        )
      })}
    </div>
  )
}
