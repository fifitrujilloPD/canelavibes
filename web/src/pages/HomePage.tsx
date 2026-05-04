import { HomeCategoriasProductos } from '../categorias/HomeCategoriasProductos'
import { HomeColeccionTemporada } from '../coleccion-temporada/HomeColeccionTemporada'
import { HomeFrase } from '../frase/HomeFrase'
import { HomeHero } from '../hero/HomeHero'

export function HomePage() {
  return (
    <main className="mx-auto flex min-h-svh w-full min-w-0 max-w-[1920px] flex-col bg-white">
      <HomeHero />
      <div className="box-border flex w-full min-w-0 max-w-full flex-col gap-10 px-4 pb-12 pt-2 sm:gap-12 sm:px-6 sm:pb-16 sm:pt-4 lg:px-8">
        <HomeFrase />
        <HomeColeccionTemporada />
        <HomeCategoriasProductos />
      </div>
    </main>
  )
}
