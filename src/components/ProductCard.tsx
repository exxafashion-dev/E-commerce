import { Link } from 'react-router-dom'
import type { Product } from '../data/products'
import { cop } from '../lib/format'
import ProductImage from './ProductImage'

export default function ProductCard({ p }: { p: Product }) {
  const soldOut = p.stock <= 0
  return (
    <Link to={`/producto/${p.slug}`} className="card">
      <div className="card__media">
        <ProductImage p={p} />
        {p.hasPhoto && p.images[1] && <img className="card__alt" src={p.images[1]} alt="" loading="lazy" />}
      </div>
      <div className="card__info">
        <h3>{p.name}</h3>
        <p>{soldOut ? 'AGOTADO' : cop(p.price)}</p>
        <p className="muted">{p.color}</p>
      </div>
    </Link>
  )
}
