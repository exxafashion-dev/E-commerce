import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTS } from '../data/products'
import { useCart } from '../lib/cart'
import { cop } from '../lib/format'

// TODO(fase 4): el envío, el pedido y el pago se hacen en Supabase Edge Functions + pasarela (pendiente de definir).
const SHIPPING_FLAT = 0 // tarifa por definir

export default function Checkout() {
  const { lines, clear } = useCart()
  const [done, setDone] = useState<string | null>(null)
  const items = lines.flatMap((l) => {
    const p = PRODUCTS.find((x) => x.id === l.productId)
    return p ? [{ ...l, p }] : []
  })
  const subtotal = items.reduce((s, i) => s + i.p.price * i.qty, 0)

  if (done) {
    return (
      <div className="pad narrow">
        <h1>GRACIAS</h1>
        <p>Pedido de prueba <b>{done}</b> registrado.</p>
        <p className="notice">MODO DEMO: no se cobró nada ni se guardó el pedido. El pago real se activa cuando se defina la pasarela.</p>
        <Link to="/tienda" className="btn">SEGUIR VIENDO</Link>
      </div>
    )
  }
  if (items.length === 0) return <div className="pad narrow"><h1>Tu bolsa está vacía</h1><Link to="/tienda" className="link">Ir a la tienda</Link></div>

  return (
    <form
      className="checkout"
      onSubmit={(e) => {
        e.preventDefault()
        setDone('EXXA-' + Math.floor(1000 + Math.random() * 9000))
        clear()
      }}
    >
      <div className="checkout__form">
        <h1>CHECKOUT</h1>
        <h4>CONTACTO</h4>
        <input required type="email" name="email" placeholder="Correo" autoComplete="email" />
        <input required name="phone" placeholder="Celular" autoComplete="tel" />
        <h4>ENVÍO</h4>
        <input required name="name" placeholder="Nombre y apellido" autoComplete="name" />
        <input required name="address" placeholder="Dirección" autoComplete="street-address" />
        <div className="two">
          <input required name="city" placeholder="Ciudad" autoComplete="address-level2" />
          <input required name="dept" placeholder="Departamento" autoComplete="address-level1" />
        </div>
        <h4>PAGO</h4>
        <p className="notice">La pasarela de pago (COP) aún no está configurada. Por ahora el botón solo simula el pedido.</p>
        <button className="btn btn--red btn--block">CONFIRMAR PEDIDO (DEMO)</button>
      </div>
      <aside className="checkout__sum">
        {items.map(({ p, size, qty }) => (
          <div className="row" key={p.id + size}><span>{qty}× {p.name} · {size}</span><span>{cop(p.price * qty)}</span></div>
        ))}
        <div className="row"><span>ENVÍO</span><span>{SHIPPING_FLAT ? cop(SHIPPING_FLAT) : 'POR DEFINIR'}</span></div>
        <div className="row total"><span>TOTAL</span><span>{cop(subtotal + SHIPPING_FLAT)}</span></div>
      </aside>
    </form>
  )
}
