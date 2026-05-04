import './homeFrase.css'
import { FraseMediaChip } from './FraseMediaChip'
import { FRASE_CHIP_IMAGES } from './fraseMedia'

/** Escala tipográfica para mantener cada fila en una sola línea horizontal desde `lg`. */
const phraseDisplay =
  'text-center font-semibold [font-family:var(--font-sans)] text-[24px] leading-[26.4px] tracking-[-1.2px] sm:text-[28px] sm:leading-[30.8px] sm:tracking-[-1.4px] md:text-[36px] md:leading-[39.6px] md:tracking-[-1.8px] lg:text-[48px] lg:leading-[52.8px] lg:tracking-[-2.4px] xl:text-[64px] xl:leading-[70.4px] xl:tracking-[-3.2px]'

const phraseRow =
  'flex min-h-0 flex-col items-center justify-center gap-3 sm:gap-4 lg:flex-row lg:flex-nowrap lg:justify-center lg:gap-[11.4px]'

export function HomeFrase() {
  return (
    <section
      className="home-frase box-border w-full min-w-0 max-w-full overflow-x-clip rounded-[16px] bg-white px-3 py-0 [color:var(--frase-text)] sm:px-6 lg:px-0"
      data-feature="home-frase"
      aria-label="Manifiesto de marca"
    >
      <div className="home-frase-pad box-border min-w-0 max-w-full px-2 py-[clamp(2.5rem,8vw,140px)] sm:px-3 md:px-[32px] md:py-[clamp(4rem,12vw,140px)]">
        <div className="mx-auto flex w-full min-w-0 max-w-full flex-col items-stretch gap-4">
          {/* Línea 1: Ideas audaces · foto -8° · Variedad de materiale */}
          <div className={phraseRow}>
            <span className={`${phraseDisplay} text-[var(--frase-text)]`}>Ideas audaces</span>
            <FraseMediaChip src={FRASE_CHIP_IMAGES.line1} rotationDeg={-8} corners="bl-tr" />
            <span className={`${phraseDisplay} text-[var(--frase-muted)]`}>Variedad de materiale</span>
          </div>

          {/* Línea 2: foto +8° · Precisión en cada punto */}
          <div className={phraseRow}>
            <FraseMediaChip src={FRASE_CHIP_IMAGES.line2} rotationDeg={8} corners="br-tl" />
            <span className={`${phraseDisplay} text-[var(--frase-text)]`}>Precisión en cada punto</span>
          </div>

          {/* Línea 3: Diseño sin · foto -8° · limite. */}
          <div className={phraseRow}>
            <span className={`${phraseDisplay} text-[var(--frase-muted)]`}>Diseño sin</span>
            <FraseMediaChip src={FRASE_CHIP_IMAGES.line3} rotationDeg={-8} corners="bl-tr" />
            <span className={`${phraseDisplay} text-[var(--frase-text)]`}>limite.</span>
          </div>
        </div>
      </div>

      <div className="h-px w-full shrink-0 bg-[var(--frase-rule)]" aria-hidden />
    </section>
  )
}
