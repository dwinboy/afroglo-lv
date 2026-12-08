'use client'

import { useEffect, useRef } from 'react'

/**
 * Gold-dust snowfall: soft glowing motes with a few fine six-armed crystals,
 * drifting on a slow, shifting breeze. Drawn on one fixed canvas from
 * pre-rendered sprites, so ~100 particles cost a handful of drawImage calls.
 *
 * Skipped entirely for prefers-reduced-motion, paused while the tab is hidden,
 * and never intercepts clicks.
 */

type Particle = {
  x: number
  y: number
  /** Depth: 0.35 (far, small, slow, faint) … 1 (near). */
  z: number
  size: number
  fall: number
  swayAmp: number
  swayFreq: number
  phase: number
  rot: number
  spin: number
  crystal: boolean
  tone: 0 | 1
  alpha: number
  twinkle: number
}

type Palette = {
  dust: [HTMLCanvasElement, HTMLCanvasElement]
  crystal: [HTMLCanvasElement, HTMLCanvasElement]
  alpha: number
}

const SPRITE = 64

function makeDust(core: string, glow: string): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = c.height = SPRITE
  const g = c.getContext('2d')!
  const half = SPRITE / 2
  const grad = g.createRadialGradient(half, half, 0, half, half, half)
  grad.addColorStop(0, core)
  grad.addColorStop(0.22, core)
  grad.addColorStop(0.45, glow)
  grad.addColorStop(1, 'rgba(0,0,0,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, SPRITE, SPRITE)
  return c
}

function makeCrystal(stroke: string, glow: string): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = c.height = SPRITE
  const g = c.getContext('2d')!
  const half = SPRITE / 2
  const arm = half * 0.78
  g.translate(half, half)
  g.strokeStyle = stroke
  g.lineCap = 'round'
  g.shadowColor = glow
  g.shadowBlur = 6
  for (let i = 0; i < 6; i++) {
    g.save()
    g.rotate((Math.PI / 3) * i)
    g.lineWidth = 3.2
    g.beginPath()
    g.moveTo(0, 0)
    g.lineTo(0, -arm)
    g.stroke()
    // Two pairs of side branches give the crystal its jewellery-fine look.
    g.lineWidth = 2.4
    for (const [at, len] of [[0.42, 0.26], [0.7, 0.18]] as const) {
      g.beginPath()
      g.moveTo(0, -arm * at)
      g.lineTo(arm * len, -arm * (at + len * 0.75))
      g.moveTo(0, -arm * at)
      g.lineTo(-arm * len, -arm * (at + len * 0.75))
      g.stroke()
    }
    g.restore()
  }
  g.beginPath()
  g.arc(0, 0, 2.6, 0, Math.PI * 2)
  g.fillStyle = stroke
  g.fill()
  return c
}

function makePalette(light: boolean): Palette {
  // On the cream light theme ivory would vanish, so both tones stay gold and
  // run a little fainter so they read as glints, not specks.
  return light
    ? {
        dust: [
          makeDust('rgba(196,160,60,1)', 'rgba(212,175,55,0.35)'),
          makeDust('rgba(184,150,40,1)', 'rgba(184,150,40,0.3)'),
        ],
        crystal: [
          makeCrystal('rgba(184,150,40,0.95)', 'rgba(212,175,55,0.6)'),
          makeCrystal('rgba(196,160,60,0.95)', 'rgba(227,204,130,0.6)'),
        ],
        alpha: 0.7,
      }
    : {
        dust: [
          makeDust('rgba(255,236,180,1)', 'rgba(212,175,55,0.45)'),
          makeDust('rgba(255,250,238,1)', 'rgba(255,240,210,0.35)'),
        ],
        crystal: [
          makeCrystal('rgba(232,208,140,0.95)', 'rgba(212,175,55,0.9)'),
          makeCrystal('rgba(255,248,230,0.92)', 'rgba(255,236,180,0.8)'),
        ],
        alpha: 1,
      }
}

const rand = (min: number, max: number) => min + Math.random() * (max - min)

function spawn(w: number, h: number, anywhere: boolean): Particle {
  const crystal = Math.random() < 0.2
  const z = rand(0.35, 1)
  return {
    x: Math.random() * w,
    y: anywhere ? Math.random() * h : rand(-40, -10),
    z,
    size: crystal ? rand(13, 24) : rand(4, 11),
    fall: crystal ? rand(16, 30) : rand(20, 48),
    swayAmp: rand(6, 22),
    swayFreq: rand(0.25, 0.8),
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    spin: rand(-0.35, 0.35),
    crystal,
    tone: Math.random() < 0.6 ? 0 : 1,
    alpha: crystal ? rand(0.55, 0.85) : rand(0.35, 0.9),
    twinkle: Math.random() < 0.35 ? rand(1.2, 3) : 0,
  }
}

export default function FestiveSnow() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const root = document.documentElement
    let palette = makePalette(root.classList.contains('light'))
    const themeWatch = new MutationObserver(() => {
      palette = makePalette(root.classList.contains('light'))
    })
    themeWatch.observe(root, { attributes: true, attributeFilter: ['class'] })

    let w = 0
    let h = 0
    let particles: Particle[] = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const target = Math.round(Math.min(110, Math.max(26, (w * h) / 13000)))
      if (particles.length > target) particles.length = target
      while (particles.length < target) particles.push(spawn(w, h, true))
    }
    resize()
    window.addEventListener('resize', resize)

    let raf = 0
    let last = performance.now()

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const t = now / 1000
      // A breeze that slowly changes strength and direction.
      const wind = Math.sin(t * 0.07) * 12 + Math.sin(t * 0.023 + 1.3) * 7

      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        p.y += p.fall * p.z * dt
        p.x += (wind * p.z + Math.cos(t * p.swayFreq + p.phase) * p.swayAmp) * dt
        p.rot += p.spin * dt

        const size = p.size * p.z
        if (p.y - size > h) Object.assign(p, spawn(w, h, false))
        if (p.x < -30) p.x += w + 60
        else if (p.x > w + 30) p.x -= w + 60

        let a = p.alpha * (0.35 + 0.65 * p.z) * palette.alpha
        if (p.twinkle) a *= 0.55 + 0.45 * Math.sin(t * p.twinkle + p.phase)
        ctx.globalAlpha = a

        if (p.crystal) {
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rot)
          ctx.drawImage(palette.crystal[p.tone], -size / 2, -size / 2, size, size)
          ctx.restore()
        } else {
          ctx.drawImage(palette.dust[p.tone], p.x - size / 2, p.y - size / 2, size, size)
        }
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(frame)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf)
      else start()
    }
    document.addEventListener('visibilitychange', onVisibility)
    start()
    canvas.style.opacity = '1'

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
      themeWatch.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      // Under the navbar (z-50), over page content; fades in once running.
      className="pointer-events-none fixed inset-0 z-[45] h-full w-full opacity-0 transition-opacity duration-[2500ms]"
    />
  )
}
