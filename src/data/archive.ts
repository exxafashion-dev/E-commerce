export type ArchiveRow = { id: string; title: string; year: string; items: { src: string; caption: string }[] }

const i = (f: string) => `/img/${f}`

export const ARCHIVE: ArchiveRow[] = [
  {
    id: 'nadie', title: 'Nadie sale ileso del cariño', year: '2025',
    items: [
      { src: i('nadie-tee-negra.webp'), caption: 'Camiseta negra — frente' },
      { src: i('nadie-tee-negra-back.webp'), caption: 'Camiseta negra — espalda' },
      { src: i('nadie-tee-crudo.webp'), caption: 'Camiseta cruda — frente' },
      { src: i('nadie-tee-crudo-back.webp'), caption: 'Camiseta cruda — espalda' },
      { src: i('nadie-tank-crudo.webp'), caption: 'Camisilla cruda — frente' },
      { src: i('nadie-tank-crudo-back.webp'), caption: 'Camisilla cruda — espalda' },
      { src: i('hoodie-front.webp'), caption: 'Hoodie Cariño — frente' },
      { src: i('hoodie-back.webp'), caption: 'Hoodie Cariño — espalda' },
      { src: i('art-nadie.webp'), caption: 'Ilustración original' },
    ],
  },
  {
    id: 'vertigo', title: 'Vértigo', year: '2026',
    items: [
      { src: i('art-vertigo.webp'), caption: 'Afiche Vértigo' },
      { src: i('falda-front.webp'), caption: 'Falda Calambur' },
    ],
  },
  {
    id: 'enamorado', title: 'Delito enamorado', year: '2026',
    items: [{ src: i('art-enamorado.webp'), caption: 'Pasión Provincial de Colombia — Delito: Enamorado' }],
  },
  {
    id: 'anomia', title: 'Anomia', year: '2025–2026',
    items: [
      { src: i('poster-mysoul.webp'), caption: 'my soul in clothes' },
      { src: i('art-anomia.webp'), caption: 'Anomia' },
      { src: i('marquilla.webp'), caption: 'Marquilla EXXA' },
      { src: i('sticker-1.webp'), caption: 'Sticker 1' },
      { src: i('sticker-2.webp'), caption: 'Sticker 2' },
      { src: i('sticker-3.webp'), caption: 'Sticker 3' },
      { src: i('sticker-4.webp'), caption: 'Sticker 4' },
    ],
  },
]
