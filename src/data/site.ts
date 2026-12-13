import { PROYECTOS } from '~/config/proyectos'

const proyecto = PROYECTOS.victoria!

/**
 * Datos de contacto y marca que consumen todos los componentes.
 *
 * Es un objeto plano: la instancia es de un solo proyecto (Villa Victoria) y no
 * hay override remoto, así que no hace falta resolver getters en cada render.
 */
export const sitio = {
  slug: proyecto.slug,
  nombre: proyecto.nombre,
  eslogan: proyecto.eslogan,
  host: proyecto.dominio,
  dominio: proyecto.web,
  titulo: proyecto.titulo,
  descripcion: proyecto.descripcion,
  direccion: proyecto.ubicacion,
  ubicacionCorta: proyecto.ubicacionCorta,
  telefonoWa: proyecto.telefonoWa,
  telefonoWaAlt: proyecto.telefonoWaAlt,
  telefonoMostrar: proyecto.telefonoMostrar,
  telefonoMostrarAlt: proyecto.telefonoMostrarAlt,
  telefonoLlamadas: proyecto.telefonoLlamadas,
  email: proyecto.email,
  emailAlt: proyecto.emailAlt,
  web: proyecto.web,
  estatus: proyecto.estatus,
  colores: proyecto.colores,
  geo: proyecto.geo,
  mapaQuery: proyecto.mapaQuery,
  asesora: proyecto.asesora.nombre,
  cargoAsesora: proyecto.asesora.cargo,
}

export function urlWhatsapp(mensaje: string, numero: string = sitio.telefonoWa): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`
}

export function mensajeInfo(nombre?: string): string {
  return [
    'Hola 👋, quiero información sobre el próximo proyecto de Villa Victoria.',
    nombre ? `Soy ${nombre}.` : '',
  ]
    .filter(Boolean)
    .join(' ')
}
