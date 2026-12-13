import { createFileRoute } from '@tanstack/react-router'
import { VictoriaHome } from '~/components/victoria/VictoriaHome'
import { sitio } from '~/data/site'

export const Route = createFileRoute('/')({
  head: () => ({
    links: [{ rel: 'canonical', href: `${sitio.dominio}/` }],
  }),
  component: VictoriaHome,
})
