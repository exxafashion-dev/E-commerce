import { useEffect, useState } from 'react'
import { ARCHIVE } from '../data/archive'

export default function Archive() {
  const [view, setView] = useState<{ src: string; caption: string } | null>(null)
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setView(null)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])
  return (
    <div className="archive">
      <h1 className="archive__title">ARCHIVO</h1>
      {ARCHIVE.map((row) => (
        <section key={row.id} className="archive__row">
          <h2>{row.title} <sup>{row.year}</sup></h2>
          <div className="archive__track">
            {row.items.map((it) => (
              <button key={it.src} onClick={() => setView(it)} aria-label={`Ampliar: ${it.caption}`}>
                <img src={it.src} alt={it.caption} loading="lazy" />
              </button>
            ))}
          </div>
        </section>
      ))}
      {view && (
        <div className="lightbox" onClick={() => setView(null)} role="dialog" aria-label={view.caption}>
          <button className="drawer__close" aria-label="Cerrar">×</button>
          <img src={view.src} alt={view.caption} />
          <p>{view.caption}</p>
        </div>
      )}
    </div>
  )
}
