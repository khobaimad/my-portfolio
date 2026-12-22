import { useEffect, useRef, useState } from 'react'

export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// true once the element has been seen
export function useInView(threshold) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); obs.disconnect() }
    }, { threshold })
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, seen]
}
