import { useState } from 'react'

// 1-study 브랜치의 순환 위치 계산을 그대로 사용합니다.
const useLoopSlider = (total) => {
  const [current, setCurrent] = useState(0)

  const goNext = () => setCurrent((prev) => (prev + 1) % total)
  const goPrev = () => setCurrent((prev) => (prev - 1 + total) % total)

  const getOffset = (index) => {
    let offset = (index - current + total) % total
    if (offset > total / 2) offset -= total
    return offset
  }

  return { current, getOffset, goNext, goPrev, setCurrent }
}

export default useLoopSlider
