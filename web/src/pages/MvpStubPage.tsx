import { Link } from 'react-router-dom'

type MvpStubPageProps = {
  title: string
  description?: string
}

/** Placeholder MVP hasta existan tienda, carrito y contacto reales (`tasks/task-home-navbar.md`). */
export function MvpStubPage({ title, description = 'Estamos preparando esta sección.' }: MvpStubPageProps) {
  return (
    <main className="mx-auto box-border flex min-h-svh w-full min-w-0 max-w-[1920px] flex-col bg-white px-4 pb-16 pt-20 sm:px-6 sm:pt-24 lg:px-8">
      <h1 className="m-0 text-2xl font-semibold text-[#2b2c36] [font-family:var(--font-serif)] sm:text-3xl">
        {title}
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-[#5a6271] [font-family:var(--font-sans)]">
        {description}
      </p>
      <p className="mt-6 text-sm text-[#8a919b] [font-family:var(--font-sans)]">
        <Link
          to="/"
          className="font-medium text-[#5a6271] underline-offset-2 hover:text-[#1e1e1e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e1e1e]"
        >
          Volver al inicio
        </Link>
      </p>
    </main>
  )
}
