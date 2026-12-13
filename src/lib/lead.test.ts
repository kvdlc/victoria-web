import { describe, expect, it } from 'vitest'
import {
  componerMensajeLead,
  MENSAJE_MAX,
  normalizarPresupuesto,
  normalizarTelefonoEc,
} from './lead'

describe('payload del lead', () => {
  it('envía "No definido" cuando no hay presupuesto', () => {
    expect(normalizarPresupuesto()).toBe('No definido')
    expect(normalizarPresupuesto('   ')).toBe('No definido')
    expect(normalizarPresupuesto('Próximo proyecto')).toBe('Próximo proyecto')
  })

  it('normaliza los teléfonos de Villa Victoria a E.164', () => {
    expect(normalizarTelefonoEc('098 3326 533')).toBe('593983326533')
    expect(normalizarTelefonoEc('098 0235 435')).toBe('593980235435')
    expect(normalizarTelefonoEc('0983326533')).toBe('593983326533')
    expect(normalizarTelefonoEc('+593 98 332 6533')).toBe('593983326533')
  })

  it('recorta el mensaje al máximo que acepta la API', () => {
    expect(componerMensajeLead('  hola  ')).toBe('hola')
    expect(componerMensajeLead('x'.repeat(1200)).length).toBe(MENSAJE_MAX)
    expect(componerMensajeLead(undefined)).toBe('')
  })
})
