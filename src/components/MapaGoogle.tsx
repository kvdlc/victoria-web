import { useState } from 'react'
import { Hand, Lock, Minus, Plus } from 'lucide-react'
import { cn } from '~/lib/utils'

interface MapaGoogleProps {
  /** Consulta cruda: "lat,lng" o una dirección. Se codifica dentro del componente. */
  consulta: string
  titulo: string
  /** Clases del contenedor (alto, bordes, radios). */
  className?: string
  zoomInicial?: number
  /** Botones + / − superpuestos. */
  controlesZoom?: boolean
  /**
   * Imagen estática de respaldo que se pinta detrás del iframe. Si Google
   * Maps tarda o no carga, la sección igual muestra un mapa real de la zona.
   */
  poster?: string
}

const ZOOM_MIN = 4
const ZOOM_MAX = 19

/**
 * Mapa embebido de Google con dos mejoras de usabilidad:
 *
 * - En desktop muestra controles de zoom propios (+ / −) sobre el iframe.
 * - En móvil el iframe arranca bloqueado (pointer-events: none) con un overlay
 *   que se toca para activarlo. Así un swipe vertical sigue haciendo scroll de
 *   la página en lugar de quedar atrapado por el mapa. Un botón "Bloquear mapa"
 *   devuelve el control a la página.
 */
export function MapaGoogle({
  consulta,
  titulo,
  className,
  zoomInicial = 14,
  controlesZoom = true,
  poster,
}: MapaGoogleProps) {
  const [zoom, setZoom] = useState(zoomInicial)
  const [activo, setActivo] = useState(false)

  const mapaEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
    consulta,
  )}&z=${zoom}&hl=es&output=embed&gestureHandling=cooperative`

  const cambiarZoom = (delta: number) => {
    setZoom((actual) => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, actual + delta)))
  }

  return (
    <div className={cn('relative overflow-hidden bg-victoria-teal-suave/60', className)}>
      {poster ? (
        <img
          src={poster}
          alt={`Mapa de referencia: ${titulo}`}
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
      ) : null}
      <iframe
        key={zoom}
        title={titulo}
        src={mapaEmbed}
        className={cn(
          'relative h-full w-full border-0',
          !activo && 'pointer-events-none sm:pointer-events-auto',
        )}
        loading="eager"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />

      {controlesZoom && (
        <div className="absolute right-3 top-3 z-20 hidden flex-col overflow-hidden rounded-xl border border-victoria-teal/20 bg-white/95 text-victoria-noche shadow-lg shadow-victoria-noche/15 backdrop-blur sm:flex">
          <button
            type="button"
            onClick={() => cambiarZoom(1)}
            disabled={zoom >= ZOOM_MAX}
            aria-label="Acercar el mapa"
            title="Acercar"
            className="flex size-10 items-center justify-center transition-colors hover:bg-victoria-teal/10 hover:text-victoria-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-victoria-teal disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus className="size-4" aria-hidden="true" />
          </button>
          <span className="mx-2 h-px bg-victoria-linea" aria-hidden="true" />
          <button
            type="button"
            onClick={() => cambiarZoom(-1)}
            disabled={zoom <= ZOOM_MIN}
            aria-label="Alejar el mapa"
            title="Alejar"
            className="flex size-10 items-center justify-center transition-colors hover:bg-victoria-teal/10 hover:text-victoria-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-victoria-teal disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Minus className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Overlay móvil: se toca una vez para habilitar el arrastre del mapa. */}
      {!activo && (
        <button
          type="button"
          onClick={() => setActivo(true)}
          aria-label="Activar el mapa interactivo. Después podrás arrastrarlo."
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-victoria-noche/45 px-6 text-center backdrop-blur-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-victoria-teal sm:hidden"
        >
          <span className="flex size-11 items-center justify-center rounded-full border border-victoria-teal/50 bg-victoria-noche/70 text-victoria-teal-claro shadow-lg shadow-victoria-noche/40">
            <Hand className="size-5" aria-hidden="true" />
          </span>
          <span className="rounded-full bg-victoria-noche/80 px-4 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur">
            Toca para mover el mapa
          </span>
          <span className="max-w-[16rem] rounded-full bg-victoria-noche/75 px-3 py-1 text-[11px] leading-relaxed text-white/90">
            Así el scroll de la página no se queda atrapado.
          </span>
        </button>
      )}

      {activo && (
        <button
          type="button"
          onClick={() => setActivo(false)}
          className="absolute left-2 top-2 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-victoria-noche/80 px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg backdrop-blur transition-colors hover:border-victoria-teal hover:text-victoria-teal-claro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-victoria-teal sm:hidden"
        >
          <Lock className="size-3" aria-hidden="true" />
          Bloquear mapa
        </button>
      )}

      <span className="sr-only" role="status" aria-live="polite">
        Nivel de zoom {zoom}
      </span>
    </div>
  )
}
