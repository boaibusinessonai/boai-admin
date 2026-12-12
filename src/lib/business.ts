// ADMIN-PER-BUSINESS (owner 2026-12-12, artifacts "Admin · 4 areas" + "Admin · Clinic controls"): one control page per
// business. Every trade's page is one data-driven page (lib/trades.ts); these are the Clinic switches and the shared helpers.
// A switch key the database doesn't have yet (e.g. chats, added by its own task) shows once it appears.

export type SwitchRow = { key: string; name: string; blurb: string }
/** The admin-only Clinic switches: off for everyone until we switch them on for one business (admin.set_business_feature). */
export const CLINIC_SWITCH_GROUPS: { title: string; rows: SwitchRow[] }[] = [
  { title: 'Clinic day parts', rows: [
    { key: 'clinSerial', name: 'Serial booking by phone', blurb: 'No time slot, a serial number' },
    { key: 'clinDesk', name: 'Desk tools', blurb: 'Desk edits patients, adds lab reports, sorts photos, follow-up marks, leave list' },
    { key: 'clinTrack', name: 'Treatments running', blurb: 'Money on treatments, outside work, timeline' },
    { key: 'clinRxFast', name: 'Fast prescriptions', blurb: 'Medicine sets, morning/noon/night marks, come-again chips' },
  ] },
  { title: 'WhatsApp and reminders', rows: [
    { key: 'followUpContact', name: 'Call and WhatsApp on Follow-ups due', blurb: '' },
    { key: 'waReminder', name: 'WhatsApp reminders set on a visit', blurb: 'Medicine, follow-up, review' },
    { key: 'dayBefore', name: 'Day-before reminder', blurb: 'WhatsApp OK on the patient file, sent by itself' },
    { key: 'medChain', name: 'Medicine reminders Day 1, 3, 5', blurb: 'Sent by WhatsApp' },
    { key: 'refillReminder', name: 'Remind before medicines run out', blurb: 'Long-term patients' },
    { key: 'lapsedOutreach', name: 'Lapsed list with WhatsApp', blurb: 'No visit in 90 days' },
    { key: 'closureBroadcast', name: 'Mark Holiday', blurb: 'WhatsApp to booked patients' },
    // Owner 2026-12-12: Chats and Automation pages (WhatsApp hand-overs); shows once the database has the key.
    { key: 'chats', name: 'Chats and Automation', blurb: 'WhatsApp hand-overs: Off / Helper / Auto' },
  ] },
  { title: 'Patient files', rows: [
    { key: 'labReport', name: 'Lab reports to the patient', blurb: 'With lab name and date' },
    { key: 'labPhotoInbound', name: 'Lab photos from WhatsApp', blurb: 'Kept on the patient’s file' },
    { key: 'personPortal', name: 'Patient link', blurb: 'Their bills, prescriptions and reports, no sign-in' },
  ] },
  { title: 'AI', rows: [
    { key: 'clinAi', name: 'Clinic AI on the pages', blurb: 'AI Visit, AI Report, AI Desk, AI Follow-up, AI Summary: one switch today' },
    { key: 'aiVisitHindi', name: 'AI Visit in Hindi', blurb: 'Speak in Hindi, WhatsApp the prescription after saving' },
  ] },
]

/** The five parts of clinAi (one switch today; a switch per part is the next story). */
export const CLINIC_AI_PARTS: [string, string][] = [
  ['AI Visit', 'Speak the visit, the AI fills it'], ['AI Report', 'The day’s report in plain words'], ['AI Desk', 'Help at the front desk'],
  ['AI Follow-up', 'Who to call back'], ['AI Summary', 'A patient’s history in short'],
]

/** Only the rows whose key the database has (so a key added later, like chats, appears by itself). */
export function presentGroups(groups: { title: string; rows: SwitchRow[] }[], has: (key: string) => boolean) {
  return groups.map((group) => ({ ...group, rows: group.rows.filter((row) => has(row.key)) })).filter((group) => group.rows.length > 0)
}

/** Limit rows of "Limits per plan for Clinic" (Entitlements' plan limits; salesPerDay also has a Clinic-only number). */
export const CLINIC_LIMITS: { field: 'salesPerDay' | 'aiCredits' | 'spaceMb' | 'billers' | 'managers' | 'staff' | 'stores'; name: string; blurb: string }[] = [
  { field: 'salesPerDay', name: 'Sales a day per store', blurb: 'Clinic number set in Plans › edit a plan' },
  { field: 'aiCredits', name: 'AI instructions a month', blurb: '' },
  { field: 'spaceMb', name: 'Space for photos and files', blurb: 'Reports, X-rays, lab photos' },
  { field: 'billers', name: 'Billers', blurb: 'The desk' },
  { field: 'managers', name: 'Managers', blurb: '' },
  { field: 'staff', name: 'Staff on the pay register', blurb: 'Doctors and nurses on pay' },
  { field: 'stores', name: 'Stores', blurb: 'Clinics across the account' },
]

/** A plan's limit in words: null = No limit; space in MB or GB. */
export function limitWords(field: string, value: number | null | undefined): string {
  if (value === null) return 'No limit'
  if (value === undefined) return '—'
  if (field === 'spaceMb') return value >= 1000 ? `${+(value / 1000).toFixed(1)} GB` : `${value} MB`
  return value.toLocaleString('en-IN')
}

/** A business of this kind: its industry (as typed at sign-up, any case) names the kind. */
export const isOfKind = (industry: string | null | undefined, kind: string) => (industry ?? '').toLowerCase().includes(kind.toLowerCase())

/** What a business gets for one switch key now, in words (Entitlements' app.ent_resolve source). */
export function switchWords(state: { on: boolean; source?: string } | undefined): string {
  if (!state) return 'Not known'
  if (state.on) return state.source === 'admin_on' ? 'On (our switch)' : state.source === 'plan' ? 'On (in the plan)' : 'On'
  return state.source === 'admin_off' ? 'Off (our switch)' : 'Off'
}
