import { useEffect, useRef } from 'react'
import { reduceMotion } from '../hooks.js'

const SIZE = 20
const RADIUS = 150
const flip = (v) => (v === '0' ? '1' : '0')

export default function BinaryCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const hero = canvas.parentElement
    const ctx = canvas.getContext('2d')
    const mouse = { x: -9999, y: -9999 }
    let w, h, cols, rows, cells, frame = 0

    function draw() {
      ctx.clearRect(0, 0, w, h)
      const light = document.documentElement.dataset.theme === 'light'
      for (let i = 0; i < cols * rows; i++) {
        const x = (i % cols) * SIZE + SIZE / 2
        const y = Math.floor(i / cols) * SIZE + SIZE / 2
        const near = Math.max(0, 1 - Math.hypot(x - mouse.x, y - mouse.y) / RADIUS)
        if (!reduceMotion && Math.random() < 0.002 + near * 0.1) cells[i] = flip(cells[i])
        ctx.fillStyle = near > 0
          ? `rgba(${light ? '188,2,2' : '255,0,0'},${(0.4 + near * 0.6).toFixed(2)})`
          : light ? 'rgba(131,0,0,0.13)' : 'rgba(188,2,2,0.2)'
        ctx.fillText(cells[i], x, y)
      }
    }
    function resize() {
      const dpr = window.devicePixelRatio || 1
      w = hero.clientWidth
      h = hero.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.font = `${SIZE - 5}px "JetBrains Mono", monospace`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      cols = Math.ceil(w / SIZE)
      rows = Math.ceil(h / SIZE)
      cells = Array.from({ length: cols * rows }, () => (Math.random() < 0.5 ? '0' : '1'))
      draw()
    }
    function loop() { draw(); frame = requestAnimationFrame(loop) }
    const move = (e) => {
      const r = hero.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    const leave = () => { mouse.x = mouse.y = -9999 }

    resize()
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', leave)
    window.addEventListener('resize', resize)
    const theme = new MutationObserver(draw)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    // only animate while the hero is on screen
    const view = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame)
      if (e.isIntersecting && !reduceMotion) loop()
    })
    view.observe(hero)

    return () => {
      cancelAnimationFrame(frame)
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', leave)
      window.removeEventListener('resize', resize)
      theme.disconnect()
      view.disconnect()
    }
  }, [])

  return <canvas id="binary" ref={ref} aria-hidden="true" />
}
