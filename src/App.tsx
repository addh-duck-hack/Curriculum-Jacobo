import { useEffect, useState } from 'react'
import {
  FaAndroid, FaApple, FaArrowDown, FaBriefcase, FaFacebookF, FaImages, FaInstagram,
  FaLaptop, FaLaptopCode, FaLinkedinIn, FaQuoteLeft, FaUser, FaWhatsapp, FaYoutube,
} from 'react-icons/fa6'
import portrait from './assets/retrato.webp'
import working from './assets/trabajando.webp'
import {
  contact, jobs, projects, reviews, sections, services, skills, yearsOfExperience,
  type Job, type SectionId,
} from './content'
import { Portfolio } from './Portfolio'

const years = yearsOfExperience()

const tabIcons: Record<SectionId, typeof FaUser> = {
  about: FaUser,
  service: FaLaptopCode,
  experience: FaBriefcase,
  portfolio: FaImages,
  review: FaQuoteLeft,
}
const serviceIcons = { ios: FaApple, android: FaAndroid, web: FaLaptop, consulting: FaLaptopCode }

const social = [
  { name: 'Facebook', href: 'https://www.facebook.com/jacobobeat', Icon: FaFacebookF },
  { name: 'YouTube', href: 'https://www.youtube.com/channel/UC5gLHczyBl3ANdKk2x-mwYw', Icon: FaYoutube },
  { name: 'Instagram', href: 'https://www.instagram.com/jaco.beat/', Icon: FaInstagram },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/adrian-jacobo-3323171b2/', Icon: FaLinkedinIn },
]

const external = { target: '_blank', rel: 'noopener noreferrer' }

/** Sección que cruza el tercio superior de la pantalla. */
function useActiveSection() {
  const [active, setActive] = useState<string>('home')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-33% 0px -66% 0px' },
    )
    document.querySelectorAll('section[id], footer[id]').forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])
  return active
}

function DownloadButton({ children }: { children: string }) {
  return (
    <a className="button" href={contact.cv} download="cv-AdrianNov2026.pdf">
      <FaArrowDown aria-hidden /> {children}
    </a>
  )
}

function Header({ active }: { active: string }) {
  return (
    <header className="topbar">
      <div className="wrap topbar-row">
        <a className="brand" href="#home">
          <svg viewBox="0 0 64 64" width="34" height="34" aria-hidden>
            <rect className="brand-tile" width="64" height="64" rx="15" />
            <path className="brand-letters" d="M11 45 21.500 19h5L37 45h-6l-2-5.500H19L17 45zm9.700-10.300h6.600L24 25.500zM36 40.500l4-3.600c1 1.900 2.300 2.900 4 2.900 2.300 0 3.500-1.400 3.500-4.300V19h5.700v16.700c0 6.300-3.500 9.700-9 9.700-3.700 0-6.500-1.700-8.200-4.900z" />
          </svg>
          Adrián Jacobo
        </a>
        <nav className="toplinks" aria-label="Principal">
          <a href="#home" aria-current={active === 'home' ? 'true' : undefined}>Inicio</a>
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>{s.label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}

/** Navegación inferior en móvil, como la barra de pestañas de una app. */
function TabBar({ active }: { active: string }) {
  return (
    <nav className="tabbar" aria-label="Secciones">
      {sections.map((s) => {
        const Icon = tabIcons[s.id]
        return (
          <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>
            <Icon aria-hidden />
            {s.short}
          </a>
        )
      })}
    </nav>
  )
}

function Hero() {
  const facts = [
    ['Experiencia', `${years} años`],
    ['Especialidad', 'iOS y Swift'],
    ['Puesto actual', 'Líder iOS, Wallia'],
    ['Portafolio', `${projects.length} proyectos`],
    ['Ubicación', 'Hidalgo, México'],
  ]
  return (
    <section className="hero" id="home">
      <div className="wrap">
        <div className="hero-main">
          <div className="hero-icon">
            <img src={portrait} alt="Retrato de Adrián Jacobo" width="900" height="1186" fetchPriority="high" />
          </div>
          <div className="hero-text">
            <h1>Adrián Jacobo</h1>
            <p className="hero-role">Desarrollador iOS y líder técnico</p>
            <p className="hero-more">Desarrollador de aplicaciones, diseñador web y desarrollador web.</p>
            <div className="actions">
              <DownloadButton>Currículum en PDF</DownloadButton>
              <a className="button button-quiet" href={contact.whatsapp} {...external}>
                <FaWhatsapp aria-hidden /> Contáctame
              </a>
            </div>
          </div>
        </div>
        <dl className="facts">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="wrap block about" id="about">
      <div className="about-text">
        <h2>Acerca de mí</h2>
        <p className="lead">{years} años de experiencia</p>
        <p>
          ¡Hola! Soy un apasionado Ingeniero en Sistemas egresado del Instituto Tecnológico de Pachuca, con más
          de {years} años de experiencia destacada en el campo de tecnologías de desarrollo. Mi trayectoria
          profesional ha estado centrada en la creación de soluciones innovadoras para la administración de seguros
          a través de aplicaciones móviles.
        </p>
        <p>
          Durante mi carrera, he evolucionado desde el desarrollo de aplicaciones multiplataforma para iOS y Android
          hasta convertirme en un experto en el diseño y desarrollo de aplicaciones nativas para iOS. Mi enfoque se
          centra en proporcionar experiencias de usuario excepcionales, combinando habilidades técnicas sólidas con
          una visión creativa.
        </p>
      </div>
      <img
        className="about-photo" src={working} width="800" height="1000" loading="lazy"
        alt="Adrián trabajando en su computadora portátil en una terraza"
      />
      <div className="skills">
        <h3>Habilidades, de mayor a menor dominio</h3>
        <ol>
          {skills.map(({ name, detail }) => (
            <li key={name}><div><strong>{name}</strong><span>{detail}</span></div></li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="wrap block" id="service">
      <h2>Lo que hago</h2>
      <p className="lead">Servicios de calidad impresionantes</p>
      <ul className="services">
        {services.map(({ icon, title, text }) => {
          const Icon = serviceIcons[icon]
          return (
            <li key={title}>
              <span className="service-icon"><Icon aria-hidden /></span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const VISIBLE_NOTES = 5

function JobEntry({ job, index }: { job: Job; index: number }) {
  const [open, setOpen] = useState(false)
  const hidden = job.notes.length - VISIBLE_NOTES
  const notes = open ? job.notes : job.notes.slice(0, VISIBLE_NOTES)
  const listId = `puesto-${index}`
  return (
    <li className="job">
      <div className="job-when">
        <p className="job-period">{job.period}</p>
        {job.current && <p className="job-current">Versión actual</p>}
      </div>
      <div>
        <h3>{job.role}</h3>
        <p className="job-place">{job.company}, {job.place}</p>
        <ul className="job-notes" id={listId}>
          {notes.map((note) =>
            typeof note === 'string'
              ? <li key={note}>{note}</li>
              : <li key={note[0]}><strong>{note[0]}:</strong> {note[1]}</li>,
          )}
        </ul>
        {hidden > 0 && (
          <button
            className="more" type="button" aria-expanded={open} aria-controls={listId}
            aria-label={open ? `Mostrar menos de ${job.role}, ${job.company}` : `Mostrar ${hidden} más de ${job.role}, ${job.company}`}
            onClick={() => setOpen(!open)}
          >
            {open ? 'Mostrar menos' : `Mostrar ${hidden} más`}
          </button>
        )}
      </div>
    </li>
  )
}

function Experience() {
  return (
    <section className="wrap block" id="experience">
      <h2>Experiencia laboral</h2>
      <p className="lead">Mi historial de versiones</p>
      <ol className="jobs">
        {jobs.map((job, i) => <JobEntry key={job.period + job.company} job={job} index={i} />)}
      </ol>
    </section>
  )
}

function Reviews() {
  return (
    <section className="wrap block" id="review">
      <h2>Reseñas</h2>
      <p className="lead">De quienes han trabajado conmigo</p>
      <div className="reviews">
        {reviews.map((r) => (
          <figure key={r.name}>
            <blockquote>{r.text.map((p) => <p key={p}>{p}</p>)}</blockquote>
            <figcaption>
              <img src={r.photo} alt="" width="56" height="56" loading="lazy" />
              <span><strong>{r.name}</strong>{r.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="wrap footer-grid">
        <div>
          <h2>Adrián Cabrera Jacobo</h2>
          <div className="actions">
            <DownloadButton>Currículum en PDF</DownloadButton>
          </div>
        </div>
        <dl className="info">
          <div><dt>Teléfono</dt><dd><a href={contact.phone.href}>{contact.phone.label}</a></dd></div>
          <div><dt>Correo</dt><dd><a href={contact.email.href}>{contact.email.label}</a></dd></div>
          <div><dt>Ubicación</dt><dd>{contact.address}</dd></div>
          <div>
            <dt>Redes</dt>
            <dd className="social">
              {social.map(({ name, href, Icon }) => (
                <a key={name} href={href} aria-label={name} {...external}><Icon aria-hidden /></a>
              ))}
            </dd>
          </div>
        </dl>
        <p className="legal">
          Designed By © <a href="https://duck-hack.cloud" {...external}>Duck Hack</a>. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}

export function App() {
  const active = useActiveSection()
  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <Header active={active} />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <About />
        <Services />
        <Experience />
        <Portfolio />
        <Reviews />
      </main>
      <Footer />
      <TabBar active={active} />
    </>
  )
}
