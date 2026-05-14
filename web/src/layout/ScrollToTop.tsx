import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

function scrollDocumentToTop() {
  const candidates: Array<Element | null> = [
    document.scrollingElement,
    document.documentElement,
    document.body,
    document.getElementById('root'),
  ]

  for (const el of candidates) {
    if (el && 'scrollTop' in el) {
      ;(el as HTMLElement).scrollTop = 0
      ;(el as HTMLElement).scrollLeft = 0
    }
  }

  window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
}

/**
 * En SPA el scroll del documento no se reinicia solo al navegar.
 * Usamos `useLayoutEffect` y reintentos ligeros para ganar a focus/animaciones
 * que mueven el scroll después del commit.
 */
export function ScrollToTop() {
  const { pathname, search, hash } = useLocation()

  useLayoutEffect(() => {
    scrollDocumentToTop()

    const t0 = window.setTimeout(scrollDocumentToTop, 0)

    let raf1 = 0
    let raf2 = 0
    raf1 = window.requestAnimationFrame(() => {
      scrollDocumentToTop()
      raf2 = window.requestAnimationFrame(scrollDocumentToTop)
    })

    return () => {
      window.clearTimeout(t0)
      window.cancelAnimationFrame(raf1)
      window.cancelAnimationFrame(raf2)
    }
  }, [pathname, search, hash])

  return null
}
