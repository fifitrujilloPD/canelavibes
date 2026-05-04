export type HeroSlide = {
  src: string
  alt: string
  /** Si es `video`, `src` apunta a un MP4 (muted, loop, playsInline). */
  media?: 'image' | 'video'
}
