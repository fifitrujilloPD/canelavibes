import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useCarrito } from '../carrito/CarritoContext'
import { CartIcon } from '../icons/CartIcon'
import { CATEGORIAS } from '../tienda/productosData'
import { formatPrecio } from '../tienda/catalogoUtils'
import '../tienda/tienda.css'
import '../carrito/carrito.css'

const CATEGORIA_LABEL = new Map(CATEGORIAS.map((c) => [c.slug, c.nombre]))

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e1e1e]'

export function CarritoPage() {
  const {
    lineas,
    cantidadTotal,
    subtotalItems,
    descuento,
    total,
    cuponAplicado,
    actualizarCantidad,
    eliminar,
    aplicarCupon,
    quitarCupon,
  } = useCarrito()

  const [cuponInput, setCuponInput] = useState('')
  const [cuponFeedback, setCuponFeedback] = useState<
    { tono: 'ok' | 'error'; texto: string } | null
  >(null)

  useEffect(() => {
    document.title =
      cantidadTotal > 0
        ? `Tu carrito (${cantidadTotal}) · Canela Vibes`
        : 'Tu carrito · Canela Vibes'
  }, [cantidadTotal])

  useEffect(() => {
    if (cantidadTotal === 0) {
      setCuponInput('')
      setCuponFeedback(null)
    }
  }, [cantidadTotal])

  const vacio = lineas.length === 0

  const onAplicarCupon = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const res = aplicarCupon(cuponInput)
    if (res.ok) {
      setCuponFeedback({ tono: 'ok', texto: `Aplicado: ${res.etiqueta}` })
      setCuponInput('')
    } else {
      setCuponFeedback({ tono: 'error', texto: res.error })
    }
  }

  const onQuitarCupon = () => {
    quitarCupon()
    setCuponFeedback(null)
  }

  if (vacio) {
    return (
      <main
        className="carrito-page mx-auto box-border flex min-h-svh w-full min-w-0 max-w-[1280px] flex-col bg-white pb-16 pt-[calc(80px+24px)] sm:pb-20"
        data-feature="carrito-vista"
      >
        <div className="carrito-page__wrap px-4 sm:px-6 lg:px-8">
          <nav className="carrito-page__migas" aria-label="Migas de pan">
            <ol className="carrito-page__migas-list">
              <li className="carrito-page__migas-item">
                <Link to="/" className={`carrito-page__migas-link ${focusRing}`}>
                  Inicio
                </Link>
              </li>
              <li className="carrito-page__migas-sep" aria-hidden>
                /
              </li>
              <li className="carrito-page__migas-item carrito-page__migas-item--current">
                <span aria-current="page">Carrito</span>
              </li>
            </ol>
          </nav>

          <section className="carrito-page__empty" role="status">
            <div className="carrito-page__empty-icon" aria-hidden>
              <CartIcon size={32} />
            </div>
            <h1 className="carrito-page__empty-title">Tu carrito está vacío</h1>
            <p className="carrito-page__empty-text">
              Aún no añadiste ningún producto. Explora la tienda para encontrar algo que te enamore.
            </p>
            <Link to="/tienda" className={`carrito-page__empty-cta ${focusRing}`}>
              Ir a comprar
            </Link>
          </section>
        </div>
      </main>
    )
  }

  return (
    <main
      className="carrito-page mx-auto box-border flex min-h-svh w-full min-w-0 max-w-[1280px] flex-col bg-white pb-16 pt-[calc(80px+24px)] sm:pb-20"
      data-feature="carrito-vista"
    >
      <div className="carrito-page__wrap px-4 sm:px-6 lg:px-8">
        <nav className="carrito-page__migas" aria-label="Migas de pan">
          <ol className="carrito-page__migas-list">
            <li className="carrito-page__migas-item">
              <Link to="/" className={`carrito-page__migas-link ${focusRing}`}>
                Inicio
              </Link>
            </li>
            <li className="carrito-page__migas-sep" aria-hidden>
              /
            </li>
            <li className="carrito-page__migas-item carrito-page__migas-item--current">
              <span aria-current="page">Carrito</span>
            </li>
          </ol>
        </nav>

        <header className="carrito-page__header">
          <h1 className="carrito-page__title">Tu carrito</h1>
          <p className="carrito-page__subtitle" aria-live="polite">
            {cantidadTotal === 1 ? '1 artículo' : `${cantidadTotal} artículos`}
          </p>
        </header>

        <div className="carrito-page__grid">
          <section className="carrito-page__lineas" aria-labelledby="carrito-lineas-heading">
            <h2 id="carrito-lineas-heading" className="sr-only">
              Productos en tu carrito
            </h2>
            <ul className="carrito-lineas" role="list">
              {lineas.map((l) => {
                const categoriaLabel = CATEGORIA_LABEL.get(l.categoria) ?? l.categoria
                const subtotalLinea = l.precio * l.cantidad
                return (
                  <li key={l.productoId} className="carrito-linea" data-feature="carrito-linea">
                    <Link
                      to={`/producto/${l.slug}`}
                      className={`carrito-linea__media ${focusRing}`}
                      aria-label={`Ver ${l.nombre}`}
                    >
                      <img
                        src={l.imagenSrc}
                        alt={l.imagenAlt || l.nombre}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                      />
                    </Link>

                    <div className="carrito-linea__info">
                      <p className="carrito-linea__categoria">{categoriaLabel}</p>
                      <Link
                        to={`/producto/${l.slug}`}
                        className={`carrito-linea__title-link ${focusRing}`}
                      >
                        <h3 className="carrito-linea__title">{l.nombre}</h3>
                      </Link>
                      <p className="carrito-linea__precio-unit">
                        {formatPrecio(l.precio)} <span aria-hidden>·</span>{' '}
                        <span className="carrito-linea__precio-unit-label">precio unitario</span>
                      </p>
                    </div>

                    <div className="carrito-linea__qty" aria-label={`Cantidad de ${l.nombre}`}>
                      <button
                        type="button"
                        className={`carrito-linea__qty-btn ${focusRing}`}
                        onClick={() => actualizarCantidad(l.productoId, l.cantidad - 1)}
                        aria-label={`Quitar una unidad de ${l.nombre}`}
                      >
                        −
                      </button>
                      <span className="carrito-linea__qty-value" aria-live="polite">
                        {l.cantidad}
                      </span>
                      <button
                        type="button"
                        className={`carrito-linea__qty-btn ${focusRing}`}
                        onClick={() => actualizarCantidad(l.productoId, l.cantidad + 1)}
                        aria-label={`Agregar una unidad de ${l.nombre}`}
                      >
                        +
                      </button>
                    </div>

                    <div className="carrito-linea__subtotal">
                      <p
                        className="carrito-linea__subtotal-amount"
                        aria-label={`Subtotal ${formatPrecio(subtotalLinea)}`}
                      >
                        {formatPrecio(subtotalLinea)}
                      </p>
                      <button
                        type="button"
                        className={`carrito-linea__remove ${focusRing}`}
                        onClick={() => eliminar(l.productoId)}
                        aria-label={`Eliminar ${l.nombre} del carrito`}
                      >
                        Eliminar
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>

          <aside className="carrito-page__resumen" aria-labelledby="carrito-resumen-heading">
            <div className="carrito-resumen carrito-resumen--cupon">
              <h2 id="carrito-cupon-heading" className="carrito-resumen__title">
                Cupón de descuento
              </h2>
              {cuponAplicado ? (
                <div className="carrito-resumen__cupon-aplicado" role="status">
                  <div>
                    <p className="carrito-resumen__cupon-codigo">{cuponAplicado.codigo}</p>
                    <p className="carrito-resumen__cupon-etiqueta">{cuponAplicado.etiqueta}</p>
                  </div>
                  <button
                    type="button"
                    className={`carrito-resumen__cupon-quitar ${focusRing}`}
                    onClick={onQuitarCupon}
                  >
                    Quitar cupón
                  </button>
                </div>
              ) : (
                <form
                  className="carrito-resumen__cupon-form"
                  onSubmit={onAplicarCupon}
                  noValidate
                >
                  <label
                    htmlFor="cupon-codigo"
                    className="carrito-resumen__cupon-label"
                  >
                    Código de cupón
                  </label>
                  <div className="carrito-resumen__cupon-row">
                    <input
                      id="cupon-codigo"
                      name="cupon-codigo"
                      type="text"
                      autoComplete="off"
                      inputMode="text"
                      className={`carrito-resumen__cupon-input ${focusRing}`}
                      placeholder="Ej. CANELA10"
                      value={cuponInput}
                      onChange={(e) => {
                        setCuponInput(e.target.value)
                        if (cuponFeedback) setCuponFeedback(null)
                      }}
                      aria-describedby={cuponFeedback ? 'cupon-feedback' : undefined}
                    />
                    <button
                      type="submit"
                      className={`carrito-resumen__cupon-apply ${focusRing}`}
                    >
                      Aplicar
                    </button>
                  </div>
                  {cuponFeedback ? (
                    <p
                      id="cupon-feedback"
                      className={`carrito-resumen__cupon-feedback carrito-resumen__cupon-feedback--${cuponFeedback.tono}`}
                      role={cuponFeedback.tono === 'error' ? 'alert' : 'status'}
                    >
                      {cuponFeedback.texto}
                    </p>
                  ) : null}
                </form>
              )}
            </div>

            <div className="carrito-resumen">
              <h2 id="carrito-resumen-heading" className="carrito-resumen__title">
                Resumen del pedido
              </h2>
              <dl className="carrito-resumen__lista">
                <div className="carrito-resumen__fila">
                  <dt>Subtotal ({cantidadTotal} {cantidadTotal === 1 ? 'artículo' : 'artículos'})</dt>
                  <dd>{formatPrecio(subtotalItems)}</dd>
                </div>
                {descuento > 0 ? (
                  <div className="carrito-resumen__fila carrito-resumen__fila--descuento">
                    <dt>Descuento</dt>
                    <dd>−{formatPrecio(descuento)}</dd>
                  </div>
                ) : null}
                <div className="carrito-resumen__fila carrito-resumen__fila--total">
                  <dt>Total a pagar</dt>
                  <dd>{formatPrecio(total)}</dd>
                </div>
              </dl>
              <p className="carrito-resumen__nota">
                El envío y los impuestos se calculan en el siguiente paso.
              </p>
              <button
                type="button"
                className={`carrito-resumen__pagar ${focusRing}`}
                disabled
                aria-describedby="carrito-pagar-nota"
              >
                Pagar · Próximamente
              </button>
              <p id="carrito-pagar-nota" className="carrito-resumen__pagar-nota">
                Estamos terminando el checkout. Por ahora puedes seguir explorando la tienda.
              </p>
              <Link
                to="/tienda"
                className={`carrito-resumen__seguir ${focusRing}`}
              >
                Seguir comprando
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
