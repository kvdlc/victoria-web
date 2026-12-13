import { ArrowRight, CalendarClock, MapPin, Ruler, Trees } from 'lucide-react'
import { assets } from '~/data/assets'
import { sitio } from '~/data/site'
import { ESCRITURAS, LOTES_VENDIDOS, PRECIO_UNICO, TOTAL_LOTES } from '~/data/victoria'
import { formatoMoneda } from '~/lib/format'
import { Button } from '~/components/ui/button'
import { Reveal } from '~/components/ui/reveal'
import { SelloVendido } from '~/components/victoria/comunes'

/**
 * Hero de archivo: la panorámica de Pujilí a sangre, el logo blanco y el sello
 * "Proyecto vendido · 100 %". No hay llamada a la venta ni selector de lotes.
 */
export function HeroVictoria() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-victoria-noche pt-20 text-white"
    >
      <img
        src={assets.hero}
        alt="Vista aérea del terreno de Villa Victoria en Pujilí, con la montaña y los lotes al fondo"
        width={1600}
        height={900}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(100deg,rgba(27,35,44,0.94)_0%,rgba(27,35,44,0.82)_38%,rgba(15,139,142,0.42)_72%,rgba(27,35,44,0.55)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-victoria-noche/90 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-28 hidden size-96 rounded-full border border-white/10 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-44 hidden size-64 rounded-full border border-victoria-teal-claro/20 lg:block"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <Reveal>
            <div className="flex items-center gap-4">
              <img
                src={assets.logos.blanco}
                alt="Logo de Villa Victoria"
                width={220}
                height={94}
                className="h-14 w-auto max-w-[210px] object-contain sm:h-16"
              />
              <span className="hidden h-12 w-px bg-white/20 sm:block" />
              <p className="hidden text-[11px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-white/65 sm:block">
                Pujilí · Cotopaxi
                <br />
                Ecuador
              </p>
            </div>

            <p className="mt-7 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-victoria-teal-claro">
              <MapPin className="size-3.5" />
              Pujilí, Cotopaxi · sector La Victoria
            </p>

            <h1 className="mt-3 font-display text-[clamp(3.1rem,7.4vw,6.2rem)] font-extrabold leading-[0.88] tracking-[-0.04em] text-white">
              Villa
              <span className="block text-victoria-teal-claro">Victoria</span>
            </h1>

            <p className="mt-5 font-display text-xl font-bold leading-tight text-white sm:text-2xl">
              “{sitio.eslogan}”
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              Un proyecto de {TOTAL_LOTES} lotes en una urbanización privada de Pujilí, a 5 minutos
              del centro. Hoy está 100 % vendido y su historia queda como archivo de la marca.
            </p>

            <div className="mt-6">
              <SelloVendido tono="oscuro" />
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="blanco" size="lg" className="group">
                <a href="#proyecto">
                  Conocer el proyecto
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </Button>
              <Button asChild variant="outlineBlanco" size="lg">
                <a href="#plano">
                  <Ruler className="size-4 text-victoria-teal-claro" />
                  Ver el plano de lotes
                </a>
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/65">
              <span className="inline-flex items-center gap-1.5">
                <Trees className="size-4 text-victoria-teal-claro" />
                Urbanización privada
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4 text-victoria-teal-claro" />A 5 minutos del centro
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarClock className="size-4 text-victoria-teal-claro" />
                Escrituras en proceso
              </span>
            </div>
          </Reveal>

          <Reveal variante="derecha" delay={0.12}>
            <div className="relative mx-auto w-full max-w-[430px]">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2.4rem] bg-gradient-to-br from-victoria-teal/30 via-transparent to-white/10 blur-2xl"
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-1.5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)] backdrop-blur-xl">
                <div className="rounded-[1.65rem] bg-victoria-noche/80 p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-victoria-teal-claro">
                        Ficha de archivo
                      </p>
                      <p className="mt-1 font-display text-lg font-bold text-white">
                        Villa Victoria
                      </p>
                    </div>
                    <img
                      src={assets.logos.badge}
                      alt=""
                      width={64}
                      height={64}
                      className="size-14 rounded-full object-contain ring-1 ring-white/20"
                    />
                  </div>

                  <div className="mt-6 flex items-end gap-3 border-b border-white/10 pb-5">
                    <p className="font-display text-6xl font-extrabold leading-none tracking-tight text-white">
                      {LOTES_VENDIDOS}
                    </p>
                    <p className="pb-1 text-[11px] font-bold uppercase leading-snug tracking-[0.14em] text-white/55">
                      de {TOTAL_LOTES} lotes
                      <br />
                      vendidos
                    </p>
                  </div>

                  <dl className="mt-5 space-y-3 text-sm">
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-white/50">Superficie</dt>
                      <dd className="font-semibold text-white">Desde 500 m²</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-white/50">Precio histórico</dt>
                      <dd className="font-display font-bold text-victoria-teal-claro">
                        {formatoMoneda(PRECIO_UNICO)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-white/50">Escrituras</dt>
                      <dd className="text-right font-semibold text-white">
                        En proceso · {ESCRITURAS.rango}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-white/50">Estado</dt>
                      <dd className="rounded-full bg-victoria-teal/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-victoria-teal-claro">
                        Proyecto vendido
                      </dd>
                    </div>
                  </dl>

                  <a
                    href="#ficha"
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-bold text-victoria-noche transition-colors duration-300 hover:bg-victoria-teal-suave"
                  >
                    Ver la ficha histórica
                    <ArrowRight className="size-4" />
                  </a>
                </div>
              </div>

              <p className="mx-auto mt-4 w-fit rounded-full bg-victoria-noche/60 px-4 py-2 text-center text-[11px] leading-relaxed text-white/65 backdrop-blur">
                Archivo comercial del proyecto. No hay lotes disponibles.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45 sm:px-6 lg:px-8">
          <span>Pujilí · Cotopaxi · Ecuador</span>
          <span className="hidden sm:inline">Ventas cerradas · escrituración en curso</span>
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-victoria-teal-claro" />
            100 % vendido
          </span>
        </div>
      </div>
    </section>
  )
}
