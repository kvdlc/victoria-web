import { useState } from 'react'
import { ArrowDown, ArrowRight, Check, MousePointerClick } from 'lucide-react'
import {
  ESCRITURAS,
  LOTES,
  LOTES_VENDIDOS,
  PLANO,
  PUNTOS_PLANO,
  PRECIO_UNICO,
  TOTAL_LOTES,
} from '~/data/victoria'
import { formatoEntero, formatoMoneda } from '~/lib/format'
import { EncabezadoSeccion } from '~/components/victoria/comunes'
import { cn } from '~/lib/utils'

const lotePorNumero = (numero: number) => LOTES.find((lote) => lote.numero === numero)!

/**
 * Plano oficial con una insignia de "vendido" sobre cada uno de los 18 lotes.
 * Al tocar una insignia se actualiza la ficha del panel derecho.
 */
export function PlanoVictoria() {
  const [seleccionado, setSeleccionado] = useState(1)
  const [resaltado, setResaltado] = useState<number | null>(null)
  const numeroActivo = resaltado ?? seleccionado
  const lote = lotePorNumero(numeroActivo)

  return (
    <section
      id="plano"
      className="relative scroll-mt-24 overflow-hidden bg-victoria-noche py-20 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_420px_at_85%_0%,rgba(15,139,142,0.28),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EncabezadoSeccion
            tono="oscuro"
            antetitulo="Plano de lotes"
            titulo="18 lotes, todos vendidos"
            texto="El plano oficial conserva la numeración y la superficie de cada lote sobre la vista aérea. Toca una insignia para revisar su ficha histórica."
          />
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/65">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5">
              <span aria-hidden="true" className="size-2 rounded-full bg-victoria-teal-claro" />
              {LOTES_VENDIDOS} de {TOTAL_LOTES} vendidos
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5">
              <MousePointerClick className="size-3.5 text-victoria-teal-claro" />
              Lotes interactivos
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
          <div className="min-w-0">
            <div className="relative rounded-[2rem] border border-white/15 bg-white/[0.04] p-2 shadow-2xl shadow-black/20">
              <div className="victoria-scroll overflow-x-auto rounded-[1.5rem]">
                <div className="relative min-w-[700px] overflow-hidden rounded-[1.5rem] sm:min-w-0">
                  <img
                    src={PLANO.src}
                    alt={PLANO.alt}
                    width={PLANO.ancho}
                    height={PLANO.alto}
                    loading="lazy"
                    className="block h-auto w-full"
                  />

                  {/* Insignias de lote vendido */}
                  {LOTES.map((item) => {
                    const punto = PUNTOS_PLANO[item.numero]
                    if (!punto) return null
                    const activo = item.numero === numeroActivo
                    return (
                      <button
                        key={item.numero}
                        type="button"
                        onClick={() => setSeleccionado(item.numero)}
                        onMouseEnter={() => setResaltado(item.numero)}
                        onMouseLeave={() => setResaltado(null)}
                        onFocus={() => setResaltado(item.numero)}
                        onBlur={() => setResaltado(null)}
                        aria-label={`Lote ${item.numero}: vendido, desde ${formatoEntero(item.area)} m²`}
                        aria-pressed={item.numero === seleccionado}
                        title={`Lote ${item.numero} · Vendido`}
                        style={{ left: `${punto.x}%`, top: `${punto.y}%` }}
                        className={cn(
                          'absolute z-10 flex size-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border shadow-md transition-all duration-200 sm:size-5',
                          activo
                            ? 'scale-125 border-white bg-victoria-teal text-white ring-2 ring-white/70'
                            : 'border-white/80 bg-victoria-teal/90 text-white hover:scale-125 hover:bg-victoria-teal',
                        )}
                      >
                        <Check className="size-2.5 sm:size-3" strokeWidth={4} aria-hidden="true" />
                      </button>
                    )
                  })}

                  <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/30 bg-victoria-noche/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur">
                    Plano oficial · {TOTAL_LOTES} lotes
                  </span>
                  <span className="pointer-events-none absolute right-3 top-3 hidden items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-victoria-noche shadow-sm sm:inline-flex">
                    <Check className="size-3 text-victoria-teal" strokeWidth={3} />
                    Vendido
                  </span>
                </div>
              </div>
              <span className="pointer-events-none absolute bottom-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-victoria-noche/75 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-white backdrop-blur sm:hidden">
                Desliza
                <ArrowRight className="size-3" />
              </span>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-white/50">
              La numeración y las superficies están impresas en el plano original del proyecto.
              Desliza horizontalmente en el móvil para recorrerlo completo.
            </p>
          </div>

          <div className="lg:sticky lg:top-28">
            <div className="rounded-[1.75rem] border border-white/15 bg-white/[0.06] p-6 backdrop-blur">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-victoria-teal-claro">
                Lote seleccionado
              </p>

              <div className="mt-2 flex items-end justify-between gap-3">
                <p
                  data-testid="lote-seleccionado"
                  className="font-display text-6xl font-extrabold leading-none text-white"
                >
                  {String(lote.numero).padStart(2, '0')}
                </p>
                <span className="mb-1 inline-flex items-center gap-1.5 rounded-full border border-victoria-teal-claro/40 bg-victoria-teal/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-victoria-teal-claro">
                  <Check className="size-3" strokeWidth={3} />
                  Vendido
                </span>
              </div>

              <p className="mt-3 font-display text-2xl font-bold text-white">
                Desde {formatoEntero(lote.area)}{' '}
                <span className="text-base font-semibold text-white/60">m²</span>
              </p>

              <dl className="mt-5 space-y-3 border-t border-white/10 pt-5 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-white/55">Precio histórico</dt>
                  <dd className="font-display text-lg font-bold text-victoria-teal-claro">
                    {formatoMoneda(PRECIO_UNICO)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-white/55">Estado</dt>
                  <dd className="font-semibold text-white">Vendido</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-white/55">Escrituras</dt>
                  <dd className="text-right font-semibold text-white/85">
                    En proceso · {ESCRITURAS.rango}
                  </dd>
                </div>
              </dl>

              <a
                href="#ficha"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-bold text-victoria-noche transition-colors duration-300 hover:bg-victoria-teal hover:text-white"
              >
                Ver en la ficha histórica
                <ArrowDown className="size-4" />
              </a>

              <p className="mt-3 text-center text-[10px] leading-relaxed text-white/40">
                Ficha de archivo. El lote figura como vendido desde el cierre de la
                comercialización.
              </p>
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/45">
                Leyenda
              </p>
              <p className="mt-2 flex items-center gap-2 text-xs text-white/70">
                <span className="flex size-5 items-center justify-center rounded-full bg-victoria-teal text-white">
                  <Check className="size-3" strokeWidth={4} />
                </span>
                Los 18 lotes están vendidos
              </p>
              <p className="mt-2 text-xs leading-relaxed text-white/45">
                Cada insignia abre la ficha del lote en el panel.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
