import { Link } from 'react-router-dom'
import { useCart } from '../lib/cart'
import { PRODUCTS } from '../data/products'
import { cop } from '../lib/format'
import ProductImage from './ProductImage'

export default function CartDrawer() {
  const { lines, count, open, setOpen, setQty } = useCart()
  const items = lines.flatMap((l) => {
    const p = PRODUCTS.find((x) => x.id === l.productId)
    return p ? [{ ...l, p }] : []
  })
  const subtotal = items.reduce((s, i) => s + i.p.price * i.qty, 0)
  return (
    <>
      <div className={'scrim' + (open ? ' on' : '')} onClick={() => setOpen(false)} />
      <aside className={'drawer drawer--right' + (open ? ' on' : '')} aria-hidden={!open} aria-label="Bolsa">
        <div className="drawer__head">
          <h2>BOLSA ({count})</h2>
          <button className="drawer__close static" onClick={() => setOpen(false)} aria-label="Cerrar bolsa">×</button>
        </div>
        <div className="cart__items">
          {items.length === 0 && <p className="muted">Tu bolsa está vacía.</p>}
          {items.map(({ p, size, qty }) => (
            <div className="cart__item" key={p.id + size}>
              <ProductImage p={p} className="cart__img" />
              <div>
                <h3>{p.name}</h3>
                <p>{p.color}</p>
                <p>TALLA {size.toUpperCase()}</p>
                <p>{cop(p.price)}</p>
                <div className="qty">
                  <button onClick={() => setQty(p.id, size, qty - 1)} aria-label="Quitar uno">–</button>
                  <span>{qty}</span>
                  <button onClick={() => setQty(p.id, size, Math.min(qty + 1, p.stock))} disabled={qty >= p.stock} aria-label="Agregar uno">+</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {items.length > 0 && (
          <div className="cart__foot">
            <div className="row"><span>SUBTOTAL</span><span>{cop(subtotal)}</span></div>
            <p className="muted">Envío e impuestos se calculan en el checkout.</p>
            <Link to="/checkout" className="btn btn--red" onClick={() => setOpen(false)}>PAGAR</Link>
          </div>
        )}
      </aside>
    </>
  )
}
