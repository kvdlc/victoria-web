import { createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, ShieldCheck } from 'lucide-react'
import { sitio } from '~/data/site'

export const Route = createFileRoute('/politica-de-privacidad')({
  head: () => ({
    meta: [
      { title: `Política de privacidad · ${sitio.nombre}` },
      {
        name: 'description',
        content: `Cómo trata ${sitio.nombre} los datos personales que recibimos a través del formulario de contacto.`,
      },
      { name: 'robots', content: 'noindex, follow' },
    ],
    links: [{ rel: 'canonical', href: `${sitio.dominio}/politica-de-privacidad` }],
  }),
  component: PoliticaPrivacidad,
})

const secciones: Array<{ titulo: string; parrafos: string[]; lista?: string[] }> = [
  {
    titulo: '1. Responsable del tratamiento',
    parrafos: [
      `El responsable del tratamiento de tus datos personales es ${sitio.nombre}, con domicilio en ${sitio.direccion}.`,
      `Para cualquier consulta sobre esta política puedes escribir a ${sitio.email} o ${sitio.emailAlt}, o llamar al ${sitio.telefonoMostrar}.`,
    ],
  },
  {
    titulo: '2. Datos que recopilamos',
    parrafos: [
      'Recopilamos únicamente los datos que tú nos entregas de forma voluntaria a través del formulario de contacto:',
    ],
    lista: [
      'Nombre y apellido.',
      'Número de teléfono.',
      'Correo electrónico.',
      'Mensaje o consulta (opcional).',
      'Autorización de contacto.',
    ],
  },
  {
    titulo: '3. Para qué usamos tus datos',
    parrafos: ['Usamos tus datos exclusivamente para:'],
    lista: [
      'Contactarte y responder tu solicitud de información.',
      'Informarte sobre el próximo proyecto de Villa Victoria cuando esté disponible.',
      'Responder consultas sobre el archivo comercial de Villa Victoria.',
      'Cumplir obligaciones legales o contractuales cuando corresponda.',
    ],
  },
  {
    titulo: '4. Base legal y consentimiento',
    parrafos: [
      'Tratamos tus datos sobre la base de tu consentimiento libre, previo, expreso e informado, que otorgas al marcar la casilla de aceptación del formulario, conforme a la Ley Orgánica de Protección de Datos Personales del Ecuador (LOPDP).',
      'No vendemos, alquilamos ni cedemos tus datos a terceros para fines publicitarios ajenos al proyecto.',
    ],
  },
  {
    titulo: '5. Conservación de los datos',
    parrafos: [
      'Conservamos tus datos mientras dure la relación comercial o mientras exista interés en el próximo proyecto, y durante el tiempo necesario para cumplir obligaciones legales. Puedes solicitar su eliminación en cualquier momento.',
    ],
  },
  {
    titulo: '6. Tus derechos',
    parrafos: [
      `Como titular de los datos puedes ejercer los derechos de acceso, rectificación y actualización, eliminación, oposición, suspensión y portabilidad. Para hacerlo, escríbenos a ${sitio.email} y acredita tu identidad.`,
      'También puedes presentar una reclamación ante la autoridad de protección de datos personales del Ecuador.',
    ],
  },
  {
    titulo: '7. Cookies y medición',
    parrafos: [
      'El sitio puede utilizar cookies técnicas necesarias para su funcionamiento y herramientas de medición de campañas, como el píxel de Meta, cuando esté activo. Estas herramientas no acceden a los datos que escribes en el formulario.',
    ],
  },
  {
    titulo: '8. Seguridad',
    parrafos: [
      'Aplicamos medidas técnicas y organizativas razonables para proteger tus datos contra acceso no autorizado, pérdida o alteración. El formulario envía la información por conexión cifrada (HTTPS) al CRM de Blis Corp, que la remite al equipo comercial del proyecto.',
    ],
  },
  {
    titulo: '9. Estado del proyecto',
    parrafos: [
      'Villa Victoria está 100 % vendido: el formulario no reserva lotes ni consulta disponibilidad. Su único fin es registrar tu interés en el próximo proyecto de la marca.',
    ],
  },
  {
    titulo: '10. Cambios y contacto',
    parrafos: [
      'Podemos actualizar esta política para reflejar cambios normativos o de operación. La versión vigente estará siempre publicada en esta página con su fecha de actualización.',
      `Si tienes dudas sobre el tratamiento de tus datos, escríbenos a ${sitio.email} o ${sitio.emailAlt}, o llámanos al ${sitio.telefonoMostrar}.`,
    ],
  },
]

function PoliticaPrivacidad() {
  return (
    <main className="bg-victoria-papel pb-20 pt-28 sm:pt-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-victoria-teal/80 transition-colors hover:text-victoria-teal-oscuro"
        >
          <ArrowLeft className="size-4" />
          Volver al inicio
        </a>

        <span className="mt-8 mb-4 inline-flex items-center gap-1.5 rounded-full border border-victoria-teal/25 bg-victoria-teal/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-victoria-teal">
          <ShieldCheck className="size-3.5" />
          Información legal
        </span>
        <h1 className="titulo-seccion texto-balanceado text-victoria-noche">
          Política de privacidad
        </h1>
        <p className="mt-4 text-sm text-victoria-texto/55">
          Última actualización: diciembre de 2026.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-victoria-texto">
          En {sitio.nombre} cuidamos tus datos. Aquí te explicamos qué información recibimos, para
          qué la usamos y cómo puedes ejercer tus derechos.
        </p>

        <div className="mt-10 space-y-8 rounded-3xl border border-victoria-linea bg-white p-6 shadow-xl shadow-victoria-noche/5 sm:p-10">
          {secciones.map((seccion) => (
            <section key={seccion.titulo}>
              <h2 className="font-display text-lg font-bold text-victoria-noche">
                {seccion.titulo}
              </h2>
              {seccion.parrafos.map((parrafo) => (
                <p key={parrafo} className="mt-3 text-sm leading-relaxed text-victoria-texto">
                  {parrafo}
                </p>
              ))}
              {seccion.lista ? (
                <ul className="mt-3 space-y-2">
                  {seccion.lista.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm leading-relaxed text-victoria-texto"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rotate-45 bg-victoria-teal"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 rounded-2xl border border-victoria-linea bg-white/70 p-5 text-center text-sm text-victoria-texto sm:flex-row sm:text-left">
          <p>¿Tienes preguntas sobre tus datos? El equipo de {sitio.nombre} te responde.</p>
          <a
            href={`mailto:${sitio.email}`}
            className="font-semibold text-victoria-teal underline decoration-victoria-teal/40 underline-offset-4 hover:text-victoria-teal-oscuro"
          >
            {sitio.email}
          </a>
        </div>
      </div>
    </main>
  )
}
