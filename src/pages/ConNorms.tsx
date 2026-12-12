import { useState } from 'react'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { Badge, Card, ErrorBox, Loading } from '../components/ui'
import { changed, formOf, MATERIALS, payload, problem, ruleText, type Norm, type NormForm } from '../lib/norms'
import { admin } from '../lib/supabase'
import { useLoad } from '../lib/useLoad'

// Admin › Construction norms (Admin/CON-NORMS, Mia 2026-12-11): BOAI's default material per unit of work for Construction "Work it out"
// (12 kinds of work). Owner + finance change one rule, with a reason (audit log); support only reads. A business that kept its own rule
// ("Remember this for my wall") keeps it; estimates already saved keep their numbers. The unit and the sizes asked stay as they are.

export function ConNorms({ canEdit }: { canEdit: boolean }) {
  const { data, error, reload } = useLoad(() => admin<{ norms: Norm[] }>('est_norms'), 'est_norms')
  const [forms, setForms] = useState<Record<string, NormForm>>({})
  const [saving, setSaving] = useState<Norm | null>(null)
  if (error) return <div className="page"><ErrorBox message={error} onRetry={reload} /></div>
  if (!data) return <Loading />
  const formFor = (n: Norm) => forms[n.key] ?? formOf(n)
  const set = (n: Norm, part: Partial<NormForm>) => setForms({ ...forms, [n.key]: { ...formFor(n), ...part } })
  const drop = (key: string) => setForms((now) => { const next = { ...now }; delete next[key]; return next })
  const save = async (n: Norm, reason: string) => {
    await admin('save_est_norm', { ...payload(n.key, formFor(n)), reason })
    drop(n.key)
    reload()
  }
  return (
    <div className="page">
      <header className="page-head">
        <div>
          <h1>Construction norms</h1>
          <p className="muted">The material one unit of work needs, used by Construction's Estimate › Work it out, plus wastage on top. Change a rule here and every business without its own rule uses it from its next Work it out. Saved estimates do not change.</p>
        </div>
      </header>
      {data.norms.map((n) => {
        const form = formFor(n)
        const wrong = problem(form)
        return (
          <Card key={n.key} title={<>{n.name} <Badge>per {n.unit}</Badge>{n.ownCount > 0 && <> <Badge tone="warning">{n.ownCount} own</Badge></>}</>}>
            <p className="muted">{ruleText(n)}. Sizes asked: {n.inputs.join(' × ')}.{n.ownCount > 0 ? ` ${n.ownCount} business${n.ownCount === 1 ? '' : 'es'} keep their own rule and are not changed.` : ''}</p>
            {canEdit && <>
              <label className="field"><span>Name</span><input value={form.name} maxLength={60} onChange={(event) => set(n, { name: event.target.value })} /></label>
              <div className="norm-grid">
                {MATERIALS.map((m) => (
                  <label key={m.key} className="field"><span>{m.key} ({m.unit})</span>
                    <input inputMode="decimal" value={form.material[m.key] ?? ''} onChange={(event) => set(n, { material: { ...form.material, [m.key]: event.target.value } })} /></label>
                ))}
                <label className="field"><span>Wastage %</span><input inputMode="decimal" value={form.wastagePct} onChange={(event) => set(n, { wastagePct: event.target.value })} /></label>
              </div>
              {wrong && <p className="tone-warning" role="status">{wrong}</p>}
              <div className="dialog-actions">
                <button type="button" className="button" disabled={!forms[n.key]} onClick={() => drop(n.key)}>Undo</button>
                <button type="button" className="button primary" disabled={!changed(n, form) || wrong !== null} onClick={() => setSaving(n)}>Save {n.name}…</button>
              </div>
            </>}
          </Card>
        )
      })}
      {saving && (
        <ConfirmDialog title={`Save the rule for ${saving.name}?`} action="Save" onDone={(reason) => save(saving, reason)} onClose={() => setSaving(null)}>
          <p>Now: {ruleText(saving)}.</p>
          <p>New: {ruleText({ unit: saving.unit, ...payload(saving.key, formFor(saving)) })}.</p>
          <p className="muted">Every business without its own rule uses it from its next Work it out.</p>
        </ConfirmDialog>
      )}
    </div>
  )
}
