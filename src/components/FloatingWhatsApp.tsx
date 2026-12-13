import { mensajeInfo, urlWhatsapp } from '~/data/site'
import { WhatsAppIcon } from '~/components/WhatsAppIcon'

export function FloatingWhatsApp() {
  return (
    <a
      href={urlWhatsapp(mensajeInfo())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir al equipo de Villa Victoria por WhatsApp"
      className="wa-flotante fixed bottom-5 left-5 right-auto z-40 flex size-14 sm:left-auto sm:right-5 items-center justify-center rounded-full bg-wa text-white shadow-xl shadow-wa/40 transition-transform duration-500 ease-out hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-victoria-teal focus-visible:ring-offset-2"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  )
}
