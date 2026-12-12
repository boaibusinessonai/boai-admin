import { Database, House, Smartphone, Stethoscope, Store, Sparkles, TrendingUp, Wallet, Grid3x3, Tags, Type, BarChart3, Bug, Globe, Layers, Inbox, LifeBuoy, Plug, ScrollText, Rocket, ShieldCheck, Users, BookOpen } from 'lucide-react'
import type { Route } from './route'
import type { Stage } from './releases'

// ADMIN-PER-BUSINESS (owner 2026-12-12, artifact "Admin · 4 areas"): one login, 4 areas on top (Home, Data & Releases,
// Customers, Businesses & Plans), each with its own short left menu in groups. The pages are the same; only where they sit moved.
export type AreaId = 'home' | 'data' | 'cust' | 'bt'
export const AREAS: { id: AreaId; name: string; note: string; icon: typeof BarChart3 }[] = [
  { id: 'home', name: 'Home', note: 'Owner’s desk: money, problems, people, setup', icon: House },
  { id: 'data', name: 'Data & Releases', note: 'Moving code and data between stages', icon: Rocket },
  { id: 'cust', name: 'Customers', note: 'Every owner account and what they have', icon: Users },
  { id: 'bt', name: 'Businesses & Plans', note: 'What each business gets, and what we sell', icon: Layers },
]

export type NavItem = { route: Route; label: string; icon: typeof BarChart3; area: AreaId; group: string; was: string; ownerOnly?: boolean; noSupport?: boolean; noFinance?: boolean; stages?: Stage[]; /** Not a line in the sidebar (owner 2026-12-12): the page opens from its card on All businesses, and Ctrl+K still finds it. */ noSidebar?: boolean }
export const NAV: NavItem[] = [
  // Home: Dashboard on top as the home page; money (from Selling), problems and support (from Customers), setup.
  { route: { page: 'dashboard' }, label: 'Dashboard', icon: BarChart3, area: 'home', group: '', was: 'Dashboard' },
  // V113: which lock works (seen → tapped → bought), owner + finance.
  { route: { page: 'numbers' }, label: 'Numbers', icon: TrendingUp, area: 'home', group: '', was: 'Selling › Numbers', noSupport: true },
  // V116: what running BOAI costs, per plan (owner + finance).
  { route: { page: 'costs' }, label: 'Costs', icon: Wallet, area: 'home', group: '', was: 'Selling › Costs', noSupport: true },
  { route: { page: 'issues' }, label: 'Problems', icon: Bug, area: 'home', group: '', was: 'Customers › Problems' },
  { route: { page: 'support' }, label: 'Support', icon: LifeBuoy, area: 'home', group: '', was: 'Customers › Support', noFinance: true },
  { route: { page: 'audit' }, label: 'Audit log', icon: ScrollText, area: 'home', group: 'Setup', was: 'Setup › Audit log', ownerOnly: true },
  { route: { page: 'admins' }, label: 'Admins', icon: ShieldCheck, area: 'home', group: 'Setup', was: 'Setup › Admins', ownerOnly: true },
  { route: { page: 'connections' }, label: 'Connections', icon: Plug, area: 'home', group: 'Setup', was: 'Setup › Connections', ownerOnly: true },
  // Data & Releases. V90: move code Dev → SIT → UAT → PROD (owner only); release data and sync settings stay its steps.
  { route: { page: 'releases' }, label: 'Releases', icon: Rocket, area: 'data', group: '', was: 'Setup › Releases', ownerOnly: true },
  { route: { page: 'phone' }, label: 'Phone updates', icon: Smartphone, area: 'data', group: '', was: 'Inside Releases', ownerOnly: true },
  // Test data (owner 2026-11-24): only the PROD Admin (tower: Build, DEV, SIT, UAT) and the Build Admin (Build) make test logins.
  { route: { page: 'testdata' }, label: 'Test data', icon: Database, area: 'data', group: '', was: 'Data › Test data', noFinance: true, stages: ['prod', 'build'] },
  // DEMO-1 (board AdminDemo): the landing's demo stores, on every stage (the database refuses making them where they don't live).
  { route: { page: 'demostores' }, label: 'Demo stores', icon: Store, area: 'data', group: '', was: 'Data › Demo stores' },
  // Customers.
  { route: { page: 'customers' }, label: 'Customers', icon: Users, area: 'cust', group: '', was: 'Customers › Customers' },
  { route: { page: 'leads' }, label: 'Leads', icon: Inbox, area: 'cust', group: '', was: 'Customers › Leads' },
  // Businesses & Plans: one page per business (Clinic first), then Selling and Setup as before.
  { route: { page: 'businesses' }, label: 'All businesses', icon: Layers, area: 'bt', group: 'Businesses', was: 'New' },
  { route: { page: 'business', id: 'clinic' }, label: 'Clinic', icon: Stethoscope, area: 'bt', group: 'Businesses', was: 'New', noSidebar: true },
  // V119 (Admin board H7tJ8eg1zwWM4UV8Pii6Ub): Plans & prices right under Selling (BROKEN-11, owner 2026-11-24: "I need the Plans page").
  { route: { page: 'selling' }, label: 'Selling', icon: Grid3x3, area: 'bt', group: 'Selling', was: 'Selling › Selling', noSupport: true },
  { route: { page: 'plans' }, label: 'Plans & prices', icon: Tags, area: 'bt', group: 'Selling', was: 'Selling › Plans & prices', noSupport: true },
  // ML-6: the AI packs' free weekly taste (on / off, free rows, day), owner + finance.
  { route: { page: 'aitaste' }, label: 'AI free taste', icon: Sparkles, area: 'bt', group: 'Selling', was: 'Selling › AI free taste', noSupport: true },
  { route: { page: 'types' }, label: 'Business types', icon: Layers, area: 'bt', group: 'Setup', was: 'Selling › Business types' },
  { route: { page: 'brand' }, label: 'App name & logo', icon: Type, area: 'bt', group: 'Setup', was: 'Setup › App name & logo', ownerOnly: true },
  // Admin/CON-NORMS: BOAI's default Construction material norms (Work it out), owner + finance change, support reads.
  { route: { page: 'connorms' }, label: 'Construction norms', icon: Layers, area: 'bt', group: 'Setup', was: 'New' },
  { route: { page: 'help' }, label: 'Help words', icon: BookOpen, area: 'bt', group: 'Setup', was: 'Setup › Help words', ownerOnly: true },
  { route: { page: 'site' }, label: 'Public website', icon: Globe, area: 'bt', group: 'Setup', was: 'Setup › Public website', ownerOnly: true },
]

export const isOn = (current: Route, item: Route) => (current.page === item.page && (current.page !== 'business' || ('id' in current && 'id' in item && current.id === item.id)))
  || (item.page === 'customers' && current.page === 'customer')
  || (item.page === 'businesses' && current.page === 'business' && !NAV.some((nav) => !nav.noSidebar && nav.route.page === 'business' && 'id' in nav.route && nav.route.id === current.id))


/** The menu for this admin's role on this stage. */
export const menuFor = (role: string, here: Stage | null) => NAV.filter((item) => (!item.ownerOnly || role === 'owner') && (!item.noSupport || role !== 'support')
  && (!item.noFinance || role !== 'finance') && (!item.stages || (here !== null && item.stages.includes(here))))

/** The area a page sits in (a customer's page in Customers, any business page in Businesses & Plans). */
export function areaOf(route: Route): AreaId {
  return NAV.find((item) => isOn(route, item.route))?.area ?? 'home'
}

/** The pages whose name, old place or area has every word typed (all of them when nothing is typed), in area order. */
export function pageMatches(pages: NavItem[], q: string): NavItem[] {
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const order = (item: NavItem) => AREAS.findIndex((a) => a.id === item.area)
  return pages.filter((item) => {
    const text = `${item.label} ${item.was} ${AREAS.find((a) => a.id === item.area)?.name ?? ''}`.toLowerCase()
    return words.every((word) => text.includes(word))
  }).sort((a, b) => order(a) - order(b))
}
