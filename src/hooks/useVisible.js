import { useEffect, useRef, useState } from 'react'

// 등장 애니메이션용 useInView와 달리 화면을 벗어날 때도 감지
export default function useVisible(threshold = 0.15) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting && entry.intersectionRatio >= threshold)
    }, { threshold })
    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold])
  return [ref, visible]
}
