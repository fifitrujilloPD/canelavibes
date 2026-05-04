import { Navigate, Route, Routes } from 'react-router-dom'
import { HomeNavbar } from './layout/HomeNavbar'
import { HomePage } from './pages/HomePage'
import { MvpStubPage } from './pages/MvpStubPage'

function App() {
  return (
    <>
      <div className="viewport-bottom-atmosphere" aria-hidden="true" />
      <HomeNavbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/tienda"
          element={
            <MvpStubPage
              title="Productos"
              description="Aquí vivirá el catálogo / tienda, alineado a categorías y API cuando existan."
            />
          }
        />
        <Route
          path="/coleccion/temporada"
          element={
            <MvpStubPage
              title="Colección de temporada"
              description="Destacado editorial / temporada — enlaces y datos alineados a tienda y OpenAPI cuando existan."
            />
          }
        />
        <Route path="/carrito" element={<MvpStubPage title="Carrito" />} />
        <Route path="/contacto" element={<MvpStubPage title="Contáctanos" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App
