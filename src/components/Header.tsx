import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../lib/cart'
import { CATEGORIES } from '../data/products'

export default function Header({ onMenu, onSearch, overHero }: { onMenu: () => void; onSearch: () => void; overHero: boolean }) {
  const { count, setOpen } = useCart()
  return (
    <header className={'header' + (overHero ? ' header--hero' : '')}>
      <div className="announce">ENVÍOS A TODA COLOMBIA · HECHO EN COLOMBIA · PIEZAS DE TIRADA CORTA</div>
      <div className="header__bar">
        <div className="header__left">
          <button className="icon-btn" aria-label="Abrir menú" onClick={onMenu}>
            <span className="burger" />
          </button>
          <button className="txt-btn" onClick={onSearch}>BUSCAR</button>
        </div>
        <Link to="/" className="header__logo" aria-label="EXXA — inicio">
          <img src="/img/logo-blanco.webp" alt="EXXA" className="logo-img logo-img--white" />
          <img src="/img/logo-negro.webp" alt="" className="logo-img logo-img--black" />
        </Link>
        <div className="header__right">
          <Link to="/info/cuenta" className="txt-btn">CUENTA</Link>
          <button className="txt-btn" onClick={() => setOpen(true)}>BOLSA ({count})</button>
        </div>
      </div>
      {!overHero && (
        <nav className="rail" aria-label="Categorías">
          {CATEGORIES.map((c) => (
            <NavLink key={c.slug} to={c.slug === 'todo' ? '/tienda' : `/tienda/${c.slug}`} end className={({ isActive }) => (isActive ? 'active' : '')}>
              {c.name}
            </NavLink>
          ))}
          <NavLink to="/archivo">Archivo</NavLink>
        </nav>
      )}
    </header>
  )
}
