import type { ReactNode } from 'react'
import { BadgeCheck, Check } from 'lucide-react'
import { cn } from '~/lib/utils'

/**
 * Sello de estado del proyecto. Se reutiliza en el hero, la ficha, el footer y
 * el contacto para que el mensaje "Proyecto vendido · 100 %" sea consistente.
 */
export function SelloVendido({
  className,
  tono = 'claro',
}: {
  className?: string
  tono?: 'claro' | 'oscuro'
}) {
  return (
    <span className={cn('sello-vendido', tono === 'oscuro' && 'sello-vendido--oscuro', className)}>
      <BadgeCheck
        className={cn(
          'size-4 shrink-0',
          tono === 'claro' ? 'text-victoria-teal' : 'text-victoria-teal-claro',
        )}
      />
      Proyecto vendido · 100 %
    </span>
  )
}

/** Encabezado editorial de sección: antetítulo, título y bajada. */
export function EncabezadoSeccion({
  antetitulo,
  titulo,
  texto,
  alineacion = 'izquierda',
  tono = 'claro',
  className,
}: {
  antetitulo: string
  titulo: ReactNode
  texto?: ReactNode
  alineacion?: 'izquierda' | 'centro'
  tono?: 'claro' | 'oscuro'
  className?: string
}) {
  return (
    <div className={cn('max-w-2xl', alineacion === 'centro' && 'mx-auto text-center', className)}>
      <p
        className={cn(
          'font-display text-[11px] font-bold uppercase tracking-[0.2em]',
          tono === 'claro' ? 'text-victoria-teal' : 'text-victoria-teal-claro',
        )}
      >
        {antetitulo}
      </p>
      <h2
        className={cn(
          'titulo-seccion texto-balanceado mt-3',
          tono === 'claro' ? 'text-victoria-noche' : 'text-white',
        )}
      >
        {titulo}
      </h2>
      {texto ? (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed sm:text-lg',
            tono === 'claro' ? 'text-victoria-texto' : 'text-white/70',
          )}
        >
          {texto}
        </p>
      ) : null}
    </div>
  )
}

/** Dato suelto con número grande y etiqueta; se usa en las franjas de cifras. */
export function DatoArchivo({
  valor,
  etiqueta,
  tono = 'claro',
}: {
  valor: string
  etiqueta: string
  tono?: 'claro' | 'oscuro'
}) {
  return (
    <div className="min-w-0">
      <p
        className={cn(
          'font-display text-2xl font-extrabold leading-none tracking-tight sm:text-3xl',
          tono === 'claro' ? 'text-victoria-noche' : 'text-white',
        )}
      >
        {valor}
      </p>
      <p
        className={cn(
          'mt-2 text-[11px] font-semibold uppercase leading-snug tracking-[0.12em]',
          tono === 'claro' ? 'text-victoria-texto/80' : 'text-white/55',
        )}
      >
        {etiqueta}
      </p>
    </div>
  )
}

/** Lista de checks con el teal de marca. */
export function ListaChecks({
  items,
  tono = 'claro',
}: {
  items: string[]
  tono?: 'claro' | 'oscuro'
}) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            'flex items-start gap-2.5 text-sm leading-relaxed',
            tono === 'claro' ? 'text-victoria-texto' : 'text-white/75',
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full',
              tono === 'claro'
                ? 'bg-victoria-teal/10 text-victoria-teal'
                : 'bg-white/15 text-victoria-teal-claro',
            )}
          >
            <Check className="size-2.5" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}
