import { MapPin, Play } from 'lucide-react'
import { Reveal } from '~/components/ui/reveal'
import { EncabezadoSeccion } from '~/components/victoria/comunes'

/**
 * Video corto del terreno (10 s, vertical, 720p). Se reproduce a demanda:
 * no hay autoplay ni descarga hasta que la persona toca el reproductor.
 */
export function VideoVictoria() {
  return (
    <section
      id="video"
      className="relative scroll-mt-24 overflow-hidden bg-victoria-noche py-20 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_420px_at_20%_10%,rgba(15,139,142,0.25),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <EncabezadoSeccion
              tono="oscuro"
              antetitulo="Video"
              titulo="El terreno en movimiento"
              texto="Un recorrido aéreo de 10 segundos por el terreno del proyecto, en el sector La Victoria. Se ve el paisaje, la vía interna y la traza de los 18 lotes."
            />

            <div className="mt-7 space-y-3">
              <p className="flex items-center gap-3 text-sm text-white/70">
                <span className="flex size-8 items-center justify-center rounded-full bg-victoria-teal/15 text-victoria-teal-claro">
                  <Play className="size-3.5" />
                </span>
                Tomas reales del proyecto · 10 segundos
              </p>
              <p className="flex items-center gap-3 text-sm text-white/70">
                <span className="flex size-8 items-center justify-center rounded-full bg-victoria-teal/15 text-victoria-teal-claro">
                  <MapPin className="size-3.5" />
                </span>
                Pujilí · Cotopaxi · Ecuador
              </p>
            </div>

            <p className="mt-6 max-w-lg text-xs leading-relaxed text-white/40">
              Video vertical optimizado para la web. Se reproduce solo cuando lo activas y no
              descarga datos hasta entonces.
            </p>
          </Reveal>

          <Reveal variante="derecha" delay={0.1}>
            <div className="relative mx-auto w-full max-w-[330px]">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2.6rem] bg-gradient-to-br from-victoria-teal/30 via-transparent to-victoria-teal-claro/20 blur-2xl"
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.65)] backdrop-blur">
                <div className="overflow-hidden rounded-[1.55rem] bg-victoria-noche">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster="/img/victoria/video-poster.jpg"
                    className="aspect-[9/16] h-full w-full object-cover"
                    aria-label="Recorrido aéreo del terreno de Villa Victoria en Pujilí"
                  >
                    <source src="/video/villa-victoria.mp4" type="video/mp4" />
                    Tu navegador no admite la reproducción de video.
                  </video>
                </div>
              </div>
              <span className="absolute -right-2 -top-2 inline-flex items-center gap-1.5 rounded-full bg-victoria-teal px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-white shadow-lg">
                <Play className="size-3" />
                10 s
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
