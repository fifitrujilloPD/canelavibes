import { Navigate, Route, Routes } from 'react-router-dom'
import { HomeNavbar } from './layout/HomeNavbar'
import { ScrollToTop } from './layout/ScrollToTop'
import { CarritoPage } from './pages/CarritoPage'
import { HomePage } from './pages/HomePage'
import { MvpStubPage } from './pages/MvpStubPage'
import { ProductoDetallePage } from './pages/ProductoDetallePage'
import { TiendaPage } from './pages/TiendaPage'

function App() {
  return (
    <>
      <ScrollToTop />
      <div className="viewport-bottom-atmosphere" aria-hidden="true" />
      <HomeNavbar />
      <div className="app-routes-layer">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tienda" element={<TiendaPage />} />
          <Route path="/producto/:slug" element={<ProductoDetallePage />} />
          <Route
            path="/coleccion/temporada"
            element={
              <MvpStubPage
                title="Colección de temporada"
                description="Destacado editorial / temporada — enlaces y datos alineados a tienda y OpenAPI cuando existan."
              />
            }
          />
          <Route path="/carrito" element={<CarritoPage />} />
          <Route path="/contacto" element={<MvpStubPage title="Contáctanos" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  )
}

export default App
