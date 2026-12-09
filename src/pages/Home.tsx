import { Link } from 'react-router-dom'
import { PRODUCTS } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const featured = PRODUCTS.slice(0, 4)
  return (
    <>
      {/* Portada partida en dos, a pantalla completa (estructura de ERD) con identidad EXXA */}
      <section className="hero">
        <Link to="/tienda/hoodies" className="hero__panel hero__panel--photo">
          <img src="/img/nadie-tee-negra.webp" alt="Camiseta negra Nadie sale ileso del cariño" />
          <span className="hero__cta">NADIE SALE ILESO DEL CARIÑO →</span>
        </Link>
        <Link to="/tienda" className="hero__panel hero__panel--black">
          <img src="/img/logo-rojo.webp" alt="EXXA" className="hero__logo" />
          <img src="/img/wordmark-blanco.webp" alt="" className="hero__word" />
          <p>my soul in clothes</p>
          <span className="hero__cta">VER TIENDA →</span>
        </Link>
      </section>

      <section className="strip" aria-label="Lema">
        <span>El pertenecer es en su naturaleza, anomia.</span>
        <span>El pertenecer es en su naturaleza, anomia.</span>
        <span>El pertenecer es en su naturaleza, anomia.</span>
      </section>

      <section className="section">
        <div className="section__head">
          <h2>NUEVO</h2>
          <Link to="/tienda" className="link">VER TODO</Link>
        </div>
        <div className="grid">{featured.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>

      <section className="feature">
        <div className="feature__img"><img src="/img/art-osito.webp" alt="Osito remendado" loading="lazy" /></div>
        <div className="feature__txt">
          <h2>NADIE SALE<br />ILESO DEL<br />CARIÑO</h2>
          <p>Desgastes, deshilachados y puntadas a la vista. Cada pieza lleva el cuidado y la herida del cariño.</p>
          <Link to="/archivo" className="btn">ENTRAR AL ARCHIVO</Link>
        </div>
      </section>

      <section className="stickers" aria-hidden="true">
        {[1, 2, 3, 4].map((n) => <img key={n} src={`/img/sticker-${n}.webp`} alt="" loading="lazy" />)}
      </section>
    </>
  )
}
