import { useEffect, useState } from 'react'
import { useRouterState } from '@tanstack/react-router'
import { ChevronRight, Menu, Phone, X } from 'lucide-react'
import { mensajeInfo, sitio, urlWhatsapp } from '~/data/site'
import { assets } from '~/data/assets'
import { cn } from '~/lib/utils'
import { WhatsAppIcon } from '~/components/WhatsAppIcon'

const ENLACES = [
  { href: '#proyecto', label: 'El proyecto', numero: '01' },
  { href: '#plano', label: 'Plano de lotes', numero: '02' },
  { href: '#ficha', label: 'Ficha histórica', numero: '03' },
  { href: '#servicios', label: 'Servicios', numero: '04' },
  { href: '#galeria', label: 'Galería', numero: '05' },
  { href: '#ubicacion', label: 'Ubicación', numero: '06' },
  { href: '#equipo', label: 'Equipo', numero: '07' },
  { href: '#contacto', label: 'Contacto', numero: '08' },
]

/**
 * Navegación de Villa Victoria.
 *
 * Sobre el hero oscuro la barra es transparente y usa el logo blanco; al
 * scrollear (o fuera de la home) pasa a blanco con el logo a color.
 */
export function NavbarVictoria() {
  const [abierto, setAbierto] = useState(false)
  const [conFondo, setConFondo] = useState(false)
  const [progreso, setProgreso] = useState(0)
  const [activo, setActivo] = useState('')
  const enInicio = useRouterState({ select: (estado) => estado.location.pathname === '/' })
  const prefijo = enInicio ? '' : '/'
  const solido = !enInicio || conFondo || abierto

  useEffect(() => {
    const alScrollear = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      setConFondo(window.scrollY > 24)
      setProgreso(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    alScrollear()
    window.addEventListener('scroll', alScrollear, { passive: true })
    return () => window.removeEventListener('scroll', alScrollear)
  }, [])

  useEffect(() => {
    if (!enInicio) return
    const secciones = ENLACES.map((enlace) => document.querySelector(enlace.href)).filter(
      (el): el is HTMLElement => Boolean(el),
    )
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) setActivo(`#${entrada.target.id}`)
        }
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    secciones.forEach((seccion) => observador.observe(seccion))
    return () => observador.disconnect()
  }, [enInicio])

  useEffect(() => {
    document.body.style.overflow = abierto ? 'hidden' : ''
    document.body.classList.toggle('menu-movil-abierto', abierto)
    return () => {
      document.body.style.overflow = ''
      document.body.classList.remove('menu-movil-abierto')
    }
  }, [abierto])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-all duration-300',
          solido
            ? 'border-b border-victoria-linea/80 bg-white/95 shadow-[0_10px_30px_-24px_rgba(27,35,44,0.55)] backdrop-blur-xl'
            : 'border-b border-white/10 bg-victoria-noche/20 backdrop-blur-md',
        )}
      >
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-victoria-teal/10">
          <div
            className="h-full bg-gradient-to-r from-victoria-teal to-victoria-teal-claro transition-[width] duration-150 ease-out"
            style={{ width: `${progreso}%` }}
          />
        </div>

        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href={`${prefijo}#inicio`}
            className="group flex min-w-0 items-center gap-3"
            onClick={() => setAbierto(false)}
            aria-label={`${sitio.nombre} — inicio`}
          >
            <img
              src={solido ? assets.logos.principal : assets.logos.blanco}
              alt=""
              width={180}
              height={77}
              className="h-10 w-auto max-w-[150px] shrink-0 object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:h-11 sm:max-w-[180px]"
            />
            <span
              className={cn(
                'hidden min-w-0 border-l pl-3 xl:block',
                solido ? 'border-victoria-linea' : 'border-white/20',
              )}
            >
              <span
                className={cn(
                  'block truncate text-[10px] font-semibold uppercase tracking-[0.18em]',
                  solido ? 'text-victoria-texto/70' : 'text-white/70',
                )}
              >
                {sitio.ubicacionCorta}
              </span>
              <span
                className={cn(
                  'mt-0.5 block truncate text-[10px] font-medium',
                  solido ? 'text-victoria-texto/50' : 'text-white/45',
                )}
              >
                {sitio.eslogan}
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Secciones del proyecto">
            {ENLACES.map((enlace) => {
              const esActivo = activo === enlace.href
              return (
                <a
                  key={enlace.href}
                  href={`${prefijo}${enlace.href}`}
                  className={cn(
                    'relative rounded-full px-2.5 py-2 text-[13px] font-semibold transition-colors duration-200',
                    solido
                      ? esActivo
                        ? 'text-victoria-teal'
                        : 'text-victoria-noche/75 hover:bg-victoria-teal/5 hover:text-victoria-noche'
                      : esActivo
                        ? 'text-victoria-teal-claro'
                        : 'text-white/80 hover:bg-white/10 hover:text-white',
                  )}
                >
                  {enlace.label}
                  {esActivo ? (
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full',
                        solido ? 'bg-victoria-teal' : 'bg-victoria-teal-claro',
                      )}
                    />
                  ) : null}
                </a>
              )
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={urlWhatsapp(mensajeInfo())}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-victoria-teal px-4 py-2.5 text-[13px] font-bold text-white shadow-lg shadow-victoria-teal/20 transition-all duration-300 hover:bg-victoria-teal-oscuro hover:shadow-victoria-teal/30 sm:inline-flex"
            >
              <WhatsAppIcon className="size-4" />
              Hablemos
            </a>

            <button
              type="button"
              onClick={() => setAbierto((valor) => !valor)}
              aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={abierto}
              className={cn(
                'inline-flex size-10 items-center justify-center rounded-full border transition-colors duration-200 xl:hidden',
                solido
                  ? 'border-victoria-linea bg-white text-victoria-noche hover:border-victoria-teal/40 hover:text-victoria-teal'
                  : 'border-white/25 bg-white/10 text-white hover:bg-white/20',
              )}
            >
              {abierto ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil a pantalla completa, fuera del header para que el blur no
          confine el position: fixed. */}
      <div
        className={cn(
          'fixed inset-x-0 bottom-0 top-20 z-30 overflow-y-auto bg-victoria-papel transition-all duration-300 xl:hidden',
          abierto ? 'visible opacity-100' : 'invisible opacity-0',
        )}
      >
        <nav className="flex min-h-full flex-col px-6 pb-10 pt-6" aria-label="Menú móvil">
          <div className="flex flex-col">
            {ENLACES.map((enlace, indice) => (
              <a
                key={enlace.href}
                href={`${prefijo}${enlace.href}`}
                onClick={() => setAbierto(false)}
                style={{ transitionDelay: `${indice * 25}ms` }}
                className="flex items-center justify-between border-b border-victoria-linea py-3.5"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-display text-[10px] font-bold tracking-[0.18em] text-victoria-teal/60">
                    {enlace.numero}
                  </span>
                  <span className="font-display text-xl font-extrabold tracking-tight text-victoria-noche">
                    {enlace.label}
                  </span>
                </span>
                <ChevronRight className="size-5 text-victoria-teal/45" />
              </a>
            ))}
          </div>

          <div className="mt-auto space-y-3 pt-8">
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-victoria-texto/60">
              Proyecto vendido · 100 % · Escrituras en proceso
            </p>
            <a
              href={urlWhatsapp(mensajeInfo())}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setAbierto(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-victoria-teal px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-victoria-teal/25"
            >
              <WhatsAppIcon className="size-5" />
              Hablar con el equipo
            </a>
            <a
              href={`tel:+${sitio.telefonoLlamadas}`}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-victoria-linea bg-white px-5 py-3.5 text-sm font-bold text-victoria-noche"
            >
              <Phone className="size-4 text-victoria-teal" />
              {sitio.telefonoMostrar}
            </a>
          </div>
        </nav>
      </div>
    </>
  )
}
