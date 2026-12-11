import { useEffect, useRef } from 'react'

// Muted looping screen recording. It only downloads and plays while on screen.
// With reduced motion on it never autoplays; `controls` lets people start it.
export default function PreviewVideo({ src, poster, label, controls = false }) {
  const ref = useRef(null)
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const play = () => {
    if (!still) ref.current?.play().catch(() => {})
  }

  useEffect(() => {
    if (still) return
    const el = ref.current
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? el.play().catch(() => {}) : el.pause()),
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [still, src])

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
      controls={controls}
      onMouseEnter={controls ? undefined : () => ref.current.pause()}
      onMouseLeave={controls ? undefined : play}
    />
  )
}
