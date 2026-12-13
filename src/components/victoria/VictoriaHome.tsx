import { ContactoVictoria } from '~/components/victoria/ContactoVictoria'
import { EquipoVictoria } from '~/components/victoria/EquipoVictoria'
import { FichaVictoria } from '~/components/victoria/FichaVictoria'
import { GaleriaVictoria } from '~/components/victoria/GaleriaVictoria'
import { HeroVictoria } from '~/components/victoria/HeroVictoria'
import { PlanoVictoria } from '~/components/victoria/PlanoVictoria'
import { ProyectoVictoria } from '~/components/victoria/ProyectoVictoria'
import { ServiciosVictoria } from '~/components/victoria/ServiciosVictoria'
import { UbicacionVictoria } from '~/components/victoria/UbicacionVictoria'
import { VideoVictoria } from '~/components/victoria/VideoVictoria'

/**
 * Landing de archivo de Villa Victoria.
 *
 * Orden editorial: presentación → proyecto → plano → ficha histórica →
 * servicios → galería → ubicación → equipo → contacto para el próximo proyecto.
 */
export function VictoriaHome() {
  return (
    <main className="overflow-x-hidden bg-victoria-papel">
      <HeroVictoria />
      <ProyectoVictoria />
      <PlanoVictoria />
      <FichaVictoria />
      <ServiciosVictoria />
      <GaleriaVictoria />
      <VideoVictoria />
      <UbicacionVictoria />
      <EquipoVictoria />
      <ContactoVictoria />
    </main>
  )
}
