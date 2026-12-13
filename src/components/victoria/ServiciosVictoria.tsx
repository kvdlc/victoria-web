import type { LucideIcon } from 'lucide-react'
import { Droplets, Route, ShieldCheck, Trees, Waves, Zap } from 'lucide-react'
import { SERVICIOS, type ServicioVictoria } from '~/data/victoria'
import { Reveal } from '~/components/ui/reveal'
import { EncabezadoSeccion } from '~/components/victoria/comunes'

const ICONOS: Record<ServicioVictoria['icono'], LucideIcon> = {
  luz: Zap,
  agua: Droplets,
  alcantarillado: Waves,
  vias: Route,
  privacidad: ShieldCheck,
  entorno: Trees,
}

export function ServiciosVictoria() {
  return (
    <section id="servicios" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-16">
          <EncabezadoSeccion
            antetitulo="Servicios y entorno"
            titulo={
              <>
                Servicios básicos,
                <br className="hidden sm:block" /> resueltos
              </>
            }
            texto="Luz, agua potable, alcantarillado y vías delimitadas dentro de una urbanización privada. La infraestructura quedó lista para que cada propietario piense en su casa."
          />
          <div className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-victoria-linea pt-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-victoria-texto/60 sm:grid-cols-3 lg:border-t-0 lg:pt-0">
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-victoria-teal" />
              Luz eléctrica
            </span>
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-victoria-teal" />
              Agua potable
            </span>
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-victoria-teal" />
              Alcantarillado
            </span>
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-victoria-teal" />
              Vías delimitadas
            </span>
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-victoria-teal" />
              Urbanización privada
            </span>
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-victoria-teal" />
              Entorno natural
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICIOS.map((servicio, indice) => {
            const Icono = ICONOS[servicio.icono]
            return (
              <Reveal key={servicio.titulo} delay={indice * 0.06}>
                <div className="group h-full rounded-3xl border border-victoria-linea bg-victoria-papel/50 p-6 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-victoria-teal/35 hover:bg-white hover:shadow-xl hover:shadow-victoria-noche/5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-victoria-teal/10 text-victoria-teal transition-colors duration-500 group-hover:bg-victoria-teal group-hover:text-white">
                      <Icono className="size-5" />
                    </span>
                    <span className="font-display text-[10px] font-bold tracking-[0.16em] text-victoria-texto/35">
                      {String(indice + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-victoria-noche">
                    {servicio.titulo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-victoria-texto/80">
                    {servicio.texto}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <Reveal>
            <figure className="relative h-[260px] overflow-hidden rounded-[1.75rem] bg-victoria-noche sm:h-[320px]">
              <img
                src="/img/victoria/equipo-obra.jpg"
                alt="Equipo de obra de Villa Victoria junto a los paneles solares del proyecto"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-victoria-noche/85 via-transparent to-transparent"
              />
              <figcaption className="absolute inset-x-5 bottom-5">
                <p className="font-display text-base font-bold text-white">
                  Infraestructura y equipo
                </p>
                <p className="mt-1 text-[11px] text-white/70">
                  El trabajo técnico detrás de los servicios
                </p>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.08}>
            <figure className="relative h-[260px] overflow-hidden rounded-[1.75rem] bg-victoria-noche sm:h-[320px]">
              <img
                src="/img/victoria/familia-bosque.jpg"
                alt="Familia disfrutando de un entorno natural arbolado"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-victoria-noche/85 via-transparent to-transparent"
              />
              <figcaption className="absolute inset-x-5 bottom-5">
                <p className="font-display text-base font-bold text-white">
                  Espacio, orden y seguridad
                </p>
                <p className="mt-1 text-[11px] text-white/70">
                  La vida privada que propone Villa Victoria
                </p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
