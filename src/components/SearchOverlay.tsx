import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTS } from '../data/products'
import { cop } from '../lib/format'

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('')
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (open) setTimeout(() => ref.current?.focus(), 50)
    else setQ('')
  }, [open])
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])

  const term = q.trim().toLowerCase()
  const res = term ? PRODUCTS.filter((p) => (p.name + ' ' + p.category + ' ' + p.color + ' ' + p.collection).toLowerCase().includes(term)) : []
  return (
    <div className={'search' + (open ? ' on' : '')} aria-hidden={!open}>
      <button className="drawer__close" onClick={onClose} aria-label="Cerrar búsqueda">×</button>
      <input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder="BUSCAR…" aria-label="Buscar productos" />
      <ul>
        {res.map((p) => (
          <li key={p.id}>
            <Link to={`/producto/${p.slug}`}>
              <span>{p.name}</span>
              <span>{cop(p.price)}</span>
            </Link>
          </li>
        ))}
        {term && res.length === 0 && <li className="muted">Sin resultados para “{q}”.</li>}
      </ul>
    </div>
  )
}
