import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import { HomeNavbar } from './layout/HomeNavbar'
import { HomePage } from './pages/HomePage'
import { MvpStubPage } from './pages/MvpStubPage'
import { TiendaPage } from './pages/TiendaPage'

function ProductoStub() {
  const { slug } = useParams<{ slug: string }>()
  return (
    <MvpStubPage
      title="Ficha de producto"
      description={`Próximamente: detalle del producto “${slug ?? ''}” según RF-03 (Spec/produtc.md).`}
    />
  )
}

function App() {
  return (
    <>
      <div className="viewport-bottom-atmosphere" aria-hidden="true" />
      <HomeNavbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tienda" element={<TiendaPage />} />
        <Route path="/producto/:slug" element={<ProductoStub />} />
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
