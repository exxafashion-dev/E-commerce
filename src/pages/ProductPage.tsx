import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { bySlug } from '../data/products'
import { useCart } from '../lib/cart'
import { cop } from '../lib/format'
import ProductImage from '../components/ProductImage'

export default function ProductPage() {
  const { slug = '' } = useParams()
  const p = bySlug(slug)
  const { add } = useCart()
  const [size, setSize] = useState('')
  const [shot, setShot] = useState(0)
  const [err, setErr] = useState(false)
  if (!p) return <div className="pad"><h1>Pieza no encontrada</h1><Link to="/tienda" className="link">Volver a la tienda</Link></div>
  const soldOut = p.stock <= 0
  const single = p.sizes.length === 1
  const chosen = single ? p.sizes[0] : size

  return (
    <article className="pdp">
      <div className="pdp__txt">
        <h1>{p.name}</h1>
        <p className="pdp__short">{p.short}</p>
        <ul>{p.details.map((d) => <li key={d}>{d}</li>)}</ul>
        <p className="muted">COLOR: {p.color.toUpperCase()}</p>
        <p className="muted">SKU {p.sku}</p>
      </div>
      <div className="pdp__media">
        <ProductImage p={p} index={shot} />
        {p.images.length > 1 && (
          <div className="pdp__thumbs">
            {p.images.map((src, i) => (
              <button key={src} className={i === shot ? 'on' : ''} onClick={() => setShot(i)} aria-label={`Ver foto ${i + 1}`}><img src={src} alt="" /></button>
            ))}
          </div>
        )}
      </div>
      <div className="pdp__buy">
        <p className="pdp__price">{cop(p.price)}</p>
        <div className="sizes" role="radiogroup" aria-label="Talla">
          {p.sizes.map((s) => (
            <button key={s} role="radio" aria-checked={chosen === s} className={chosen === s ? 'on' : ''} disabled={soldOut} onClick={() => { setSize(s); setErr(false) }}>{s.toUpperCase()}</button>
          ))}
        </div>
        {err && <p className="err">Elige una talla.</p>}
        <button
          className={'btn btn--red btn--block'}
          disabled={soldOut}
          onClick={() => (chosen ? add(p, chosen) : setErr(true))}
        >
          {soldOut ? 'AGOTADO' : `AGREGAR A LA BOLSA — ${cop(p.price)}`}
        </button>
        {!p.hasPhoto && <p className="muted small">Las fotos de esta pieza llegan pronto.</p>}
      </div>
    </article>
  )
}
