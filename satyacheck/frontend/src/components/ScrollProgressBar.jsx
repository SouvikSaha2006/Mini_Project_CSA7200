import React, { useEffect, useState } from 'react'

export default function ScrollProgressBar() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop || document.body.scrollTop
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
      if (windowHeight > 0) {
        const scrolled = (totalScroll / windowHeight) * 100
        setScrollProgress(Math.min(100, Math.max(0, scrolled)))
      } else {
        setScrollProgress(0)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div 
      className="fixed top-0 left-0 right-0 h-[3px] z-[9999] pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-[#FF671F] via-[#F59E0B] to-[#046A38] transition-all duration-150 ease-out shadow-[0_0_8px_rgba(255,103,31,0.6)]"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  )
}
