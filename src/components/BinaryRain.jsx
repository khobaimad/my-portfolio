import { useEffect, useRef } from 'react'

export default function BinaryRain() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const size = 16
    let drops = []

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      drops = Array.from({ length: Math.ceil(canvas.width / size) }, () => Math.random() * -40)
    }

    const draw = () => {
      // fade previous digits while keeping the canvas transparent
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = 'rgba(0, 0, 0, 0.12)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.globalCompositeOperation = 'source-over'
      ctx.fillStyle = getComputedStyle(canvas).color
      ctx.font = `${size - 2}px "JetBrains Mono", monospace`
      drops.forEach((y, i) => {
        ctx.fillText(Math.random() > 0.5 ? '1' : '0', i * size, y * size)
        drops[i] = y * size > canvas.height && Math.random() > 0.975 ? 0 : y + 1
      })
    }

    resize()
    window.addEventListener('resize', resize)
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = still ? null : setInterval(draw, 90)

    return () => {
      clearInterval(timer)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="binary" aria-hidden="true" />
}
