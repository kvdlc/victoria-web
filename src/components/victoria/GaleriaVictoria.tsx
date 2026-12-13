import { useCallback, useEffect, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { GALERIA } from '~/data/victoria'
import { cn } from '~/lib/utils'
import { EncabezadoSeccion } from '~/components/victoria/comunes'

/**
 * Galería con visor. Para sumar una foto alcanza con agregar una entrada a
 * `GALERIA` en `src/data/victoria.ts`: la grilla, el contador y el visor se
 * actualizan solos.
 */
export function GaleriaVictoria() {
  const [indice, setIndice] = useState<number | null>(null)
  const abierto = indice !== null
  const foto = indice !== null ? GALERIA[indice] : undefined

  const cerrar = useCallback(() => setIndice(null), [])
  const anterior = useCallback(
    () =>
      setIndice((actual) =>
        actual === null ? null : (actual - 1 + GALERIA.length) % GALERIA.length,
      ),
    [],
  )
  const siguiente = useCallback(
    () => setIndice((actual) => (actual === null ? null : (actual + 1) % GALERIA.length)),
    [],
  )

  useEffect(() => {
    if (!abierto) return
    const alTeclear = (evento: KeyboardEvent) => {
      if (evento.key === 'ArrowLeft') anterior()
      if (evento.key === 'ArrowRight') siguiente()
      if (evento.key === 'Escape') cerrar()
    }
    window.addEventListener('keydown', alTeclear)
    const overflowPrevio = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', alTeclear)
      document.body.style.overflow = overflowPrevio
    }
  }, [abierto, anterior, siguiente, cerrar])

  return (
    <section id="galeria" className="scroll-mt-24 bg-victoria-papel py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <EncabezadoSeccion
            antetitulo="Galería"
            titulo="El archivo del proyecto"
            texto="Las fotos reales del terreno, el render de la urbanización, el plano, la obra y las familias que inspiran el eslogan de Villa Victoria."
          />
          <p className="shrink-0 text-[11px] font-bold uppercase tracking-[0.14em] text-victoria-texto/60">
            {GALERIA.length} piezas · archivo oficial
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GALERIA.map((item, posicion) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setIndice(posicion)}
              className={cn(
                'group relative block h-[260px] w-full overflow-hidden rounded-3xl border border-victoria-linea bg-victoria-noche text-left shadow-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:border-victoria-teal/35 hover:shadow-2xl hover:shadow-victoria-noche/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-victoria-teal focus-visible:ring-offset-2 sm:h-[300px]',
                item.clase,
              )}
              aria-label={`Ampliar: ${item.titulo}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-victoria-noche/95 via-victoria-noche/25 to-transparent"
              />
              <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-victoria-noche/45 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white/85 backdrop-blur">
                {String(posicion + 1).padStart(2, '0')}
              </span>
              <span className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full border border-white/40 bg-victoria-noche/55 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="size-4" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-display text-base font-bold leading-tight text-white">
                  {item.titulo}
                </p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/70">
                  {item.descripcion}
                </p>
              </div>
            </button>
          ))}

          <a
            href="#contacto"
            className="group relative flex h-[260px] flex-col justify-between overflow-hidden rounded-3xl bg-victoria-teal p-6 text-white shadow-lg shadow-victoria-teal/20 transition-all duration-500 ease-out hover:-translate-y-1 hover:bg-victoria-teal-oscuro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-victoria-teal focus-visible:ring-offset-2 sm:h-[300px]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 size-44 rounded-full border border-white/20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -left-8 size-40 rounded-full border border-white/15"
            />
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/70">
              Próximo proyecto
            </p>
            <div>
              <p className="font-display text-2xl font-extrabold leading-tight">
                ¿Quieres un lote en la siguiente etapa?
              </p>
              <p className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-white/85">
                Déjanos tus datos
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </p>
            </div>
          </a>
        </div>

        <p className="mt-6 text-center text-xs text-victoria-texto/55">
          Archivo oficial de Villa Victoria. La galería está preparada para incorporar nuevas fotos
          del proyecto a medida que estén disponibles.
        </p>
      </div>

      {/* Visor */}
      {foto ? (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-victoria-noche/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Visor de la galería: ${foto.titulo}`}
          onClick={cerrar}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-4 text-white sm:px-6">
            <p className="font-display text-sm font-bold sm:text-base">{foto.titulo}</p>
            <div className="flex items-center gap-3">
              <span className="text-xs tabular-nums text-white/55">
                {String((indice ?? 0) + 1).padStart(2, '0')} / {GALERIA.length}
              </span>
              <button
                type="button"
                onClick={cerrar}
                aria-label="Cerrar el visor"
                className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-victoria-teal-claro"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>

          <div
            className="flex flex-1 items-center justify-center gap-3 px-3 pb-4 sm:px-6"
            onClick={(evento) => evento.stopPropagation()}
          >
            <button
              type="button"
              onClick={anterior}
              aria-label="Foto anterior"
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-victoria-teal-claro"
            >
              <ChevronLeft className="size-5" />
            </button>

            <figure className="flex min-w-0 flex-1 flex-col items-center">
              <img
                key={foto.src}
                src={foto.src}
                alt={foto.alt}
                className="max-h-[70vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
              />
              <figcaption className="mt-4 max-w-2xl text-center">
                <p className="font-display text-base font-bold text-white sm:text-lg">
                  {foto.titulo}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/65 sm:text-sm">
                  {foto.descripcion}
                </p>
              </figcaption>
            </figure>

            <button
              type="button"
              onClick={siguiente}
              aria-label="Foto siguiente"
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-victoria-teal-claro"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  )
}
