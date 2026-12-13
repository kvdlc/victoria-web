# Villa Victoria — web de archivo

Sitio del proyecto **Villa Victoria** (Pujilí · Cotopaxi · Ecuador), construido sobre la
plantilla aprobada de **TanStack Start + React 19 + Vite + Tailwind v4**.

Villa Victoria está **100 % vendido** y **en proceso de escrituración**: las escrituras siguen en
trámite (12 a 16 meses). La web es una pieza de archivo y prestigio; el contacto existe para el **próximo
proyecto**. No hay calculadora, disponibilidad, selector de lotes ni reservas.

## Comandos

```bash
npm install
npm run dev         # desarrollo en http://localhost:3000
npm run build       # vite build + tsc --noEmit
npm run start       # sirve .output/server/index.mjs
npm run preview
npm run typecheck
npm run test        # vitest: 16 tests
npm run lint
npm run imagenes    # regenera los assets desde /workspace/villa-victoria
```

Node >= 20.19. La instancia se construye con `VITE_PROYECTO=victoria` (`.env` local y Coolify).

## Mapa del código

| Archivo | Rol |
|---|---|
| `src/config/proyectos.ts` | Configuración de la instancia: dominio, contacto, marca y SEO. |
| `src/data/victoria.ts` | **Fuente de verdad**: 18 lotes, servicios, equipo, plano, galería y escrituras. |
| `src/data/site.ts` / `src/data/assets.ts` | Datos de contacto y assets que consumen los componentes. |
| `src/components/victoria/` | Toda la landing: hero, proyecto, plano, ficha, servicios, galería, video, ubicación, equipo y contacto. |
| `src/components/victoria/VictoriaHome.tsx` | Orden de secciones. |
| `src/routes/__root.tsx` | SEO, JSON-LD `Residence`, navbar/footer y registro del service worker. |
| `src/routes/index.tsx` / `politica-de-privacidad.tsx` | Home y política LOPDP. |
| `public/img/victoria/` | Logos, fotos optimizadas, plano, mapa de respaldo y OG. |
| `public/video/villa-victoria.mp4` | Recorrido aéreo de 10 s, 720p, 2,1 MB. |
| `public/sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `sw.js` | Metadatos de `victoria.blis-corp.com`. |
| `capturas/` | Capturas desktop/móvil, hero, menú y secciones. |

## Datos del proyecto

- **18 lotes**, todos desde **500 m²** y todos **vendidos** (`VENDIDO`).
- Precio histórico: **$16.000** por lote. No se publican superficies ni precios individuales.
- **Urbanización privada** en el sector La Victoria, **Pujilí**, a **5 minutos del centro**.
- Servicios: luz, agua potable, alcantarillado, vías delimitadas y privacidad.
- **Escrituras en proceso (12–16 meses)**, desde el contrato de compraventa.
- Contacto: **098 3326 533** · **098 0235 435** · `ventas@villavictoria.ec` ·
  `hola@villavictoria.ec`.
- Equipo: **Kevin Valdez** (Operaciones y Asesoría), **Paco Licta** (Gerente General) y
  **Jorge Ramos** (Obras).

El estado público se escribe siempre **“Proyecto vendido · 100 %”**. No describir la obra como
terminada ni usar lenguaje de obra recibida: la escrituración sigue en curso.

## Secciones de la home

`Hero → El proyecto → Plano → Ficha histórica → Servicios → Galería → Video → Ubicación →
Equipo → Contacto (próximo proyecto) → Footer`.

- **Hero**: foto real del terreno (033 del álbum), logo blanco, sello *Proyecto vendido · 100 %*
  y ficha de archivo con 18/18, superficie, precio histórico y escrituras en proceso.
- **Plano**: `plano-lotes.jpg` con 18 insignias interactivas de “vendido” y panel del lote.
- **Ficha histórica**: tabla de 18 filas (lote, +500 m², $16.000, VENDIDO), legible a 390 px.
- **Galería**: 14 piezas con visor, teclado y contador. El álbum tiene 101 fotos; el array
  `GALERIA` está listo para sumar más.
- **Video**: reproductor vertical de 10 s (003 del álbum), sin autoplay.
- **Contacto**: CTA para el próximo proyecto, WhatsApp principal/alterno, dos correos y
  formulario que envía el lead con `proyecto: 'victoria'`.

## Imágenes y video

Las fotos se generan con `node scripts/preparar-imagenes.mjs`:

- Lee `/workspace/villa-victoria/fotos/` y elige por prefijo (`001`, `003`, `010`, `030`, …).
- Publica **JPEG de 1600 px de ancho y menos de 400 KB**; las aéreas verticales se recortan a
  4:3 para la galería.
- El hero es un recorte 16:9 de la foto real `033`, sin el borde izquierdo y con brillo/saturación
  ajustados.
- **No se publican** flyers del álbum: traen precios antiguos ($17.000), datos bancarios o
  marcas de otros proyectos. Tampoco se usa la foto de referencia de otro proyecto.

El video corto se generó con `ffmpeg-static` desde `003` (10 s, 720×1280, H.264 + AAC, 2,1 MB) y
su poster está en `public/img/victoria/video-poster.jpg`. El video `007` del álbum es una pieza
de publicidad con una persona y texto, no footage del proyecto: se excluyó.

## SEO y estáticos

- Título: `Villa Victoria · Proyecto vendido en Pujilí, Cotopaxi`.
- Canonical y OG: `https://victoria.blis-corp.com` · `public/img/victoria/og.jpg` (1200×630).
- JSON-LD `Residence` con dirección, geo, teléfonos, amenidades y propiedades de archivo
  (estado, lotes, superficie, precio histórico, escrituras). **Sin `offers`**.
- `sitemap.xml` con `/` y `/politica-de-privacidad`; `robots.txt` apunta al sitemap.
- `manifest.webmanifest` con tema `#0F8B8E`, fondo `#F4F7F6` e iconos de marca.
- `sw.js` cachea `victoria-1` y precarga el hero, logos e iconos.

## Leads

`src/components/victoria/FormularioVictoria.tsx` usa la server function `enviarLead`
(`src/server/lead.ts`), que hace `POST https://blis-corp.com/api/leads` desde el servidor. Si
`LEADS_INTERNAL_TOKEN` está definido, agrega `x-internal-token` para omitir Turnstile. El
teléfono se normaliza a `593...`. Si la API falla, el formulario ofrece el fallback de WhatsApp.

## Verificación

- `npm run build` ✅ (Vite + Nitro + `tsc --noEmit`).
- `npm test` ✅ 16 tests.
- Sin desborde horizontal a 1440 y 390 px (`scrollWidth === clientWidth`).
- 18 insignias del plano, cambio de lote, visor de galería y menú móvil probados en Chromium.
- Capturas en `capturas/`: `home-desktop.png`, `home-movil.png`, `hero-desktop.png`,
  `hero-movil.png`, `menu-movil.png` y `sec-*.png`.

## Pendientes / notas

1. **No desplegar desde aquí**: el despliegue en Coolify lo hace el responsable del proyecto.
2. El JSON-LD usa coordenadas aproximadas del cantón Pujilí; si se confirman las del lote,
   actualizar `geo` en `src/config/proyectos.ts`.
3. `public/img/victoria/mapa-pujili.jpg` es el respaldo estático del mapa; el embed real de
   Google Maps se carga encima.
4. No se hizo commit, push ni deploy.
