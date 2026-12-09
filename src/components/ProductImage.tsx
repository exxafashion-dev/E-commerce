import type { Product } from '../data/products'

/** Foto real si existe; si no, el arte de marca sobre un fondo de la identidad (marcado "foto próximamente"). */
export default function ProductImage({ p, className = '', index = 0 }: { p: Product; className?: string; index?: number }) {
  if (p.hasPhoto) return <img className={className} src={p.images[index] ?? p.images[0]} alt={p.name} loading="lazy" />
  return (
    <div className={'placeholder ' + className} role="img" aria-label={p.name + ' (foto próximamente)'}>
      <img src={p.art} alt="" loading="lazy" />
      <span>FOTO PRÓXIMAMENTE</span>
    </div>
  )
}
