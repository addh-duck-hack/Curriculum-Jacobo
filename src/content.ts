import sicas from './assets/proyecto-sicas.webp'
import miseguros from './assets/proyecto-miseguros.webp'
import latitud from './assets/proyecto-latitud.webp'
import appBt from './assets/proyecto-app-bt.webp'
import romaga from './assets/proyecto-romaga.webp'
import peajesmx from './assets/proyecto-peajesmx.webp'
import textual from './assets/proyecto-textual.webp'
import baz from './assets/proyecto-baz.webp'
import petco from './assets/proyecto-petco.webp'
import taf from './assets/proyecto-taf.webp'
import tommy from './assets/proyecto-tommy.webp'
import calvinKlein from './assets/proyecto-calvin-klein.webp'
import guess from './assets/proyecto-guess.webp'
import coppel from './assets/proyecto-coppel.webp'
import maximiliano from './assets/maximiliano-ovando.webp'
import manuel from './assets/latitud-megalopolis.webp'

/** Años completos desde febrero de 2018, inicio del primer empleo. */
export function yearsOfExperience(now = new Date()) {
  return now.getFullYear() - 2018 - (now.getMonth() < 1 ? 1 : 0)
}

export const contact = {
  cv: '/resources/cv-AdrianNov2026.pdf',
  whatsapp: 'https://api.whatsapp.com/send?phone=527717742823',
  phone: { label: '+52 771 774 2823', href: 'tel:+527717742823' },
  email: { label: 'a.jacobo@duck-hack.com', href: 'mailto:a.jacobo@duck-hack.com' },
  address: 'Zempoala, CP 43845, Hidalgo, México',
}

export const sections = [
  { id: 'about', label: 'Acerca de mí', short: 'Acerca' },
  { id: 'service', label: 'Servicios', short: 'Servicios' },
  { id: 'experience', label: 'Experiencia', short: 'Experiencia' },
  { id: 'portfolio', label: 'Portafolio', short: 'Portafolio' },
  { id: 'review', label: 'Reseñas', short: 'Reseñas' },
] as const

export type SectionId = (typeof sections)[number]['id']

/** De mayor a menor dominio. */
export const skills = [
  { name: 'iOS', detail: 'Swift 5 y SwiftUI' },
  { name: 'Android', detail: 'Java y Kotlin' },
  { name: 'Web', detail: 'HTML, CSS y JavaScript' },
  { name: 'Apps híbridas', detail: 'React Native y Expo' },
  { name: 'Administración de servidores', detail: 'VPS, Docker y nginx' },
  { name: 'Backend', detail: 'Java, Python y Node.js' },
  { name: 'Bases de datos', detail: 'MongoDB, PostgreSQL, MariaDB y Redis' },
]

export const services = [
  {
    icon: 'ios',
    title: 'Desarrollo nativo para iOS',
    text: 'Experiencia para crear soluciones robustas y eficientes que aprovechan al máximo el ecosistema de Apple.',
  },
  {
    icon: 'android',
    title: 'Desarrollo nativo para Android',
    text: 'Creación de aplicaciones coherentes y de calidad, con funciones básicas y avanzadas según las necesidades del cliente.',
  },
  {
    icon: 'web',
    title: 'Diseño web',
    text: 'Crear interfaces intuitivas y atractivas que mejoren la satisfacción del usuario y generen resultados positivos.',
  },
  {
    icon: 'consulting',
    title: 'Consultoría técnica',
    text: 'Asesoramiento estratégico y consultoría técnica para proyectos de desarrollo de aplicaciones, garantizando decisiones sólidas y eficaces, con la experiencia del trabajo en equipo y el marco SCRUM.',
  },
] as const

export interface Job {
  period: string
  current?: boolean
  role: string
  company: string
  place: string
  /** Cada punto puede llevar un título: [título, texto]. */
  notes: (string | [string, string])[]
}

export const jobs: Job[] = [
  {
    period: '2026 - Presente',
    current: true,
    role: 'Líder de desarrollo iOS',
    company: 'Wallia',
    place: 'CDMX, México',
    notes: [
      ['Liderazgo técnico y visión', 'Definir la hoja de ruta tecnológica para el ecosistema tecnológico mobile, asegurando su alineación con los objetivos estratégicos de la compañía.'],
      ['Arquitectura de soluciones', 'Diseñar y supervisar la implementación de soluciones complejas, garantizando su escalabilidad, rendimiento y seguridad.'],
      ['Innovación y tecnologías emergentes', 'Investigar, evaluar e integrar nuevas tecnologías enfocadas en IA para potenciar y extender las capacidades de los entornos de nuestros clientes.'],
      ['Excelencia en el desarrollo', 'Establecer y gobernar las mejores prácticas de ingeniería de software, metodologías ágiles y control de calidad para todo el ciclo de vida del desarrollo.'],
      ['Mentoría y desarrollo de talento', 'Liderar y desarrollar un equipo de especialistas en desarrollo, fomentando un ambiente de aprendizaje continuo y alto rendimiento técnico.'],
    ],
  },
  {
    period: '2022 - 2026',
    role: 'Líder técnico',
    company: 'Coppel',
    place: 'Culiacán, Sinaloa',
    notes: [
      'Manejo de equipo mediante metodología SCRUM',
      'Liderazgo de célula y desarrollo de personal',
      'Manejo de Azure DevOps',
      'Code Review de Kotlin y Java para aplicaciones Android',
      'Code Review de Swift para aplicaciones iOS',
      'Code Review de Python para backend de app',
      'Code Review de Spring Boot para front y backend de e-commerce',
      'Manejo de célula conforme al DoR y DoD de SCRUM',
      'Actualización de ramas mediante terminal y programas gráficos',
      'Resolución de conflictos de ramas para Git',
      'Aprobación de cambios en herramienta de Azure',
      'Actualización y monitorización de servicios en Rancher',
    ],
  },
  {
    period: '2021 - 2022',
    role: 'Líder de desarrollo iOS',
    company: 'Wallia',
    place: 'CDMX, México',
    notes: [
      'Liderar el área de aplicaciones móviles para iOS',
      'Planeación de tiempos de desarrollo',
      'Seguimiento y validación de desarrollo',
      'Pruebas manuales de aplicaciones',
      'Mantenimiento de aplicaciones',
      'Uso de arquitectura MVVM y VIPER',
      'Versionado con repositorios Git',
      'Pruebas manuales en emuladores y dispositivos físicos',
      'Implementación de inicio de sesión con redes sociales (Google y Facebook) y con Apple ID',
      'Implementación de notificaciones push con Firebase y con Emarsys',
    ],
  },
  {
    period: '2021',
    role: 'Desarrollador iOS Sr',
    company: 'UPAX by Grupo Salinas',
    place: 'CDMX, México',
    notes: [
      'Desarrollo de SDK para distintas aplicaciones en lenguaje Swift',
      'Creación y mantenimiento de aplicaciones para iOS en Swift con Xcode',
      'Conexión a servicios REST propios y externos',
      'Manejo de la arquitectura VIPER y Clean Code para cumplir con estándares de programación',
      'Integración de diferentes SDK en una sola app',
      'Manejo de repositorios Git para el mantenimiento de versiones',
      'Manejo de versiones de prueba desde TestFlight y Firebase',
    ],
  },
  {
    period: '2020 - 2021',
    role: 'Especialista en aplicaciones móviles OTT',
    company: 'Sky',
    place: 'CDMX, México',
    notes: [
      'Desarrollo, mantenimiento y corrección de errores para iOS en Swift 5 y Android en Java y Kotlin',
      'Implementación de software de terceros para la reproducción de video en streaming',
      'Monitoreo de tráfico de red de las aplicaciones para detección de errores',
      'Publicación de aplicaciones móviles en Console de Google Play y Apple Developer',
    ],
  },
  {
    period: '2018 - 2020',
    role: 'Desarrollador de aplicaciones móviles',
    company: 'Asesores en Tecnología BOGI',
    place: 'Pachuca, Hidalgo',
    notes: [
      'Programar aplicaciones nativas para Android (Kotlin) y iOS (Swift) para compañías que trabajan con seguros',
      'Crear cuentas de desarrollador desde 0 para la publicación en las tiendas correspondientes',
      'Mantenimiento de las versiones de iOS y Android',
      'Conectar las aplicaciones con servicios propios de la empresa',
      'Creación de las aplicaciones con arquitectura MVVM',
    ],
  },
]

export interface Project {
  name: string
  kind: 'app' | 'web'
  image: string
  width: number
  height: number
  /** Zona de la imagen (x0, y0, x1, y1) que se muestra en la galería. */
  crop?: [number, number, number, number]
}

const app = (name: string, image: string, crop: Project['crop']): Project => ({
  name, image, crop, kind: 'app', width: 800, height: 600,
})
const web = (name: string, image: string, width = 800, height = 600): Project => ({
  name, image, width, height, kind: 'web',
})

export const projects: Project[] = [
  app('Sicas Smart Consulting', sicas, [246, 12, 569, 589]),
  app('MISeguros', miseguros, [287, 31, 595, 578]),
  web('LatitudMegalopolis.com', latitud),
  app('App BT (Sky)', appBt, [333, 43, 587, 574]),
  web('romaga.link', romaga, 1400, 1036),
  web('peajesmx.com', peajesmx, 1400, 1077),
  web('textual-es.com', textual),
  app('BAZ: Compras y pagos', baz, [262, 64, 590, 577]),
  app('Petco', petco, [318, 37, 565, 575]),
  app('TAF Tienda de tenis', taf, [313, 40, 559, 571]),
  app('Tommy Hilfiger MX', tommy, [272, 72, 555, 576]),
  app('Calvin Klein MX', calvinKlein, [281, 44, 577, 570]),
  app('GUESS MX', guess, [273, 41, 573, 575]),
  app('Coppel: compras en línea', coppel, [293, 40, 596, 584]),
]

export const reviews = [
  {
    name: 'Maximiliano Ovando Ramírez',
    role: 'Desarrollador iOS Sr, Coppel',
    photo: maximiliano,
    text: [
      'Es un profesional súper comprometido con el trabajo y el equipo, busca siempre la manera más óptima de solucionar los problemas y ayudar a todos los miembros del equipo a llegar al objetivo común, además de ser una persona excelente y comprometida, llena de valores y compromiso.',
    ],
  },
  {
    name: 'Lic. Manuel Toledano Morales',
    role: 'Director General, Latitud Megalópolis',
    photo: manuel,
    text: [
      'El trabajo innovador y su conocimiento en el desarrollo de servicios digitales nos permite recomendar ampliamente al Ing. Adrián Cabrera Jacobo, quien desde hace 8 años es el responsable del área técnica de nuestro portal de noticias.',
      'Su capacidad nos permite siempre estar actualizados para así proporcionar un mejor servicio a nuestros clientes.',
    ],
  },
]
