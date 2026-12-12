// ADMIN-PER-BUSINESS (owner 2026-12-12: "Do it for all businesses, no Coming soon left"): one data-driven control page for
// every business type. The live list, Comes with and Can buy come from the database (admin.business_types); the groups,
// blocks and categories come from the business templates (trades.data.ts, made by scripts/trades.py); the trade-only
// admin switches are the adminOnly keys of the API's entitlementsSeed.ts that belong to one trade.
import { CLINIC_SWITCH_GROUPS, type SwitchRow } from './business'
import { TEMPLATE_GROUPS, TEMPLATE_TRADES } from './trades.data'
import type { SellRow } from './selling'

export type TemplateGroup = { key: string; name: string; about: string; blocks: string[]; comesWith: string[]; resellOnly: boolean }
export type TemplateTrade = {
  key: string; name: string; settings: string; groups: string[]; blocks: string[]; dropBlocks: string[]; comesWith: string[]; canAdd: string[]
  makes: boolean; equipment: boolean; regulated: boolean; synonyms: string[]; categories: string[]
}
export type SwitchGroup = { title: string; rows: SwitchRow[] }

export { TEMPLATE_GROUPS, TEMPLATE_TRADES }

/** The app parts a template's blocks switch on, in words. */
export const BLOCK_NAMES: Record<string, string> = {
  stock: 'Stock', purchases: 'Purchases', repack: 'Packing batches', make: 'Making (recipes, batches)', restaurant: 'Restaurant (tables, kitchen)',
  jobs: 'Job cards', appointments: 'Appointments', hotel: 'Rooms', projects: 'Projects and sites', distribution: 'Distribution (routes, price lists)',
}
export const blockName = (key: string) => BLOCK_NAMES[key] ?? key

/** Construction (contractor) switches: off for everyone until we switch them on for one business (entitlementsSeed.ts, EPCON07/08, CON-K1, mig 519). */
const CONSTRUCTION_SWITCH_GROUPS: SwitchGroup[] = [
  { title: 'Construction parts', rows: [
    { key: 'conKinds', name: 'Project kinds', blurb: 'Daily labour, measured work, full project' },
    { key: 'conEstWorkout', name: 'Estimate works out quantity and material', blurb: '' },
    { key: 'conMaterialReal', name: 'Material used day by day', blurb: 'With a warning' },
    { key: 'conSmartPay', name: 'Smart pay', blurb: 'Who took the money, for his team or advance' },
    { key: 'conQuantities', name: 'Daily log of work done', blurb: 'Place and quantity per work item, % done from quantity' },
  ] },
  { title: 'Sites and workers', rows: [
    { key: 'siteMatrix', name: 'Site matrix', blurb: 'Who is on which site, day by day' },
    { key: 'siteAssign', name: 'Assign workers to a site from a picker', blurb: 'On for everyone today; we may switch it off' },
    { key: 'siteWaReport', name: 'WhatsApp daily report for a site', blurb: 'On for everyone today; we may switch it off' },
    { key: 'staffPay', name: 'Staff & pay', blurb: 'Off for Construction businesses by our switch (mig 519); switch on for one business' },
  ] },
  { title: 'AI', rows: [
    { key: 'conVoice', name: 'Speak or paste the day’s site report', blurb: 'The AI fills the day' },
  ] },
]

/** Each trade's own admin switches (key = business type). A trade not here has no trade-only switches. */
export const TRADE_SWITCHES: Record<string, SwitchGroup[]> = {
  clinic: CLINIC_SWITCH_GROUPS.map((group) => ({ ...group, rows: group.rows.filter((row) => row.key !== 'chats') })),
  contractor: CONSTRUCTION_SWITCH_GROUPS,
}
export const tradeSwitches = (kind: string): SwitchGroup[] => TRADE_SWITCHES[kind] ?? []

/** The admin-only switches every business has (entitlementsSeed.ts adminOnly keys not tied to a trade). */
export const EVERY_BUSINESS_SWITCHES: SwitchGroup = { title: 'Every business', rows: [
  { key: 'aiEntry', name: 'AI on each page', blurb: 'AI Sale, AI Stock and more' },
  { key: 'aiImport', name: 'AI Import', blurb: 'The AI reads an Excel sheet and suggests fixes' },
  { key: 'chats', name: 'Chats and Automation', blurb: 'WhatsApp hand-overs: Off / Helper / Auto' },
  { key: 'setupChange', name: 'Changing the setup', blurb: '' },
  { key: 'showProducts', name: 'Products page for a trade that makes nothing', blurb: '' },
  { key: 'offline', name: 'Offline billing', blurb: '' },
] }

/** The AI switches of a trade (its own AI group) plus the AI switches every business has. */
export function aiSwitches(kind: string): SwitchRow[] {
  const own = tradeSwitches(kind).filter((group) => group.title === 'AI').flatMap((group) => group.rows)
  return [...own, ...EVERY_BUSINESS_SWITCHES.rows.filter((row) => row.key === 'aiEntry' || row.key === 'aiImport')]
}

export const templateOf = (kind: string) => TEMPLATE_TRADES.find((trade) => trade.key === kind)
export const groupOfKey = (key: string) => TEMPLATE_GROUPS.find((group) => group.key === key)

/** The app parts a trade gets from its template: its groups' blocks and its own, less the ones it drops. */
export function tradeBlocks(trade: TemplateTrade): string[] {
  const all = [...trade.groups.flatMap((key) => groupOfKey(key)?.blocks ?? []), ...trade.blocks]
  return [...new Set(all)].filter((block) => !trade.dropBlocks.includes(block))
}

/** The 10 groups in order, each with its trades (a trade sits under its first group); trades with no group under Other. */
export function byGroup<T extends { key: string }>(types: T[]): { key: string; name: string; about: string; types: T[] }[] {
  const first = (key: string) => templateOf(key)?.groups[0]
  const out = TEMPLATE_GROUPS.map((group) => ({ key: group.key, name: group.name, about: group.about, types: types.filter((type) => first(type.key) === group.key) }))
  const other = types.filter((type) => !first(type.key) || !groupOfKey(first(type.key)!))
  if (other.length) out.push({ key: 'other', name: 'Other', about: 'Types in no group', types: other })
  return out.filter((group) => group.types.length > 0)
}

/** The Selling grid's rows for one trade: sold to this kind, or in its Comes with / Can buy (not the every-kind rows). */
export function tradeRows(rows: SellRow[], kind: string, comesWith: string[], canAdd: string[], skip: string[]): SellRow[] {
  return rows.filter((row) => !skip.includes(row.key) && ((!row.everyKind && row.kinds.includes(kind)) || comesWith.includes(row.key) || canAdd.includes(row.key)))
}

/** A business's industry (as typed at sign-up) fits this trade: its key, name or a synonym. */
export function fitsTrade(industry: string | null | undefined, kind: string, name: string): boolean {
  const text = (industry ?? '').toLowerCase()
  if (!text) return false
  const words = [kind.replace(/_/g, ' '), ...name.toLowerCase().split(/[/&,]/).map((w) => w.trim()), ...(templateOf(kind)?.synonyms ?? [])].filter((w) => w.length > 2)
  return words.some((word) => text.includes(word.toLowerCase()))
}
