import { Link, useParams } from 'react-router-dom'

const PAGES: Record<string, { title: string; body: string[] }> = {
  'sobre-exxa': { title: 'SOBRE EXXA', body: ['EXXA es ropa de autor: my soul in clothes.', 'Cada pieza nace de ilustraciones propias, serigrafía, desgaste y puntada a la vista. Hecha en Colombia, en tiradas cortas.', 'El pertenecer es en su naturaleza, anomia.'] },
  envios: { title: 'ENVÍOS Y DEVOLUCIONES', body: ['Por definir: transportadora, tarifas y tiempos de entrega.', 'Por definir: política de cambios y devoluciones.'] },
  tallas: { title: 'GUÍA DE TALLAS', body: ['Las piezas de talla única son oversized y calzan para todas las tallas.', 'Las medidas por talla se publicarán aquí.'] },
  contacto: { title: 'CONTACTO', body: ['Por definir: correo y WhatsApp de atención.'] },
  cuenta: { title: 'CUENTA', body: ['El ingreso y el historial de pedidos llegan con la conexión a Supabase Auth (fase 3).'] },
}

export default function Info() {
  const { page = '' } = useParams()
  const d = PAGES[page]
  return (
    <div className="pad narrow">
      <h1>{d ? d.title : 'PÁGINA NO ENCONTRADA'}</h1>
      {d ? d.body.map((t) => <p key={t}>{t}</p>) : <p>La página que buscas no existe.</p>}
      <Link to="/tienda" className="link">Ir a la tienda</Link>
    </div>
  )
}
