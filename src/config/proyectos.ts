/**
 * Configuración del proyecto Villa Victoria.
 *
 * La web es una pieza de archivo y prestigio: el proyecto está 100 % vendido y
 * las escrituras siguen en proceso. No hay disponibilidad, precios vigentes ni
 * reservas; el contacto existe para el próximo proyecto de la marca.
 */

export interface ColoresProyecto {
  /** Color principal de marca (teal). Hex #rrggbb. */
  primario: string
  /** Color de texto y fondos oscuros (azul noche). Hex #rrggbb. */
  secundario: string
}

export interface SeoProyecto {
  titulo: string
  descripcion: string
  keywords: string
  /** Imagen absoluta o ruta pública para Open Graph. */
  imagen?: string
}

export interface Proyecto {
  /** Identificador único; también la carpeta pública de imágenes. */
  slug: string
  nombre: string
  eslogan: string
  /** Dominio sin protocolo, por ejemplo "victoria.blis-corp.com". */
  dominio: string
  titulo: string
  descripcion: string
  /** Ubicación pública: "Pujilí · Cotopaxi · Ecuador". */
  ubicacion: string
  /** Línea corta de ubicación para el hero. */
  ubicacionCorta: string
  /** WhatsApp principal en formato internacional sin "+" ni espacios. */
  telefonoWa: string
  /** WhatsApp alterno. */
  telefonoWaAlt: string
  telefonoMostrar: string
  telefonoMostrarAlt: string
  telefonoLlamadas: string
  email: string
  emailAlt: string
  web: string
  estatus: string
  colores: ColoresProyecto
  logo: string
  logoClaro: string
  logoPrincipal: string
  logoBadge: string
  hero: string
  seo: SeoProyecto
  geo: { lat: number; lng: number }
  mapaQuery: string
  asesora: { nombre: string; cargo: string }
}

const IMG = '/img/victoria'

export const PROYECTOS: Record<string, Proyecto> = {
  victoria: {
    slug: 'victoria',
    nombre: 'Villa Victoria',
    eslogan: 'Tu hogar en la naturaleza',
    dominio: 'victoria.blis-corp.com',
    titulo: 'Villa Victoria · Proyecto vendido en Pujilí, Cotopaxi',
    descripcion:
      'Villa Victoria es una urbanización privada de 18 lotes desde 500 m² en Pujilí, Cotopaxi, a 5 minutos del centro. El proyecto está 100 % vendido y sus escrituras siguen en proceso.',
    ubicacion: 'Pujilí · Cotopaxi · Ecuador',
    ubicacionCorta: 'Pujilí, Cotopaxi',
    telefonoWa: '593983326533',
    telefonoWaAlt: '593980235435',
    telefonoMostrar: '098 3326 533',
    telefonoMostrarAlt: '098 0235 435',
    telefonoLlamadas: '593983326533',
    email: 'ventas@villavictoria.ec',
    emailAlt: 'hola@villavictoria.ec',
    web: 'https://victoria.blis-corp.com',
    estatus: 'Proyecto vendido · 100 %',
    colores: {
      primario: '#0F8B8E',
      secundario: '#1B232C',
    },
    logo: `${IMG}/logo-color.png`,
    logoClaro: `${IMG}/logo-blanco.png`,
    logoPrincipal: `${IMG}/logo-color.png`,
    logoBadge: `${IMG}/logo-badge.png`,
    hero: `${IMG}/hero.jpg`,
    seo: {
      titulo: 'Villa Victoria · Proyecto vendido en Pujilí, Cotopaxi',
      descripcion:
        'Urbanización privada de 18 lotes desde 500 m² en Pujilí, Cotopaxi, a 5 minutos del centro. Proyecto 100 % vendido; escrituras en proceso (12 a 16 meses).',
      keywords:
        'villa victoria, pujilí, cotopaxi, lotes pujilí, urbanización privada, proyecto vendido, bienes raíces cotopaxi, ecuador',
      imagen: `${IMG}/og.jpg`,
    },
    geo: { lat: -0.9526, lng: -78.6258 },
    mapaQuery: 'Pujilí, Cotopaxi, Ecuador',
    asesora: { nombre: 'Kevin Valdez', cargo: 'Operaciones y Asesoría' },
  },
}

export const SLUG_POR_DEFECTO = 'victoria'

/** Normaliza un hostname o URL: minúsculas, sin protocolo, ruta, "www." ni puerto. */
export function normalizarHost(host: string | undefined | null): string {
  return (host ?? '')
    .toLowerCase()
    .trim()
    .replace(/^https?:\/\//, '')
    .replace(/\/.*$/, '')
    .replace(/:\d+$/, '')
    .replace(/^www\./, '')
}

/**
 * Devuelve el slug del proyecto para un hostname.
 * Cualquier host desconocido (incluido localhost) cae al proyecto por defecto.
 */
export function resolverSlug(hostname?: string | null): string {
  const host = normalizarHost(hostname)
  if (!host) return SLUG_POR_DEFECTO
  const proyecto = Object.values(PROYECTOS).find(
    (p) => normalizarHost(p.dominio) === host || normalizarHost(p.web) === host,
  )
  return proyecto?.slug ?? SLUG_POR_DEFECTO
}

export function obtenerProyecto(slug?: string | null): Proyecto {
  if (slug && PROYECTOS[slug]) return PROYECTOS[slug]
  return PROYECTOS[SLUG_POR_DEFECTO]!
}

/**
 * Slug activo al iniciar la app. Prioriza `VITE_PROYECTO` (fijado en el build)
 * y, si no existe, resuelve por hostname.
 */
export function resolverSlugActivo(): string {
  const desdeEnv = import.meta.env.VITE_PROYECTO as string | undefined
  if (desdeEnv && PROYECTOS[desdeEnv]) return desdeEnv
  if (typeof window !== 'undefined' && window.location?.hostname) {
    return resolverSlug(window.location.hostname)
  }
  return SLUG_POR_DEFECTO
}
