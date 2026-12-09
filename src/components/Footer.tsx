import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  const [done, setDone] = useState(false)
  return (
    <footer className="footer">
      <div className="footer__news">
        <h3>my soul in clothes</h3>
        <p>Entérate primero de cada drop.</p>
        {done ? (
          <p className="ok">Gracias. (Demo: el correo aún no se guarda — se conectará a Supabase.)</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setDone(true) }}>
            <input type="email" required placeholder="TU CORREO" aria-label="Correo" />
            <button className="btn">SUSCRIBIRME</button>
          </form>
        )}
      </div>
      <div className="footer__cols">
        <div><h4>Tienda</h4><Link to="/tienda">Todo</Link><Link to="/archivo">Archivo</Link></div>
        <div><h4>Ayuda</h4><Link to="/info/envios">Envíos y devoluciones</Link><Link to="/info/tallas">Guía de tallas</Link><Link to="/info/contacto">Contacto</Link></div>
        <div><h4>EXXA</h4><Link to="/info/sobre-exxa">Sobre EXXA</Link><span>@exxa_____</span></div>
      </div>
      <img src="/img/wordmark-blanco.webp" alt="EXXA" className="footer__mark" />
      <p className="footer__legal">© {new Date().getFullYear()} EXXA · Hecho en Colombia · Precios en COP</p>
    </footer>
  )
}
