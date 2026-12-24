'use client'

import { useEffect, useRef, useState } from 'react'
import blackHoleLabCopy from '@/data/blackHoleLab.copy.json'
import { stamp } from '@/lib/play/passport'

interface BlackHoleSettings {
  mass: number
  distance: number
  spin: number
  quality: 'low' | 'medium' | 'high'
}

const DEFAULT_SETTINGS: BlackHoleSettings = { mass: 10, distance: 5, spin: 0.5, quality: 'medium' }
const STORAGE_KEY = 'blackHoleLabSettings'

export default function BlackHoleLab() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationFrameRef = useRef<number>()
  const [settings, setSettings] = useState<BlackHoleSettings>(DEFAULT_SETTINGS)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(saved) })
    } catch {
      /* keep defaults */
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    } catch {
      /* ignore */
    }
    stamp('blackhole', `${settings.mass} solar masses`)
  }, [settings])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const stars = Array.from({ length: settings.quality === 'high' ? 420 : settings.quality === 'low' ? 160 : 280 }, (_, i) => ({
      x: ((i * 97) % 1000) / 1000,
      y: ((i * 53) % 1000) / 1000,
      b: 0.25 + ((i * 13) % 70) / 100,
    }))

    const draw = (now: number) => {
      const w = (canvas.width = canvas.clientWidth * devicePixelRatio)
      const h = (canvas.height = canvas.clientHeight * devicePixelRatio)
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)
      const W = canvas.clientWidth
      const H = canvas.clientHeight
      ctx.fillStyle = '#03040c'
      ctx.fillRect(0, 0, W, H)

      const cx = W / 2
      const cy = H / 2
      const horizon = Math.min(W, H) * (0.07 + settings.mass / 900) * (6 / settings.distance)
      const spin = settings.spin

      for (const star of stars) {
        let x = star.x * W
        let y = star.y * H
        const dx = x - cx
        const dy = y - cy
        const dist = Math.hypot(dx, dy) || 1
        if (dist < horizon * 7) {
          const bend = Math.min(horizon * 1.8, (horizon * horizon * 2.2) / dist)
          const a = Math.atan2(dy, dx) + bend / dist
          x = cx + Math.cos(a) * (dist + bend * 0.15)
          y = cy + Math.sin(a) * (dist + bend * 0.15)
        }
        ctx.fillStyle = `rgba(255,255,255,${star.b})`
        ctx.fillRect(x, y, 1.4, 1.4)
      }

      ctx.save()
      ctx.translate(cx, cy)
      ctx.scale(1, 0.38 + spin * 0.08)
      const disk = ctx.createRadialGradient(0, 0, horizon * 1.15, 0, 0, horizon * 3.4)
      disk.addColorStop(0, 'rgba(255, 230, 180, 0)')
      disk.addColorStop(0.25, `rgba(255, 170, 70, ${0.55 + spin * 0.25})`)
      disk.addColorStop(0.55, 'rgba(255, 90, 40, 0.55)')
      disk.addColorStop(1, 'rgba(80, 20, 10, 0)')
      ctx.fillStyle = disk
      ctx.beginPath()
      ctx.arc(0, 0, horizon * 3.4, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      const glow = ctx.createRadialGradient(cx, cy, horizon * 0.9, cx, cy, horizon * 1.7)
      glow.addColorStop(0, 'rgba(0,0,0,1)')
      glow.addColorStop(0.72, 'rgba(0,0,0,0.95)')
      glow.addColorStop(1, 'rgba(255,200,120,0)')
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(cx, cy, horizon * 1.7, 0, Math.PI * 2)
      ctx.fill()

      ctx.strokeStyle = `rgba(180, 210, 255, ${0.25 + spin * 0.3})`
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.arc(cx, cy, horizon * 1.5, 0, Math.PI * 2)
      ctx.stroke()

      ctx.fillStyle = '#000'
      ctx.beginPath()
      ctx.arc(cx, cy, horizon, 0, Math.PI * 2)
      ctx.fill()

      const t = now / 1000
      ctx.strokeStyle = 'rgba(255, 210, 140, 0.35)'
      ctx.beginPath()
      ctx.ellipse(cx, cy, horizon * 2.3, horizon * (0.7 + spin * 0.15), t * 0.15, 0, Math.PI * 2)
      ctx.stroke()

      animationFrameRef.current = requestAnimationFrame(draw)
    }
    animationFrameRef.current = requestAnimationFrame(draw)
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current)
    }
  }, [settings])

  const lang = 'en'

  return (
    <div className="flex h-full flex-col gap-6 lg:flex-row">
      <div className="relative min-h-[28rem] flex-1 overflow-hidden rounded-2xl border border-purple-500/30 bg-black">
        <canvas ref={canvasRef} className="h-[28rem] w-full lg:h-full lg:min-h-[32rem]" />
      </div>
      <div className="space-y-6 lg:w-80">
        <div className="glass space-y-6 rounded-2xl border border-purple-500/30 p-6">
          <h3 className="text-xl font-bold text-gradient">Controls</h3>
          <label className="block text-sm text-gray-300">
            {blackHoleLabCopy.controls.mass.label[lang]}: {settings.mass.toFixed(1)} {blackHoleLabCopy.controls.mass.unit[lang]}
            <input type="range" min="1" max="100" step="0.5" value={settings.mass} onChange={(e) => setSettings({ ...settings, mass: parseFloat(e.target.value) })} className="mt-2 w-full accent-purple-500" />
          </label>
          <label className="block text-sm text-gray-300">
            {blackHoleLabCopy.controls.distance.label[lang]}: {settings.distance.toFixed(1)} {blackHoleLabCopy.controls.distance.unit[lang]}
            <input type="range" min="1" max="20" step="0.1" value={settings.distance} onChange={(e) => setSettings({ ...settings, distance: parseFloat(e.target.value) })} className="mt-2 w-full accent-purple-500" />
          </label>
          <label className="block text-sm text-gray-300">
            {blackHoleLabCopy.controls.spin.label[lang]}: {settings.spin.toFixed(2)}
            <input type="range" min="0" max="1" step="0.01" value={settings.spin} onChange={(e) => setSettings({ ...settings, spin: parseFloat(e.target.value) })} className="mt-2 w-full accent-purple-500" />
          </label>
          <div className="flex gap-2">
            {(['low', 'medium', 'high'] as const).map((preset) => (
              <button key={preset} onClick={() => setSettings({ ...settings, quality: preset })} className={`flex-1 rounded-lg px-3 py-2 text-sm ${settings.quality === preset ? 'border border-purple-500/50 bg-purple-500/30 text-white' : 'border border-purple-500/20 bg-purple-500/10 text-gray-300'}`}>
                {blackHoleLabCopy.controls.quality.presets[preset][lang]}
              </button>
            ))}
          </div>
          <button onClick={() => setSettings(DEFAULT_SETTINGS)} className="w-full rounded-lg border border-purple-500/30 bg-purple-500/20 px-4 py-2 font-medium text-white">
            {blackHoleLabCopy.controls.reset[lang]}
          </button>
          <p className="text-xs leading-relaxed text-gray-400">
            The picture is a teaching drawing: mass and distance change the size of the shadow, and spin brightens the disk. Real lensing needs general relativity, not this sketch.
          </p>
        </div>
        <div className="glass space-y-4 rounded-2xl border border-purple-500/30 p-6">
          <h3 className="text-xl font-bold text-gradient">What You're Seeing</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            {blackHoleLabCopy.whatYoureSeeing[lang].map((point) => (
              <li key={point}>• {point}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
