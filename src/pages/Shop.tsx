import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { CATEGORIES, PRODUCTS } from '../data/products'
import ProductCard from '../components/ProductCard'

type Sort = 'nuevo' | 'precio-asc' | 'precio-desc'

export default function Shop() {
  const { cat = 'todo' } = useParams()
  const [open, setOpen] = useState(false)
  const [sort, setSort] = useState<Sort>('nuevo')
  const [onlyAvail, setOnlyAvail] = useState(false)
  const [size, setSize] = useState('')
  const category = CATEGORIES.find((c) => c.slug === cat) ?? CATEGORIES[0]

  const sizes = useMemo(() => [...new Set(PRODUCTS.flatMap((p) => p.sizes))], [])
  const list = useMemo(() => {
    let l = PRODUCTS.filter((p) => category.slug === 'todo' || p.category === category.slug)
    if (onlyAvail) l = l.filter((p) => p.stock > 0)
    if (size) l = l.filter((p) => p.sizes.includes(size))
    if (sort === 'precio-asc') l = [...l].sort((a, b) => a.price - b.price)
    if (sort === 'precio-desc') l = [...l].sort((a, b) => b.price - a.price)
    return l
  }, [category, onlyAvail, size, sort])

  return (
    <div className={'shop' + (open ? ' shop--filters' : '')}>
      <aside className="filters" aria-hidden={!open}>
        <h2>FILTROS</h2>
        <h4>ORDENAR POR</h4>
        {([['nuevo', 'Más recientes'], ['precio-desc', 'Precio: mayor a menor'], ['precio-asc', 'Precio: menor a mayor']] as const).map(([v, t]) => (
          <label key={v} className="radio"><input type="radio" name="sort" checked={sort === v} onChange={() => setSort(v)} /><i />{t}</label>
        ))}
        <h4>TALLA</h4>
        <div className="chips">
          <button className={!size ? 'on' : ''} onClick={() => setSize('')}>Todas</button>
          {sizes.map((s) => <button key={s} className={size === s ? 'on' : ''} onClick={() => setSize(s)}>{s}</button>)}
        </div>
        <label className="radio"><input type="checkbox" checked={onlyAvail} onChange={(e) => setOnlyAvail(e.target.checked)} /><i />Solo disponibles</label>
      </aside>
      <section className="shop__main">
        <div className="shop__head">
          <h1>TIENDA <span>›</span> {category.name.toUpperCase()}</h1>
          <button className="btn btn--grey" onClick={() => setOpen(!open)}>{open ? 'CERRAR FILTROS' : 'FILTROS'}</button>
        </div>
        {list.length === 0 ? <p className="muted pad">No hay piezas con esos filtros.</p> : <div className="grid">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>}
      </section>
    </div>
  )
}
