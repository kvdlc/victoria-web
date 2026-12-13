import { Mail, Phone } from 'lucide-react'
import { sitio } from '~/data/site'
import { EQUIPO } from '~/data/victoria'
import { Reveal } from '~/components/ui/reveal'
import { EncabezadoSeccion } from '~/components/victoria/comunes'

const TONOS = [
  'from-victoria-teal to-victoria-teal-oscuro',
  'from-victoria-noche to-victoria-noche-suave',
  'from-victoria-teal-claro to-victoria-teal',
]

export function EquipoVictoria() {
  return (
    <section id="equipo" className="scroll-mt-24 bg-victoria-papel py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EncabezadoSeccion
            antetitulo="Equipo"
            titulo="Las personas detrás de Villa Victoria"
            texto="Un equipo pequeño acompañó la comercialización, la gerencia y la obra del proyecto. Hoy sigue disponible para el próximo lanzamiento."
          />
          <p className="shrink-0 text-[11px] font-bold uppercase tracking-[0.14em] text-victoria-texto/60">
            3 personas · Pujilí
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EQUIPO.map((persona, indice) => (
            <Reveal key={persona.nombre} delay={indice * 0.08}>
              <article className="group flex h-full flex-col rounded-[1.75rem] border border-victoria-linea bg-white p-6 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-victoria-teal/35 hover:shadow-2xl hover:shadow-victoria-noche/10">
                <div className="flex items-center gap-4">
                  {persona.foto ? (
                    <img
                      src={persona.foto}
                      alt={`Retrato de ${persona.nombre}`}
                      width={72}
                      height={72}
                      loading="lazy"
                      className="size-16 rounded-2xl object-cover"
                    />
                  ) : (
                    <span
                      className={`flex size-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${TONOS[indice % TONOS.length]} font-display text-xl font-extrabold text-white shadow-lg shadow-victoria-noche/15`}
                      aria-hidden="true"
                    >
                      {persona.iniciales}
                    </span>
                  )}
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold leading-tight text-victoria-noche">
                      {persona.nombre}
                    </h3>
                    <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-victoria-teal">
                      {persona.cargo}
                    </p>
                  </div>
                </div>

                <p className="mt-5 flex-1 text-sm leading-relaxed text-victoria-texto/80">
                  {persona.descripcion}
                </p>

                {persona.nombre === sitio.asesora ? (
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-victoria-linea pt-4">
                    <a
                      href={`tel:+${sitio.telefonoLlamadas}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-victoria-teal/10 px-3 py-1.5 text-[11px] font-semibold text-victoria-teal transition-colors hover:bg-victoria-teal hover:text-white"
                    >
                      <Phone className="size-3" />
                      {sitio.telefonoMostrar}
                    </a>
                    <a
                      href={`mailto:${sitio.email}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-victoria-teal/10 px-3 py-1.5 text-[11px] font-semibold text-victoria-teal transition-colors hover:bg-victoria-teal hover:text-white"
                    >
                      <Mail className="size-3" />
                      Correo
                    </a>
                  </div>
                ) : (
                  <p className="mt-5 border-t border-victoria-linea pt-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-victoria-texto/40">
                    Equipo del proyecto
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
