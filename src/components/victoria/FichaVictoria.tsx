import { Check, Info } from 'lucide-react'
import {
  AREA_MINIMA,
  AREA_TOTAL,
  ESCRITURAS,
  LOTES,
  LOTES_VENDIDOS,
  PRECIO_UNICO,
  TOTAL_LOTES,
} from '~/data/victoria'
import { formatoEntero, formatoMoneda } from '~/lib/format'
import { DatoArchivo, EncabezadoSeccion, SelloVendido } from '~/components/victoria/comunes'

export function FichaVictoria() {
  return (
    <section id="ficha" className="scroll-mt-24 bg-victoria-papel py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EncabezadoSeccion
            antetitulo="Ficha histórica"
            titulo={
              <>
                Los {TOTAL_LOTES} lotes,
                <br className="hidden sm:block" /> uno por uno
              </>
            }
            texto="La ficha comercial del proyecto: cada lote con su superficie mínima, su precio histórico de lanzamiento y su estado final. Los 18 figuran como vendidos."
          />
          <div className="shrink-0">
            <SelloVendido />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-victoria-linea bg-white p-5">
            <DatoArchivo valor={String(TOTAL_LOTES)} etiqueta="lotes en total" />
          </div>
          <div className="rounded-2xl border border-victoria-linea bg-white p-5">
            <DatoArchivo valor={`+${formatoEntero(AREA_MINIMA)} m²`} etiqueta="por lote" />
          </div>
          <div className="rounded-2xl border border-victoria-linea bg-white p-5">
            <DatoArchivo valor={formatoMoneda(PRECIO_UNICO)} etiqueta="precio histórico" />
          </div>
          <div className="rounded-2xl border border-victoria-linea bg-white p-5">
            <DatoArchivo valor="100 %" etiqueta="vendido" />
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-[1.75rem] border border-victoria-linea bg-white shadow-[0_20px_60px_-45px_rgba(27,35,44,0.45)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-victoria-linea px-5 py-4">
            <p className="font-display text-sm font-bold text-victoria-noche">
              Ficha de lotes · {TOTAL_LOTES} registros
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-victoria-teal/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-victoria-teal-oscuro">
              <Check className="size-3" strokeWidth={3} />
              {LOTES_VENDIDOS} de {TOTAL_LOTES} vendidos
            </span>
          </div>

          <div className="victoria-scroll overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">
                Ficha histórica de los {TOTAL_LOTES} lotes de Villa Victoria: superficie mínima,
                precio histórico y estado
              </caption>
              <thead className="sticky top-0 z-10 bg-victoria-noche text-white">
                <tr>
                  <th
                    scope="col"
                    className="px-2 py-3.5 text-[10px] font-bold uppercase tracking-[0.12em] sm:px-5"
                  >
                    Lote
                  </th>
                  <th
                    scope="col"
                    className="px-2 py-3.5 text-right text-[10px] font-bold uppercase tracking-[0.12em] sm:px-3"
                  >
                    Superficie
                  </th>
                  <th
                    scope="col"
                    className="px-2 py-3.5 text-right text-[10px] font-bold uppercase tracking-[0.12em] sm:px-3"
                  >
                    Precio
                  </th>
                  <th
                    scope="col"
                    className="px-2 py-3.5 text-right text-[10px] font-bold uppercase tracking-[0.12em] sm:px-5"
                  >
                    Estado
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-victoria-linea/80">
                {LOTES.map((lote, indice) => (
                  <tr
                    key={lote.numero}
                    className={`victoria-fila transition-colors duration-200 ${
                      indice % 2 === 1 ? 'bg-victoria-papel/50' : 'bg-white'
                    }`}
                  >
                    <th scope="row" className="px-2 py-3 font-normal sm:px-5">
                      <span className="inline-flex items-center gap-2.5">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-victoria-teal-suave font-display text-[11px] font-bold text-victoria-teal sm:size-7">
                          {lote.numero}
                        </span>
                        <span className="hidden font-display text-sm font-semibold text-victoria-noche sm:inline">
                          Lote {String(lote.numero).padStart(2, '0')}
                        </span>
                      </span>
                    </th>
                    <td className="whitespace-nowrap px-2 py-3 text-right tabular-nums text-victoria-texto sm:px-3">
                      +{formatoEntero(lote.area)} m²
                    </td>
                    <td className="whitespace-nowrap px-2 py-3 text-right font-semibold tabular-nums text-victoria-noche sm:px-3">
                      {formatoMoneda(lote.precio)}
                    </td>
                    <td className="px-2 py-3 text-right sm:px-5">
                      <span
                        className="inline-flex size-6 items-center justify-center rounded-full bg-victoria-teal/10 text-victoria-teal sm:hidden"
                        aria-label="Vendido"
                      >
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      <span className="hidden items-center gap-1 rounded-full bg-victoria-teal/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-victoria-teal-oscuro sm:inline-flex">
                        <Check className="size-2.5" strokeWidth={3} />
                        Vendido
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-3 rounded-2xl border border-victoria-teal/25 bg-victoria-teal-suave/60 p-5 sm:flex-row sm:items-start">
            <Info className="mt-0.5 size-5 shrink-0 text-victoria-teal" />
            <div>
              <p className="text-sm font-semibold text-victoria-noche">
                Precio histórico, no disponibilidad actual
              </p>
              <p className="mt-1 text-sm leading-relaxed text-victoria-texto/80">
                El valor de {formatoMoneda(PRECIO_UNICO)} por lote corresponde al lanzamiento. Los{' '}
                {TOTAL_LOTES} lotes están vendidos: la web conserva el archivo, no una oferta
                vigente.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-victoria-linea bg-white p-5 sm:flex-row sm:items-start">
            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-victoria-teal/10 text-victoria-teal">
              <Check className="size-3.5" strokeWidth={3} />
            </span>
            <div>
              <p className="text-sm font-semibold text-victoria-noche">
                {ESCRITURAS.titulo} · {ESCRITURAS.rango}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-victoria-texto/80">
                {formatoEntero(AREA_TOTAL)} m² de superficie mínima en total. La escrituración
                definitiva sigue su trámite, entre 12 y 16 meses desde la compraventa.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
