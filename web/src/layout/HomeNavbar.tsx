import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useCarrito } from '../carrito/CarritoContext'
import { CartIcon } from '../icons/CartIcon'
import './homeNavbar.css'

const navLinkClass = 'home-navbar__link'

const MENU_BREAKPOINT_PX = 1024

function MenuIcon() {
  return (
    <svg width={22} height={22} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
    </svg>
  )
}

function CloseMenuIcon() {
  return (
    <svg width={22} height={22} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
    </svg>
  )
}

export function HomeNavbar() {
  const { cantidadTotal } = useCarrito()
  const location = useLocation()
  const menuId = useId()
  const menuButtonId = `${menuId}-btn`
  const panelRef = useRef<HTMLDivElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
  }, [])

  const toggleMenu = useCallback(() => {
    setMenuOpen((open) => !open)
  }, [])

  useEffect(() => {
    closeMenu()
  }, [location.pathname, closeMenu])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen, closeMenu])

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.removeProperty('overflow')
      return
    }
    const mq = window.matchMedia(`(min-width: ${MENU_BREAKPOINT_PX}px)`)
    const unlockScroll = () => {
      if (mq.matches) document.body.style.removeProperty('overflow')
    }
    if (!mq.matches) document.body.style.overflow = 'hidden'
    mq.addEventListener('change', unlockScroll)
    return () => {
      mq.removeEventListener('change', unlockScroll)
      document.body.style.removeProperty('overflow')
    }
  }, [menuOpen])

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${MENU_BREAKPOINT_PX}px)`)
    const onChange = () => {
      if (mq.matches) closeMenu()
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [closeMenu])

  useEffect(() => {
    if (!menuOpen) return
    const t = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>('.home-navbar__sheet-link')?.focus()
    }, 0)
    return () => window.clearTimeout(t)
  }, [menuOpen])

  return (
    <nav
      className={`home-navbar${menuOpen ? ' home-navbar--menu-open' : ''}`}
      aria-label="Navegación principal"
      data-feature="home-navbar"
    >
      <div className="home-navbar__inner">
        <div className="home-navbar__group home-navbar__group--start">
          <Link to="/" className="home-navbar__lockup" aria-label="Canela Vibes, ir al inicio">
            <span className="home-navbar__lockup-canela">Canela</span>
            <span className="home-navbar__lockup-vibes">vibes</span>
          </Link>
          <NavLink to="/tienda" className={navLinkClass}>
            Productos
          </NavLink>
        </div>

        <div className="home-navbar__group home-navbar__group--end">
          <NavLink
            to="/carrito"
            className="home-navbar__cart"
            aria-label={
              cantidadTotal > 0 ? `Carrito, ${cantidadTotal} artículos` : 'Carrito'
            }
          >
            <CartIcon className="home-navbar__cart-svg" />
            {cantidadTotal > 0 ? (
              <span className="home-navbar__cart-badge">{cantidadTotal > 99 ? '99+' : cantidadTotal}</span>
            ) : null}
          </NavLink>
          <NavLink to="/contacto" className="home-navbar__cta">
            Contáctanos
          </NavLink>
          <button
            id={menuButtonId}
            type="button"
            className="home-navbar__menu-toggle"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={toggleMenu}
          >
            <span className="home-navbar__menu-toggle-label">{menuOpen ? 'Cerrar menú' : 'Abrir menú'}</span>
            <span className="home-navbar__menu-toggle-icon" aria-hidden>
              {menuOpen ? <CloseMenuIcon /> : <MenuIcon />}
            </span>
          </button>
        </div>
      </div>

      <div
        ref={panelRef}
        id={menuId}
        className="home-navbar__sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        hidden={!menuOpen}
      >
        <div className="home-navbar__sheet-panel">
          <NavLink to="/tienda" className="home-navbar__sheet-link" onClick={closeMenu}>
            Productos
          </NavLink>
          <NavLink to="/contacto" className="home-navbar__sheet-cta" onClick={closeMenu}>
            Contáctanos
          </NavLink>
        </div>
        <button type="button" className="home-navbar__sheet-backdrop" aria-label="Cerrar menú" onClick={closeMenu} />
      </div>
    </nav>
  )
}
