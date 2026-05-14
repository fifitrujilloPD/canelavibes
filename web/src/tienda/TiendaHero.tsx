import { useState, type FormEvent } from 'react'

type Props = {
  qInicial: string
  totalResultados: number
  onBuscar: (q: string) => void
}

/**
 * Cabecera de tienda con titular display + barra de búsqueda
 * (`Features/tienda-catalogo-filtros.md` §3–§4; ref `docs/references/tienda-catalogo-ui-ref.png`).
 * Tipografía: Editor's Note / `var(--font-serif)` en titular; Geist en cuerpo.
 */
export function TiendaHero({ qInicial, totalResultados, onBuscar }: Props) {
  const [valor, setValor] = useState(qInicial)
  const [qInicialPrev, setQInicialPrev] = useState(qInicial)
  if (qInicial !== qInicialPrev) {
    setQInicialPrev(qInicial)
    setValor(qInicial)
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    onBuscar(valor.trim())
  }

  return (
    <section className="tienda-hero" data-feature="tienda-hero" aria-labelledby="tienda-hero-title">
      <div className="tienda-hero__bg" aria-hidden />
      <div className="tienda-hero__inner">
        <p className="tienda-hero__eyebrow">Catálogo</p>
        <h1 id="tienda-hero-title" className="tienda-hero__title">
          Tienda
        </h1>
        <p className="tienda-hero__lede">
          Piezas hechas a mano en crochet, con materiales nobles y mucho color. Filtra por categoría,
          precio o material para encontrar la tuya.
        </p>

        <form className="tienda-hero__search" role="search" aria-label="Buscar en catálogo" onSubmit={onSubmit}>
          <label className="tienda-hero__search-field">
            <span className="sr-only">Buscar</span>
            <input
              type="search"
              name="q"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              placeholder="Buscar en Canelavibes…"
              autoComplete="off"
              enterKeyHint="search"
            />
          </label>
          <button type="submit" className="tienda-hero__search-cta">
            Buscar
          </button>
        </form>

        <p className="tienda-hero__count" aria-live="polite">
          {totalResultados === 1
            ? '1 producto disponible'
            : `${totalResultados} productos disponibles`}
        </p>
      </div>
    </section>
  )
}
