import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function useScrollEffects() {
  const { pathname } = useLocation()

  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-reveal]'))
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.01, rootMargin: '0px 0px -20px 0px' }
    )
    els.forEach((el) => io.observe(el))

    // Fallback: ensure elements in/near viewport never stay invisible on mobile
    const fallback = window.setTimeout(() => {
      els.forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight * 1.2) {
          el.classList.add('is-visible')
        }
      })
    }, 350)

    const onScroll = () => {
      const y = window.scrollY
      document.documentElement.style.setProperty('--scroll-y', `${y}px`)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => {
      window.clearTimeout(fallback)
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [pathname])
}
