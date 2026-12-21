import { useEffect, useRef } from 'react'

const { PI, sin, cos, exp } = Math

// Stable positions prevent the dust from jumping between renders or theme changes.
function randomSequence() {
  let seed = 8043
  return () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}

function paint(canvas, light) {
  const width = canvas.clientWidth
  const height = canvas.clientHeight
  if (!width || !height) return
  const scale = Math.min(2, Math.max(1.5, window.devicePixelRatio), 3460 / width)
  canvas.width = Math.round(width * scale)
  canvas.height = Math.round(height * scale)
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.scale(scale, scale)

  const random = randomSequence()
  const ink = light ? '26, 28, 34' : '232, 235, 240'
  const compact = width < 800
  const shade = a => 'rgba(' + ink + ', ' + a + ')'
  ctx.fillStyle = shade(1)
  const dot = (x, y, r, a) => {
    ctx.globalAlpha = Math.min(1, Math.max(0, a))
    if (r < 0.7) {
      ctx.fillRect(x - r, y - r, 2 * r, 2 * r)
      return
    }
    ctx.beginPath()
    ctx.arc(x, y, r, 0, PI * 2)
    ctx.fill()
  }

  // A sparse, soft field of points behind the monogram.
  const dustCount = Math.min(3200, width * height / 600)
  for (let i = 0; i < dustCount; i++) {
    const x = random()
    const y = random()
    const radius = 0.21 + random() ** 5 * 0.95
    const gain = compact ? 1 : 0.18 + 0.82 / (1 + exp((0.51 - x) * 20))
    const alpha = (0.1 + random() ** 2 * 0.7) * gain
    dot(x * width, y * height, radius, alpha)
    if (alpha > 0.4 && radius > 0.65) {
      dot(x * width, y * height, radius * 2.2, alpha * 0.11)
      dot(x * width, y * height, radius * 4.7, alpha * 0.042)
    }
  }

  // Draw two folded surfaces. A row of projected points follows each crest.
  // The canvas is repainted only on resize or theme change.
  const extent = compact ? Math.max(width * 1.75, 880) : width
  const rows = compact ? 55 : 79
  for (let layer = 0; layer < 2; layer++) {
    for (let row = 0; row < rows; row++) {
      const v = row / (rows - 1)
      const depth = sin(PI * v)
      const step = (3.75 + 2.5 * v) / extent
      const phase = step * (row % 2) * 0.5
      for (let u = phase; u <= 1.05; u += step) {
        const x = compact ? (u - 0.735) * extent + width / 2 : u * width
        if (x < -5 || x > width + 5) continue
        const rise = 1 / (1 + exp((0.605 - u) * 13))
        const swell = 0.072 + rise * 0.127
        const lift = compact ? 0 : Math.min(0.087, 0.032 + (900 - height) / 3200)
        const center = 0.865 - 0.325 * rise + lift * (1 - rise)
        let y
        if (!layer) {
          y = center + swell * (0.72 * sin(13 * u - 2.1 + 1.9 * v)
              + 0.68 * (v - 0.5) + (0.4 * cos(10.5 * u + 2)) * sin(v * 5 + 3 * u))
        } else {
          y = center + 0.01 + swell * (0.88 * sin(12 * u - 2.9 - v * 2.4)
              + 0.5 * (v - 0.42) + 0.44 * sin(7 * u + 3.5 * v))
        }
        const py = compact ? (y - 0.5) * height * 1.25 + height * 0.52 : y * height
        const gain = 0.28 + 0.59 * rise + 0.3 * cos(u * 9.5) ** 2
        const sparkle = random()
        const alpha = (0.085 + 0.405 * depth ** 1.45) * gain * (layer ? 0.55 : 1)
        const radius = (0.4 + 0.48 * (1 - v) + 0.19 * sparkle) * (layer ? 0.8 : 1)
        dot(x, py, radius, alpha * (light ? 0.7 : 1))
        if (sparkle > 0.978) {
          dot(x, py, radius * 1.38, alpha)
          dot(x, py, radius * 3.4, alpha * 0.10)
        }
        if (sparkle < 0.14) {
          dot(x, py + (random() - 0.5) * height * 0.23, random() * 0.74, alpha * 0.65)
        }
      }
    }
  }
}

export default function ParticleField({ light }) {
  const canvas = useRef(null)
  useEffect(() => {
    const element = canvas.current
    let frame
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => paint(element, light))
    })
    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [light])
  return <canvas className="particle-field" aria-hidden="true" ref={canvas} />
}
