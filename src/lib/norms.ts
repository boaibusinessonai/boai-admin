// Admin › Construction norms (Admin/CON-NORMS, Mia 2026-12-11): BOAI's default thumb rules for Construction "Work it out", 12 kinds of
// work. Read with admin.est_norms; one rule saved with admin.save_est_norm (owner / finance, with a reason). Pure rules for the page.
export const MATERIALS = [
  { key: 'bricks', unit: 'nos' }, { key: 'cement', unit: 'bags' }, { key: 'sand', unit: 'cft' }, { key: 'chips', unit: 'cft' }, { key: 'steel', unit: 'kg' },
  { key: 'tiles', unit: 'sq ft' }, { key: 'putty', unit: 'kg' }, { key: 'primer', unit: 'litre' }, { key: 'paint', unit: 'litre' }, { key: 'chemical', unit: 'kg' },
] as const
export type Norm = { key: string; name: string; unit: 'sqm' | 'cum'; inputs: string[]; material: Record<string, number>; wastagePct: number; active: boolean; updatedAt?: string; ownCount: number }
export type NormForm = { name: string; material: Record<string, string>; wastagePct: string }

export const formOf = (n: Norm): NormForm => ({ name: n.name, wastagePct: String(n.wastagePct),
  material: Object.fromEntries(MATERIALS.map((m) => [m.key, n.material[m.key] != null ? String(n.material[m.key]) : ''])) })

const num = (typed: string) => (typed.trim() === '' ? 0 : Number(typed.trim()))
/** What is wrong with a form, or null: a name, material numbers 0 to 100000 (up to 6 decimals), at least one, wastage 0 to 50. */
export function problem(f: NormForm): string | null {
  if (!f.name.trim() || f.name.trim().length > 60) return 'Give the work a name (up to 60 letters).'
  for (const m of MATERIALS) {
    const v = num(f.material[m.key] ?? '')
    if (!Number.isFinite(v) || v < 0 || v > 100000) return `${m.key}: a number from 0 to 100000.`
  }
  if (!MATERIALS.some((m) => num(f.material[m.key] ?? '') > 0)) return 'Put at least one material.'
  const w = num(f.wastagePct)
  if (f.wastagePct.trim() === '' || !Number.isFinite(w) || w < 0 || w > 50) return 'Wastage is 0 to 50%.'
  return null
}
/** The body admin.save_est_norm takes (a zero material is left out). */
export function payload(key: string, f: NormForm) {
  const material: Record<string, number> = {}
  for (const m of MATERIALS) { const v = num(f.material[m.key] ?? ''); if (v > 0) material[m.key] = v }
  return { key, name: f.name.trim(), material, wastagePct: num(f.wastagePct) }
}
/** Whether the form differs from the saved rule. */
export function changed(n: Norm, f: NormForm) {
  const p = payload(n.key, f)
  const saved = Object.fromEntries(Object.entries(n.material).filter(([, v]) => v > 0))
  return p.name !== n.name || p.wastagePct !== n.wastagePct || JSON.stringify(Object.entries(p.material).sort()) !== JSON.stringify(Object.entries(saved).sort())
}
/** "84 bricks, 0.31 bags cement, 2.3 cft sand per sqm + 5%". */
export function ruleText(n: { unit: string; material: Record<string, number>; wastagePct: number }) {
  const parts = MATERIALS.filter((m) => (n.material[m.key] ?? 0) > 0).map((m) => `${n.material[m.key]} ${m.unit} ${m.key}`)
  return `${parts.join(', ')} per ${n.unit} + ${n.wastagePct}% wastage`
}
