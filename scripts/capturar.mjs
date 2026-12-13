/**
 * Capturas y verificación de Villa Victoria.
 * Uso: node scripts/capturar.mjs [url]
 */
import { createRequire } from 'node:module'
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'

const require = createRequire('/workspace/.tools/package.json')
const { chromium } = require('playwright')

const URL = process.argv[2] ?? 'http://127.0.0.1:3105/'
const SALIDA = '/workspace/victoria-web/capturas'

await mkdir(SALIDA, { recursive: true })

const navegador = await chromium.launch({
  executablePath: '/usr/bin/chromium',
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
})

const resultados = {}

async function nuevaPagina(ancho, alto) {
  const contexto = await navegador.newContext({
    viewport: { width: ancho, height: alto },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
    locale: 'es-EC',
    serviceWorkers: 'block',
  })
  const pagina = await contexto.newPage()
  const errores = []
  pagina.on('console', (mensaje) => {
    if (mensaje.type() === 'error') errores.push(mensaje.text())
  })
  pagina.on('pageerror', (error) => errores.push(String(error)))
  await pagina.goto(URL, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await pagina.evaluate(() => document.fonts.ready)
  await pagina.waitForTimeout(1500)
  return { contexto, pagina, errores }
}

async function desborde(pagina) {
  return pagina.evaluate(() => {
    const doc = document.documentElement
    const ancho = doc.clientWidth
    const culpables = []
    if (doc.scrollWidth > ancho + 1) {
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect()
        if (r.right > ancho + 1 || r.left < -1) {
          culpables.push({
            tag: el.tagName,
            clase: (el.getAttribute('class') ?? '').slice(0, 120),
            derecha: Math.round(r.right),
            izquierda: Math.round(r.left),
          })
        }
      }
    }
    return { scrollWidth: doc.scrollWidth, clientWidth: ancho, culpables: culpables.slice(0, 12) }
  })
}

async function imagenesRotas(pagina) {
  return pagina.evaluate(() =>
    [...document.images]
      .filter((img) => img.complete && img.naturalWidth === 0)
      .map((img) => img.getAttribute('src')),
  )
}

// ---------- Desktop ----------
{
  const { contexto, pagina, errores } = await nuevaPagina(1440, 900)

  await pagina.screenshot({ path: join(SALIDA, 'hero-desktop.png') })

  // Recorrer para disparar cualquier animación y cargar lazy images.
  const alto = await pagina.evaluate(() => document.body.scrollHeight)
  for (let y = 0; y < alto; y += 700) {
    await pagina.evaluate((pos) => window.scrollTo(0, pos), y)
    await pagina.waitForTimeout(120)
  }
  // El mapa se carga al entrar en pantalla; darle tiempo antes de capturar.
  await pagina.locator('#ubicacion').scrollIntoViewIfNeeded()
  await pagina.waitForTimeout(5500)
  // Forzar la carga de las imágenes lazy para que el full-page no salga negro.
  await pagina.evaluate(async () => {
    const imagenes = [...document.images]
    for (const img of imagenes) img.loading = 'eager'
    await Promise.all(imagenes.map((img) => img.decode().catch(() => {})))
  })
  await pagina.evaluate(() => window.scrollTo(0, 0))
  await pagina.waitForTimeout(400)

  // Las capturas de sección se hacen sin el chrome fijo, que se repetiría.
  await pagina.addStyleTag({
    content: 'header, a.fixed, button.fixed { display: none !important; }',
  })
  await pagina.screenshot({ path: join(SALIDA, 'home-desktop.png'), fullPage: true })

  const secciones = [
    ['proyecto', 'sec-proyecto.png'],
    ['plano', 'sec-plano.png'],
    ['ficha', 'sec-ficha.png'],
    ['servicios', 'sec-servicios.png'],
    ['galeria', 'sec-galeria.png'],
    ['video', 'sec-video.png'],
    ['ubicacion', 'sec-ubicacion.png'],
    ['equipo', 'sec-equipo.png'],
    ['contacto', 'sec-contacto.png'],
  ]
  for (const [id, archivo] of secciones) {
    const seccion = pagina.locator(`#${id}`)
    await seccion.scrollIntoViewIfNeeded()
    await pagina.waitForTimeout(id === 'ubicacion' ? 5000 : 350)
    await seccion.screenshot({ path: join(SALIDA, archivo) })
  }

  // Interacción con el plano: 18 insignias y cambio de lote.
  const insignias = await pagina.locator('#plano button[aria-label^="Lote "]').count()
  await pagina.locator('#plano button[aria-label^="Lote 10:"]').click()
  const lotePlano = await pagina.locator('[data-testid="lote-seleccionado"]').innerText()

  // Visor de galería.
  await pagina.locator('#galeria button[aria-label^="Ampliar"]').first().click()
  await pagina.waitForTimeout(300)
  const visorAbierto = await pagina.locator('[role="dialog"][aria-label^="Visor"]').isVisible()
  const contador1 = await pagina.locator('[role="dialog"][aria-label^="Visor"]').innerText()
  await pagina.keyboard.press('ArrowRight')
  await pagina.waitForTimeout(200)
  const contador2 = await pagina.locator('[role="dialog"][aria-label^="Visor"]').innerText()
  await pagina.keyboard.press('Escape')
  await pagina.waitForTimeout(200)

  const texto = await pagina.locator('body').innerText()
  const prohibidas = [
    'cum' + 'bres',
    'monte' + 'bello',
    'alta' + 'vista',
    'entrega' + 'do',
    'entrega' + 'da',
  ]

  resultados.desktop = {
    titulo: await pagina.title(),
    canonical: await pagina.locator('link[rel="canonical"]').getAttribute('href'),
    ogImage: await pagina.locator('meta[property="og:image"]').getAttribute('content'),
    jsonLd: (
      await pagina.locator('script[type="application/ld+json"]').first().textContent()
    )?.slice(0, 180),
    insignias,
    lotePlano,
    visorAbierto,
    visorCambia: contador1 !== contador2,
    imagenesRotas: await imagenesRotas(pagina),
    desborde: await desborde(pagina),
    errores,
    prohibidasEncontradas: prohibidas.filter((p) => texto.toLowerCase().includes(p)),
  }

  await contexto.close()
}

// ---------- Móvil ----------
{
  const { contexto, pagina, errores } = await nuevaPagina(390, 844)
  await pagina.screenshot({ path: join(SALIDA, 'hero-movil.png') })

  // Menú móvil (antes de ocultar el chrome fijo para las capturas full-page).
  await pagina.locator('button[aria-label="Abrir menú"]').click()
  await pagina.waitForTimeout(350)
  const menuVisible = await pagina.locator('nav[aria-label="Menú móvil"]').isVisible()
  await pagina.screenshot({ path: join(SALIDA, 'menu-movil.png') })
  await pagina.locator('button[aria-label="Cerrar menú"]').click()
  await pagina.waitForTimeout(300)

  const alto = await pagina.evaluate(() => document.body.scrollHeight)
  for (let y = 0; y < alto; y += 600) {
    await pagina.evaluate((pos) => window.scrollTo(0, pos), y)
    await pagina.waitForTimeout(120)
  }
  await pagina.locator('#ubicacion').scrollIntoViewIfNeeded()
  await pagina.waitForTimeout(5500)
  await pagina.evaluate(async () => {
    const imagenes = [...document.images]
    for (const img of imagenes) img.loading = 'eager'
    await Promise.all(imagenes.map((img) => img.decode().catch(() => {})))
  })
  await pagina.evaluate(() => window.scrollTo(0, 0))
  await pagina.waitForTimeout(400)
  await pagina.addStyleTag({
    content: 'header, a.fixed, button.fixed { display: none !important; }',
  })
  await pagina.screenshot({ path: join(SALIDA, 'home-movil.png'), fullPage: true })

  for (const [id, archivo] of [
    ['plano', 'sec-plano-movil.png'],
    ['ficha', 'sec-ficha-movil.png'],
    ['galeria', 'sec-galeria-movil.png'],
    ['video', 'sec-video-movil.png'],
    ['ubicacion', 'sec-ubicacion-movil.png'],
    ['contacto', 'sec-contacto-movil.png'],
  ]) {
    const seccion = pagina.locator(`#${id}`)
    await seccion.scrollIntoViewIfNeeded()
    await pagina.waitForTimeout(id === 'ubicacion' ? 5000 : 300)
    await seccion.screenshot({ path: join(SALIDA, archivo) })
  }

  const tabla = await pagina.evaluate(() => {
    const t = document.querySelector('#ficha table')
    const c = t?.parentElement
    return t && c ? { tabla: t.scrollWidth, contenedor: c.clientWidth } : null
  })

  resultados.movil = {
    menuVisible,
    tabla,
    imagenesRotas: await imagenesRotas(pagina),
    desborde: await desborde(pagina),
    errores,
  }

  await contexto.close()
}

await navegador.close()
console.log(JSON.stringify(resultados, null, 2))
