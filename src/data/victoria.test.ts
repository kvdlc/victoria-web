import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'
import { describe, expect, it } from 'vitest'
import { PROYECTOS, resolverSlug } from '../config/proyectos'
import {
  AREA_MINIMA,
  AREA_TOTAL,
  ESCRITURAS,
  EQUIPO,
  GALERIA,
  LOTES,
  LOTES_VENDIDOS,
  PLANO,
  PRECIO_UNICO,
  PUNTOS_PLANO,
  SERVICIOS,
  TOTAL_LOTES,
  VALOR_TOTAL,
} from './victoria'

describe('lotes de Villa Victoria', () => {
  it('tiene 18 lotes numerados del 1 al 18, todos vendidos', () => {
    expect(TOTAL_LOTES).toBe(18)
    expect(LOTES.map((lote) => lote.numero)).toEqual(Array.from({ length: 18 }, (_, i) => i + 1))
    expect(LOTES_VENDIDOS).toBe(18)
    for (const lote of LOTES) expect(lote.estado).toBe('Vendido')
  })

  it('usa la superficie mínima y el precio histórico oficiales', () => {
    for (const lote of LOTES) {
      expect(lote.area).toBe(500)
      expect(lote.precio).toBe(16000)
    }
    expect(AREA_MINIMA).toBe(500)
    expect(PRECIO_UNICO).toBe(16000)
    expect(AREA_TOTAL).toBe(9000)
    expect(VALOR_TOTAL).toBe(288000)
  })

  it('marca los 18 lotes sobre el plano y ubica las insignias dentro de la imagen', () => {
    const numeros = Object.keys(PUNTOS_PLANO).map(Number)
    expect(numeros).toHaveLength(18)
    expect(new Set(numeros).size).toBe(18)
    for (const numero of numeros) {
      const punto = PUNTOS_PLANO[numero]!
      expect(punto.x).toBeGreaterThanOrEqual(0)
      expect(punto.x).toBeLessThanOrEqual(100)
      expect(punto.y).toBeGreaterThanOrEqual(0)
      expect(punto.y).toBeLessThanOrEqual(100)
      expect(LOTES.some((lote) => lote.numero === numero)).toBe(true)
    }
  })

  it('describe los servicios y el estado de escrituras sin inventar entregas', () => {
    const titulos = SERVICIOS.map((servicio) => servicio.titulo.toLowerCase()).join(' ')
    for (const palabra of ['luz', 'agua', 'alcantarillado', 'vías', 'privada']) {
      expect(titulos).toContain(palabra)
    }
    expect(ESCRITURAS.rango).toBe('12 a 16 meses')
    expect(ESCRITURAS.titulo).toBe('Escrituras en proceso')
  })

  it('documenta al equipo del proyecto con sus tres integrantes', () => {
    expect(EQUIPO).toHaveLength(3)
    expect(EQUIPO.map((persona) => persona.nombre)).toEqual([
      'Kevin Valdez',
      'Paco Licta',
      'Jorge Ramos',
    ])
    expect(EQUIPO.map((persona) => persona.cargo)).toEqual([
      'Operaciones y Asesoría',
      'Gerente General',
      'Obras',
    ])
  })

  it('todas las fotos de la galería y el plano existen en public', () => {
    expect(GALERIA.length).toBeGreaterThanOrEqual(12)
    expect(GALERIA.length).toBeLessThanOrEqual(16)
    for (const foto of [...GALERIA, { src: PLANO.src, alt: PLANO.alt }]) {
      const ruta = join(process.cwd(), 'public', foto.src.replace(/^\//, ''))
      expect(existsSync(ruta), `falta ${foto.src}`).toBe(true)
      expect(foto.alt.trim().length).toBeGreaterThan(5)
      expect(statSync(ruta).size, `${foto.src} pesa más de 400 KB`).toBeLessThan(400 * 1024)
    }
  })

  it('incluye un video corto y su poster, optimizados para la web', () => {
    const video = join(process.cwd(), 'public', 'video', 'villa-victoria.mp4')
    const poster = join(process.cwd(), 'public', 'img', 'victoria', 'video-poster.jpg')
    expect(existsSync(video)).toBe(true)
    expect(existsSync(poster)).toBe(true)
    expect(statSync(video).size).toBeLessThan(8 * 1024 * 1024)
  })
})

describe('configuración de la instancia Villa Victoria', () => {
  const proyecto = PROYECTOS.victoria!

  it('resuelve el dominio con y sin www', () => {
    expect(resolverSlug('victoria.blis-corp.com')).toBe('victoria')
    expect(resolverSlug('www.victoria.blis-corp.com')).toBe('victoria')
    expect(resolverSlug('localhost')).toBe('victoria')
  })

  it('usa la marca, el estado y el contacto exactos', () => {
    expect(proyecto.nombre).toBe('Villa Victoria')
    expect(proyecto.eslogan).toBe('Tu hogar en la naturaleza')
    expect(proyecto.ubicacion).toBe('Pujilí · Cotopaxi · Ecuador')
    expect(proyecto.estatus).toBe('Proyecto vendido · 100 %')
    expect(proyecto.colores).toEqual({ primario: '#0F8B8E', secundario: '#1B232C' })
    expect(proyecto.telefonoWa).toBe('593983326533')
    expect(proyecto.telefonoWaAlt).toBe('593980235435')
    expect(proyecto.telefonoMostrar).toBe('098 3326 533')
    expect(proyecto.telefonoMostrarAlt).toBe('098 0235 435')
    expect(proyecto.email).toBe('ventas@villavictoria.ec')
    expect(proyecto.emailAlt).toBe('hola@villavictoria.ec')
    expect(proyecto.dominio).toBe('victoria.blis-corp.com')
  })

  it('no publica ofertas ni datos de venta vigente', () => {
    const copy = JSON.stringify(proyecto).toLowerCase()
    expect(copy).not.toContain('disponible')
    expect(copy).not.toContain('reserva')
    expect(copy).not.toContain('financiamiento')
    expect(copy).not.toContain('calculadora')
  })

  it('apunta a las imágenes de public/img/victoria', () => {
    expect(proyecto.hero).toBe('/img/victoria/hero.jpg')
    expect(proyecto.seo.imagen).toBe('/img/victoria/og.jpg')
    for (const src of [proyecto.hero, proyecto.seo.imagen!, proyecto.logo, proyecto.logoClaro]) {
      const ruta = join(process.cwd(), 'public', src.replace(/^\//, ''))
      expect(existsSync(ruta), `falta ${src}`).toBe(true)
    }
  })
})

describe('limpieza de la plantilla', () => {
  const prohibidas = [
    new RegExp('cum' + 'bres', 'i'),
    new RegExp('monte' + 'bello', 'i'),
    new RegExp('alta' + 'vista', 'i'),
    new RegExp('entrega' + 'do', 'i'),
    new RegExp('entrega' + 'da', 'i'),
  ]

  function archivosFuente(dir: string): string[] {
    return readdirSync(dir).flatMap((nombre) => {
      const ruta = join(dir, nombre)
      if (statSync(ruta).isDirectory()) return archivosFuente(ruta)
      if (!['.ts', '.tsx', '.css'].includes(extname(nombre))) return []
      if (nombre.endsWith('.test.ts') || nombre.endsWith('.test.tsx')) return []
      return [ruta]
    })
  }

  it('no quedan menciones a otros proyectos ni lenguaje de entrega en src', () => {
    for (const archivo of archivosFuente(join(process.cwd(), 'src'))) {
      const contenido = readFileSync(archivo, 'utf8')
      for (const patron of prohibidas) {
        expect(contenido, `${archivo} contiene ${patron}`).not.toMatch(patron)
      }
    }
  })

  it('no quedan menciones a otros proyectos en los estáticos públicos', () => {
    for (const nombre of ['sitemap.xml', 'robots.txt', 'manifest.webmanifest', 'sw.js']) {
      const contenido = readFileSync(join(process.cwd(), 'public', nombre), 'utf8')
      for (const patron of prohibidas) {
        expect(contenido, `${nombre} contiene ${patron}`).not.toMatch(patron)
      }
    }
  })
})
