import { Link } from 'react-router-dom'
import { CATEGORIES } from '../data/products'

export default function MenuDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      <div className={'scrim' + (open ? ' on' : '')} onClick={onClose} />
      <aside className={'drawer drawer--left drawer--dark' + (open ? ' on' : '')} aria-hidden={!open}>
        <button className="drawer__close" onClick={onClose} aria-label="Cerrar menú">×</button>
        <nav className="bigmenu">
          <Link to="/tienda">Tienda</Link>
          {CATEGORIES.filter((c) => c.slug !== 'todo').map((c) => (
            <Link key={c.slug} to={`/tienda/${c.slug}`} className="bigmenu__sub">{c.name}</Link>
          ))}
          <Link to="/archivo">Archivo</Link>
          <Link to="/info/sobre-exxa">Sobre EXXA</Link>
          <Link to="/info/envios">Envíos y devoluciones</Link>
          <Link to="/info/contacto">Contacto</Link>
        </nav>
        <img src="/img/ornamento.webp" alt="" className="drawer__orn" />
      </aside>
    </>
  )
}
