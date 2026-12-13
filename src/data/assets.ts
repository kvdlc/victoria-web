import { PROYECTOS } from '~/config/proyectos'

const proyecto = PROYECTOS.victoria!

/** Assets de marca de Villa Victoria. */
export const assets = {
  logos: {
    principal: proyecto.logoPrincipal,
    blanco: proyecto.logoClaro,
    color: proyecto.logo,
    badge: proyecto.logoBadge,
  },
  favicon: '/img/victoria/favicon.png',
  hero: proyecto.hero,
  og: proyecto.seo.imagen,
} as const
