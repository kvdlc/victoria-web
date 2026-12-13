/**
 * Prepara los assets de Villa Victoria.
 *
 * Lee las fotos y los logos originales que están fuera del repo
 * (`/workspace/villa-victoria/`), los optimiza y los deja en
 * `public/img/victoria/` con los nombres que consume la web.
 *
 * Uso: `node scripts/preparar-imagenes.mjs`
 *
 * Es idempotente: se puede volver a ejecutar cuando lleguen fotos nuevas.
 *
 * Sólo se publican fotografías reales del proyecto. El álbum de Google Photos
 * también trae flyers comerciales con precios antiguos y datos personales; esos
 * archivos no se copian a la web.
 */
import sharp from 'sharp'
import { mkdir, readdir, stat } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const RAIZ = join(__dirname, '..')
const FOTOS = '/workspace/villa-victoria/fotos'
const LOGOS = '/workspace/villa-victoria/assets/logos'
const SALIDA = join(RAIZ, 'public', 'img', 'victoria')

const TEAL = '#0F8B8E'
const NOCHE = '#1B232C'

async function existe(ruta) {
  try {
    await stat(ruta)
    return true
  } catch {
    return false
  }
}

const MAX_BYTES = 400 * 1024

/** Devuelve el archivo del álbum que empieza con el prefijo `NNN-`. */
async function buscarFoto(prefijo) {
  const archivos = await readdir(FOTOS)
  return archivos.find((archivo) => archivo.startsWith(`${prefijo}-`))
}

/** Optimiza a JPEG 1600 px de ancho y baja calidad hasta quedar bajo 400 KB. */
async function optimizarJpeg(entrada, destino, ancho, alto, real = false, calidadInicial = 82) {
  for (const calidad of [calidadInicial, 80, 78, 76, 74]) {
    let img = sharp(entrada)
      .rotate()
      .resize(
        alto
          ? { width: ancho, height: alto, fit: 'cover', position: 'attention' }
          : { width: ancho, withoutEnlargement: true },
      )
    if (real) img = img.modulate({ brightness: 1.05, saturation: 1.12 })
    await img
      .jpeg({ quality: calidad, mozjpeg: true, progressive: true })
      .toFile(join(SALIDA, destino))
    const { size } = await stat(join(SALIDA, destino))
    if (size <= MAX_BYTES) {
      console.log(`✓ ${destino} (${Math.round(size / 1024)} KB)`)
      return
    }
  }
  console.warn(`· ${destino} sigue sobre 400 KB`)
}

/**
 * Fotos reales que sí se publican. El segundo elemento es el prefijo del
 * archivo en el álbum (001–101) y el tercero el nombre público.
 */
const REALES = [
  // Las aéreas verticales se recortan a 4:3 para la galería.
  ['001', 'real-terreno-001.jpg', 1600, null],
  ['003', 'real-terreno-003.jpg', 1600, null],
  ['010', 'real-acceso-010.jpg', 1600, null],
  ['030', 'real-aerea-030.jpg', 1600, 1200],
  ['031', 'real-aerea-031.jpg', 1600, 1200],
  ['032', 'real-aerea-032.jpg', 1600, 1200],
  ['035', 'real-aerea-035.jpg', 1600, 1200],
]

/** Piezas del manual de marca que siguen vigentes. */
const MANUAL = [
  ['render-urbanizacion.jpg', 'render.jpg', 1600],
  ['plano-lotes-villa-victoria.jpg', 'plano-lotes.jpg', 1400],
  ['plano-lotes-numerados.jpg', 'plano-aereo.jpg', 1100],
  ['construccion-maquinaria.jpg', 'construccion.jpg', 1600],
  ['equipo-obra-paneles-solares.jpg', 'equipo-obra.jpg', 1400],
  ['familia-feliz-bosque.jpg', 'familia-bosque.jpg', 1600],
  ['familia-con-bebe.jpg', 'familia-bebe.jpg', 1600],
]

async function optimizarFotos() {
  for (const [prefijo, destino, ancho, alto] of REALES) {
    const archivo = await buscarFoto(prefijo)
    if (!archivo) {
      console.warn(`· falta la foto ${prefijo}, se omite`)
      continue
    }
    await optimizarJpeg(join(FOTOS, archivo), destino, ancho, alto, true)
  }

  for (const [origen, destino, ancho] of MANUAL) {
    const entrada = join(FOTOS, origen)
    if (!(await existe(entrada))) {
      console.warn(`· falta ${origen}, se omite`)
      continue
    }
    await optimizarJpeg(entrada, destino, ancho, null)
  }

  // Hero 16:9: foto real del terreno con la montaña al fondo. Se recorta el
  // borde izquierdo (donde aparece el cementerio del sector) y se sube un poco
  // el brillo y la saturación para compensar el día nublado.
  const hero = await buscarFoto('033')
  if (hero) {
    const base = await sharp(join(FOTOS, hero))
      .rotate()
      .resize(2688, 1512, { fit: 'cover', position: 'attention' })
      .jpeg({ quality: 92 })
      .toBuffer()
    const recorte = Math.round(2688 * 0.12)
    await sharp(base)
      .extract({ left: recorte, top: 0, width: 2688 - recorte, height: 1512 })
      .resize(1600, 900, { fit: 'cover' })
      .modulate({ brightness: 1.07, saturation: 1.14 })
      .jpeg({ quality: 84, mozjpeg: true, progressive: true })
      .toFile(join(SALIDA, 'hero.jpg'))
    console.log('✓ hero.jpg (foto real 033)')
  }
}

async function prepararLogos() {
  const mapa = [
    ['logo-villa-victoria.png', 'logo-color.png', 1200],
    ['logo-villa-victoria-blanco.png', 'logo-blanco.png', 1200],
    ['logo-villa-victoria-negro.png', 'logo-negro.png', 1200],
  ]
  for (const [origen, destino, ancho] of mapa) {
    const entrada = join(LOGOS, origen)
    if (!(await existe(entrada))) {
      console.warn(`· falta ${origen}, se omite`)
      continue
    }
    await sharp(entrada)
      .resize({ width: ancho, withoutEnlargement: true })
      .png({ compressionLevel: 9 })
      .toFile(join(SALIDA, destino))
    console.log(`✓ ${destino}`)
  }

  const badge = join(LOGOS, 'logo-villa-victoria-badge.png')
  if (!(await existe(badge))) return

  await sharp(badge)
    .resize(900, 900, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toFile(join(SALIDA, 'logo-badge.png'))

  for (const tamano of [192, 512]) {
    const figura = await sharp(badge)
      .resize(Math.round(tamano * 0.84), Math.round(tamano * 0.84), { fit: 'contain' })
      .toBuffer()
    await sharp({
      create: {
        width: tamano,
        height: tamano,
        channels: 4,
        background: TEAL,
      },
    })
      .composite([{ input: figura, gravity: 'center' }])
      .png({ compressionLevel: 9 })
      .toFile(join(SALIDA, `icon-${tamano}.png`))
    console.log(`✓ icon-${tamano}.png`)
  }

  await sharp({
    create: { width: 64, height: 64, channels: 4, background: '#ffffff' },
  })
    .composite([
      {
        input: await sharp(badge).resize(56, 56, { fit: 'contain' }).toBuffer(),
        gravity: 'center',
      },
    ])
    .png()
    .toFile(join(SALIDA, 'favicon.png'))
  console.log('✓ favicon.png')

  await generarOg()
}

async function generarOg() {
  const hero = join(SALIDA, 'hero.jpg')
  const logo = join(SALIDA, 'logo-blanco.png')
  if (!(await existe(hero)) || !(await existe(logo))) return

  const fondo = await sharp(hero)
    .resize(1200, 630, { fit: 'cover' })
    .modulate({ brightness: 0.72, saturation: 0.85 })
    .toBuffer()

  const capa = Buffer.from(`
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="${NOCHE}" stop-opacity="0.94"/>
          <stop offset="0.55" stop-color="${NOCHE}" stop-opacity="0.72"/>
          <stop offset="1" stop-color="${TEAL}" stop-opacity="0.35"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#g)"/>
      <text x="72" y="474" fill="#ffffff" font-family="sans-serif" font-size="30" font-weight="700" letter-spacing="2">PROYECTO VENDIDO · 100 %</text>
      <text x="72" y="534" fill="#d9eeee" font-family="sans-serif" font-size="26">18 lotes desde 500 m² · Pujilí, Cotopaxi</text>
      <rect x="72" y="562" width="92" height="5" rx="2.5" fill="${TEAL}"/>
      <text x="72" y="600" fill="#9fc3c4" font-family="sans-serif" font-size="20" letter-spacing="1">victoria.blis-corp.com</text>
    </svg>
  `)

  const marca = await sharp(logo).resize({ width: 520, withoutEnlargement: true }).toBuffer()

  await sharp(fondo)
    .composite([
      { input: capa, top: 0, left: 0 },
      { input: marca, top: 92, left: 72 },
    ])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(join(SALIDA, 'og.jpg'))
  console.log('✓ og.jpg')
}

await mkdir(SALIDA, { recursive: true })
await optimizarFotos()
await prepararLogos()
console.log('Listo: assets de Villa Victoria en public/img/victoria/')
