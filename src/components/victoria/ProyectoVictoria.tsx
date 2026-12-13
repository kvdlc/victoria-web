import { ArrowRight, CalendarClock, MapPin, Ruler, ShieldCheck, Trees } from 'lucide-react'
import { sitio } from '~/data/site'
import { AREA_MINIMA, AREA_TOTAL, ESCRITURAS, LOTES_VENDIDOS, TOTAL_LOTES } from '~/data/victoria'
import { formatoEntero } from '~/lib/format'
import { Button } from '~/components/ui/button'
import { Reveal } from '~/components/ui/reveal'
import { DatoArchivo, EncabezadoSeccion, ListaChecks } from '~/components/victoria/comunes'

const PILARES = [
  {
    icono: ShieldCheck,
    titulo: 'Urbanización privada',
    texto:
      'Un perímetro privado y una comunidad pequeña de 18 lotes, con espacio, orden y seguridad.',
  },
  {
    icono: Ruler,
    titulo: `Desde ${formatoEntero(AREA_MINIMA)} m²`,
    texto:
      'Superficies amplias para construir la primera vivienda, con espacio para jardín y áreas verdes.',
  },
  {
    icono: Trees,
    titulo: 'Entorno natural',
    texto:
      'El paisaje andino de Pujilí: vegetación, aire puro y la calma de la naturaleza a minutos del centro.',
  },
]

export function ProyectoVictoria() {
  return (
    <section
      id="proyecto"
      className="relative scroll-mt-24 overflow-hidden bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal>
            <EncabezadoSeccion
              antetitulo="El proyecto"
              titulo={
                <>
                  18 lotes,
                  <br className="hidden sm:block" /> una sola comunidad
                </>
              }
              texto={sitio.descripcion}
            />

            <div className="mt-7">
              <ListaChecks
                items={[
                  `${TOTAL_LOTES} lotes en una urbanización privada`,
                  `Todos desde ${formatoEntero(AREA_MINIMA)} m² de superficie`,
                  'Luz, agua potable, alcantarillado y vías delimitadas',
                  'A 5 minutos del centro de Pujilí',
                  'Entorno natural en el sector La Victoria',
                ]}
              />
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="teal" size="lg" className="group">
                <a href="#plano">
                  Ver el plano de lotes
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </Button>
              <Button asChild variant="contorno" size="lg">
                <a href="#galeria">Explorar la galería</a>
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-5 border-t border-victoria-linea pt-7 sm:grid-cols-4">
              <DatoArchivo valor={String(TOTAL_LOTES)} etiqueta="lotes en total" />
              <DatoArchivo
                valor={`+${formatoEntero(AREA_MINIMA)} m²`}
                etiqueta="superficie por lote"
              />
              <DatoArchivo valor={`${LOTES_VENDIDOS}/${TOTAL_LOTES}`} etiqueta="lotes vendidos" />
              <DatoArchivo valor="100 %" etiqueta="del proyecto" />
            </div>
          </Reveal>

          <Reveal variante="derecha" delay={0.1}>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
              <figure className="relative col-span-1 h-[240px] overflow-hidden rounded-[1.75rem] bg-victoria-noche sm:col-span-3 sm:h-[420px]">
                <img
                  src="/img/victoria/render.jpg"
                  alt="Render de la urbanización Villa Victoria con vías, áreas verdes y viviendas"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-victoria-noche/90 via-victoria-noche/10 to-transparent"
                />
                <figcaption className="absolute inset-x-4 bottom-4">
                  <p className="font-display text-base font-bold leading-tight text-white sm:text-lg">
                    Así se imaginó la urbanización
                  </p>
                  <p className="mt-1 text-[11px] text-white/70">
                    Render del proyecto · vías, áreas verdes y viviendas
                  </p>
                </figcaption>
              </figure>

              <figure className="relative col-span-1 h-[200px] overflow-hidden rounded-[1.75rem] bg-victoria-noche sm:col-span-2 sm:h-[420px]">
                <img
                  src="/img/victoria/real-aerea-035.jpg"
                  alt="Vista aérea del trazado de los lotes de Villa Victoria"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-victoria-noche/90 via-transparent to-transparent"
                />
                <figcaption className="absolute inset-x-4 bottom-4">
                  <p className="font-display text-sm font-bold leading-tight text-white sm:text-base">
                    Trazado real
                  </p>
                  <p className="mt-1 text-[11px] text-white/70">Los 18 lotes, desde el aire</p>
                </figcaption>
              </figure>
            </div>

            <div className="mt-4 flex flex-col gap-4 rounded-[1.5rem] border border-victoria-linea bg-victoria-papel/70 p-5 sm:flex-row sm:items-start">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-victoria-teal/10 text-victoria-teal">
                <CalendarClock className="size-5" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-victoria-noche">
                  {ESCRITURAS.titulo} · {ESCRITURAS.rango}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-victoria-texto/80">
                  {ESCRITURAS.texto}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {PILARES.map((pilar, indice) => (
            <Reveal key={pilar.titulo} delay={indice * 0.08}>
              <div className="group h-full rounded-3xl border border-victoria-linea bg-victoria-papel/60 p-6 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-victoria-teal/35 hover:bg-white hover:shadow-xl hover:shadow-victoria-noche/5">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-victoria-teal/10 text-victoria-teal transition-colors duration-500 group-hover:bg-victoria-teal group-hover:text-white">
                  <pilar.icono className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-victoria-noche">
                  {pilar.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-victoria-texto/80">{pilar.texto}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-victoria-texto/55">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5 text-victoria-teal" />
            Sector La Victoria · Pujilí
          </span>
          <span>{formatoEntero(AREA_TOTAL)} m² de superficie mínima en total</span>
        </div>
      </div>
    </section>
  )
}
