'use client'

import { useEffect, useRef } from 'react'

const LINK = 150
const GREEN = '74,222,128'

// Animated node graph drawn behind the whole page. Nodes near the pointer link to it.
// With "reduced motion" a single still frame is drawn.
const NetworkBackground = () => {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let nodes: { x: number; y: number; vx: number; vy: number }[] = []
    let width = 0
    let height = 0
    let frame = 0
    const pointer = { x: -9999, y: -9999 }

    const line = (ax: number, ay: number, bx: number, by: number, strength: number) => {
      const d = Math.hypot(ax - bx, ay - by)
      if (d >= LINK) return
      ctx.strokeStyle = `rgba(${GREEN},${(1 - d / LINK) * strength})`
      ctx.beginPath()
      ctx.moveTo(ax, ay)
      ctx.lineTo(bx, by)
      ctx.stroke()
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      nodes.forEach((n, i) => {
        if (!reduce) {
          n.x += n.vx
          n.y += n.vy
          if (n.x < 0 || n.x > width) n.vx *= -1
          if (n.y < 0 || n.y > height) n.vy *= -1
        }
        for (let j = i + 1; j < nodes.length; j++) line(n.x, n.y, nodes[j].x, nodes[j].y, 0.28)
        line(n.x, n.y, pointer.x, pointer.y, 0.6)
        ctx.fillStyle = `rgba(${GREEN},0.55)`
        ctx.beginPath()
        ctx.arc(n.x, n.y, 1.8, 0, Math.PI * 2)
        ctx.fill()
      })
      if (!reduce) frame = requestAnimationFrame(draw)
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      const widthChanged = width !== window.innerWidth
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      // Mobile browsers change the height while scrolling: keep the nodes then.
      if (widthChanged) {
        const count = Math.min(90, Math.round((width * height) / 15000))
        nodes = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
        }))
      }
      if (reduce) draw()
    }

    const move = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
    }

    resize()
    if (!reduce) {
      frame = requestAnimationFrame(draw)
      window.addEventListener('pointermove', move)
    }
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="fixed inset-0 w-full h-full -z-10 pointer-events-none" />
}

export default NetworkBackground
