import { Car, MapPin, Mountain, Navigation, ShoppingBasket } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { sitio } from '~/data/site'
import { MapaGoogle } from '~/components/MapaGoogle'
import { Button } from '~/components/ui/button'
import { Reveal } from '~/components/ui/reveal'
import { EncabezadoSeccion } from '~/components/victoria/comunes'

const PUNTOS: Array<{
  icono: LucideIcon
  titulo: string
  texto: string
  etiqueta: string
}> = [
  {
    icono: ShoppingBasket,
    titulo: 'Centro de Pujilí',
    texto: 'Comercio, servicios y la vida cotidiana del cantón, a 5 minutos del proyecto.',
    etiqueta: '5 min',
  },
  {
    icono: MapPin,
    titulo: 'Sector La Victoria',
    texto: 'La zona donde se desarrolló Villa Victoria, dentro del cantón Pujilí.',
    etiqueta: 'Sector',
  },
  {
    icono: Car,
    titulo: 'Acceso vial',
    texto: 'Vías delimitadas y acceso directo desde la ciudad hacia la urbanización.',
    etiqueta: 'Vías',
  },
  {
    icono: Mountain,
    titulo: 'Entorno de Cotopaxi',
    texto: 'El paisaje andino de la provincia: montañas, vegetación y aire puro.',
    etiqueta: 'Natural',
  },
]

const FILAS = [
  { etiqueta: 'Sector', valor: 'La Victoria' },
  { etiqueta: 'Cantón', valor: 'Pujilí' },
  { etiqueta: 'Provincia', valor: 'Cotopaxi' },
  { etiqueta: 'País', valor: 'Ecuador' },
]

export function UbicacionVictoria() {
  const consulta = encodeURIComponent(sitio.mapaQuery)
  const mapaDirecciones = `https://www.google.com/maps/dir/?api=1&destination=${consulta}`
  const mapaAbierto = `https://www.google.com/maps/search/?api=1&query=${consulta}`

  return (
    <section id="ubicacion" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EncabezadoSeccion
          antetitulo="Ubicación"
          titulo="Pujilí, Cotopaxi"
          texto="Villa Victoria se desarrolló en el sector La Victoria, en Pujilí, provincia de Cotopaxi, Ecuador: a 5 minutos del centro y rodeado de naturaleza."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="overflow-hidden rounded-[1.75rem] border border-victoria-linea bg-white p-2 shadow-[0_24px_70px_-50px_rgba(27,35,44,0.5)]">
              <MapaGoogle
                consulta={sitio.mapaQuery}
                titulo="Mapa de Pujilí, Cotopaxi, Ecuador"
                className="h-[360px] w-full rounded-[1.35rem] sm:h-[440px]"
                zoomInicial={14}
                poster="/img/victoria/mapa-pujili.jpg"
              />
            </div>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="teal" className="group">
                <a href={mapaDirecciones} target="_blank" rel="noopener noreferrer">
                  <Navigation className="size-4" />
                  Cómo llegar
                </a>
              </Button>
              <Button asChild variant="contorno">
                <a href={mapaAbierto} target="_blank" rel="noopener noreferrer">
                  <MapPin className="size-4 text-victoria-teal" />
                  Abrir en Google Maps
                </a>
              </Button>
            </div>
            <p className="mt-2 text-xs text-victoria-texto/55">
              Mapa interactivo · en móvil toca el mapa para activar el arrastre. Requiere conexión a
              internet.
            </p>
          </Reveal>

          <Reveal variante="derecha" delay={0.1}>
            <div className="flex h-full flex-col justify-between rounded-[1.75rem] border border-victoria-linea bg-victoria-papel/70 p-6 sm:p-8">
              <div>
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-victoria-teal/10 text-victoria-teal">
                  <MapPin className="size-6" />
                </span>
                <p className="mt-5 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-victoria-teal">
                  Dirección del proyecto
                </p>
                <p className="mt-2 font-display text-2xl font-extrabold leading-tight text-victoria-noche">
                  Sector La Victoria
                  <span className="block text-victoria-teal">Pujilí · Cotopaxi</span>
                </p>
                <p className="mt-2 text-sm text-victoria-texto/75">
                  Ecuador · A 5 minutos del centro de Pujilí.
                </p>
              </div>

              <dl className="mt-7 divide-y divide-victoria-linea border-y border-victoria-linea">
                {FILAS.map((fila) => (
                  <div key={fila.etiqueta} className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-victoria-texto/55">
                      {fila.etiqueta}
                    </dt>
                    <dd className="text-sm font-semibold text-victoria-noche">{fila.valor}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-5 text-xs leading-relaxed text-victoria-texto/60">
                El proyecto está 100 % vendido. Si buscas referencias de la zona o quieres conocer
                el próximo lanzamiento, escríbenos y coordinamos la información.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PUNTOS.map((punto, indice) => (
            <Reveal key={punto.titulo} delay={indice * 0.06}>
              <div className="h-full rounded-2xl border border-victoria-linea bg-victoria-papel/50 p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-victoria-teal/10 text-victoria-teal">
                    <punto.icono className="size-4" />
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-victoria-texto/60">
                    {punto.etiqueta}
                  </span>
                </div>
                <p className="mt-3 font-display text-sm font-bold text-victoria-noche">
                  {punto.titulo}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-victoria-texto/70">{punto.texto}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
