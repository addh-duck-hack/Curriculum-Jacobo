import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { FaChevronLeft, FaChevronRight, FaXmark } from 'react-icons/fa6'
import { projects, type Project } from './content'

const filters = [
  { id: 'all', label: 'Todos' },
  { id: 'app', label: 'Apps nativas iOS/Android' },
  { id: 'web', label: 'Diseño web' },
] as const

const describe = (p: Project) =>
  p.kind === 'app' ? `Captura de la app ${p.name}` : `Captura del sitio ${p.name}`

/** Encadra con CSS la zona indicada; el archivo de imagen queda intacto. */
function cropStyles({ width, height, crop = [0, 0, width, height] }: Project) {
  const [x0, y0, x1, y1] = crop
  const w = x1 - x0
  const h = y1 - y0
  return {
    frame: { '--ratio': w / h } as CSSProperties,
    image: {
      width: `${(width / w) * 100}%`,
      height: `${(height / h) * 100}%`,
      left: `${(-x0 / w) * 100}%`,
      top: `${(-y0 / h) * 100}%`,
    },
  }
}

export function Portfolio() {
  const [filter, setFilter] = useState<(typeof filters)[number]['id']>('all')
  const [open, setOpen] = useState<number | null>(null)
  const [edges, setEdges] = useState({ start: true, end: false })
  const rail = useRef<HTMLUListElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const shown = projects.filter((p) => filter === 'all' || p.kind === filter)
  const current = open === null ? null : shown[open]

  function measure() {
    const el = rail.current
    if (!el) return
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
  }

  useEffect(() => {
    rail.current?.scrollTo({ left: 0, behavior: 'instant' })
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [filter])

  useEffect(() => {
    if (open !== null && !dialog.current?.open) dialog.current?.showModal()
  }, [open])

  const scroll = (dir: number) =>
    rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8 })
  const step = (dir: number) =>
    setOpen((i) => (i === null ? i : (i + dir + shown.length) % shown.length))

  return (
    <section className="block" id="portfolio">
      <div className="wrap">
        <h2>Portafolio</h2>
        <p className="lead">Colaboración en diferentes proyectos</p>
        <div className="rail-tools">
          <div className="filters" role="group" aria-label="Filtrar proyectos">
            {filters.map((f) => (
              <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                {f.label}
              </button>
            ))}
          </div>
          <div className="rail-arrows">
            <button className="round" type="button" aria-label="Proyectos anteriores" disabled={edges.start} onClick={() => scroll(-1)}>
              <FaChevronLeft aria-hidden />
            </button>
            <button className="round" type="button" aria-label="Proyectos siguientes" disabled={edges.end} onClick={() => scroll(1)}>
              <FaChevronRight aria-hidden />
            </button>
          </div>
        </div>
      </div>
      <ul className="rail" ref={rail} onScroll={measure}>
        {shown.map((p, i) => {
          const style = cropStyles(p)
          return (
            <li key={p.name} className={`shot shot-${p.kind}`} style={style.frame}>
              <button type="button" onClick={() => setOpen(i)} aria-label={`Ampliar ${p.name}`}>
                <span className="shot-frame">
                  <img src={p.image} alt="" loading="lazy" style={style.image} />
                </span>
                <span className="shot-name">{p.name}</span>
              </button>
            </li>
          )
        })}
      </ul>

      <dialog
        ref={dialog} className="viewer" aria-label="Proyecto ampliado"
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
      >
        {current && (
          <div className="viewer-body">
            <img src={current.image} alt={describe(current)} width={current.width} height={current.height} />
            <div className="viewer-bar">
              <p aria-live="polite">{current.name}</p>
              <button className="round" type="button" aria-label="Proyecto anterior" onClick={() => step(-1)}><FaChevronLeft aria-hidden /></button>
              <button className="round" type="button" aria-label="Proyecto siguiente" onClick={() => step(1)}><FaChevronRight aria-hidden /></button>
              <button className="round" type="button" aria-label="Cerrar" onClick={() => dialog.current?.close()}><FaXmark aria-hidden /></button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
