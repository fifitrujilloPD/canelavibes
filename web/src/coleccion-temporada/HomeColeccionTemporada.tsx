import { NavLink } from 'react-router-dom'
import './homeColeccionTemporada.css'

const TITLE_ID = 'home-coleccion-temporada-heading'

export function HomeColeccionTemporada() {
  return (
    <section
      className="home-coleccion-temporada"
      data-feature="home-coleccion-temporada"
      aria-labelledby={TITLE_ID}
    >
      <div className="home-coleccion-temporada__inner">
        <div className="home-coleccion-temporada__copy">
          <h2 className="home-coleccion-temporada__title" id={TITLE_ID}>
            Colección de temporada
          </h2>
          <p className="home-coleccion-temporada__lede">
            Prendas de crochet y accesorios pensados para vestir esta temporada con color y textura.
          </p>
          <div className="home-coleccion-temporada__actions" role="group" aria-label="Acciones de colección">
            <NavLink
              to="/coleccion/temporada"
              className="home-coleccion-temporada__cta home-coleccion-temporada__cta--primary"
            >
              Ver colección
            </NavLink>
            <NavLink to="/tienda" className="home-coleccion-temporada__cta home-coleccion-temporada__cta--secondary">
              Explorar tienda
            </NavLink>
          </div>
        </div>
        <div className="home-coleccion-temporada__visual" aria-hidden="true">
          <div className="home-coleccion-temporada__visual-base" />
          <div className="home-coleccion-temporada__visual-dots" />
        </div>
      </div>
    </section>
  )
}
