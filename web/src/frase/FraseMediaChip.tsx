export type FraseChipCorners = 'bl-tr' | 'br-tl'

type FraseMediaChipProps = {
  src: string
  /** Grados; el bloque respeta `prefers-reduced-motion` en CSS. */
  rotationDeg: -8 | 8
  corners: FraseChipCorners
}

const cornerClass: Record<FraseChipCorners, string> = {
  'bl-tr': 'rounded-bl-[16px] rounded-tr-[16px] rounded-tl-none rounded-br-none',
  'br-tl': 'rounded-br-[16px] rounded-tl-[16px] rounded-tr-none rounded-bl-none',
}

export function FraseMediaChip({ src, rotationDeg, corners }: FraseMediaChipProps) {
  const rotateClass = rotationDeg === -8 ? 'frase-chip--rotate-neg' : 'frase-chip--rotate-pos'

  return (
    <div className="frase-chip-slot flex shrink-0 items-center justify-center">
      <div className={`frase-chip-rotate ${rotateClass}`}>
        <div
          className={`frase-chip-frame h-[50px] w-[89px] shrink-0 overflow-hidden border-2 border-[#3b3c48] sm:h-[56px] sm:w-[100px] lg:h-[65px] lg:w-[116px] xl:h-[74px] xl:w-[132px] ${cornerClass[corners]}`}
        >
          <img
            src={src}
            alt=""
            role="presentation"
            draggable={false}
            className="size-full object-cover"
            decoding="async"
          />
        </div>
      </div>
    </div>
  )
}
