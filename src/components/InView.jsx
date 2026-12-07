import { useEffect, useRef, useState } from 'react'

// Adds the "in" class once the element scrolls into view. CSS handles the animation.
export default function InView({ as: Tag = 'div', className = '', children, threshold = 0.15, ...rest }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setSeen(true)
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  return (
    <Tag ref={ref} className={`${className} ${seen ? 'in' : ''}`} {...rest}>
      {children}
    </Tag>
  )
}
