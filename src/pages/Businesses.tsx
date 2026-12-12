import { Fragment, type MouseEvent } from 'react'
import { Badge, Card, ErrorBox, Loading, Stat } from '../components/ui'
import { CLINIC_AI_PARTS, CLINIC_LIMITS, limitWords, presentGroups } from '../lib/business'
import { autoJobName } from '../lib/autoJobs'
import { aiSwitches, blockName, byGroup, groupOfKey, templateOf, tradeBlocks, tradeRows, tradeSwitches } from '../lib/trades'
import { MODES, type Modes } from '../lib/aiModes'
import type { AdminPlan } from '../lib/planForm'
import { navigate } from '../lib/route'
import { cellWord, grouped, inherited, shownLadder, upPlan, type SellGrid } from '../lib/selling'
import { admin } from '../lib/supabase'
import { useLoad } from '../lib/useLoad'
import type { Catalogue } from './Plans'
import { loadTypes, type TypesData } from './BusinessTypes'

// ADMIN-PER-BUSINESS (owner 2026-12-12: "Do it for all businesses, no Coming soon left"): Businesses & Plans › one control
// page per business type, ONE data-driven page for every trade (artifact "Admin · Clinic controls"). Nothing here writes plan
// rules: the Selling grid and Plans stay their one place; this page reads them for one trade and links there.
// The one write is the per-business switch (admin.set_business_feature / admin.end_entitlement), with a reason, audited.

/** Keys added after this page (owner 2026-12-12: chats); shown only once the database has them. */
const LATER_KEYS = ['chats']
const PLACE: Record<string, string> = { menu: 'Menu', page: 'Page', home: 'Home' }

export function Businesses() {
  const types = useLoad(loadTypes, 'types')
  const name = (key: string) => types.data?.features[key]?.name ?? key
  return (
    <div className="page">
      <header className="page-head"><div><h1>Businesses</h1><p className="muted">One control page per business type, in its group: what it gets on every plan, its limits, AI, its own switches and the switch for one business.</p></div></header>
      {types.error && <ErrorBox message={types.error} onRetry={types.reload} />}
      {!types.data && !types.error && <Loading />}
      {types.data && byGroup(types.data.types).map((group) => (
        <section key={group.key} className="biz-group">
          <h2>{group.name} <span className="sub">{group.about} · {group.types.length}</span></h2>
          <div className="biz-tiles">
            {[...group.types].sort((a, b) => a.name.localeCompare(b.name)).map((type) => (
              <a key={type.key} className="biz-tile" href={`#/businesses/${encodeURIComponent(type.key)}`}>
                <strong>{type.name}</strong>
                <span className="sub">Comes with: {type.comesWith.length ? type.comesWith.map(name).join(', ') : 'nothing extra'}</span>
                <span>{tradeSwitches(type.key).length ? <Badge tone="good">Own switches</Badge> : <Badge>Plan and Selling</Badge>} <span className="sub">{(types.data!.customers[type.key] ?? 0).toLocaleString('en-IN')} businesses</span></span>
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

export function BusinessPage({ kind, role }: { kind: string; role: string }) {
  const types = useLoad(loadTypes, 'types')
  if (types.error) return <div className="page"><ErrorBox message={types.error} onRetry={types.reload} /></div>
  if (!types.data) return <div className="page"><Loading /></div>
  const type = types.data.types.find((t) => t.key === kind)
  if (!type) return (
    <div className="page"><header className="page-head"><div><div className="crumb"><a href="#/businesses">Businesses</a> › {kind}</div><h1>No such business type</h1>
      <p className="muted">“{kind}” is not a live business type. Pick one from Businesses.</p></div></header></div>
  )
  return <TradePage type={type} data={types.data} role={role} />
}

function TradePage({ type, data, role }: { type: TypesData['types'][number]; data: TypesData; role: string }) {
  const kind = type.key
  const title = type.name
  const money = role !== 'support'
  const grid = useLoad(() => (money ? admin<SellGrid>('sell_grid') : Promise.resolve(null)), 'grid')
  const cat = useLoad(() => (money ? admin<Catalogue>('plans') : Promise.resolve(null)), 'plans')
  const ai = useLoad(() => (money ? admin<{ prices: { modes?: Modes } }>('ai_prices') : Promise.resolve(null)), 'ai')
  const ladder = grid.data ? shownLadder(grid.data.plans.filter((plan) => plan.ladder)) : []
  const canAdd = data.ownCanAdd[kind] ?? type.canAdd ?? []
  // The keys already on every stage show; a newer key (chats) waits for the database to have it.
  const has = (key: string) => !LATER_KEYS.includes(key)
  const own = presentGroups(tradeSwitches(kind), has)
  const ownKeys = own.flatMap((group) => group.rows).map((row) => row.key)
  const rows = grid.data ? tradeRows(grid.data.rows, kind, type.comesWith, canAdd, ownKeys) : []
  const sections = grouped(rows)
  const plans = cat.data ? ladder.map((plan) => cat.data!.plans.find((p) => p.code === plan.code)).filter((p): p is AdminPlan => Boolean(p)) : []
  const appRow = grid.data?.rows.find((row) => row.key === kind)
  const aiRows = aiSwitches(kind).filter((row) => has(row.key))

  return (
    <div className="page">
      <header className="page-head"><div>
        <div className="crumb"><a href="#/businesses">Businesses</a> › {title}</div>
        <h1>{title}</h1>
        <p className="muted">Everything a {title} business gets, on every plan, in one place. Plan rules and prices are changed in Selling and Plans (Save there asks how a change applies: now, at renewal, or new only); this page shows them for {title} and switches one business.</p>
      </div></header>
      {!money && <p className="notice">Plans, prices and limits are for the owner and finance roles. The switch for one business works for you.</p>}
      <div className="stats">
        <Stat label={appRow ? `${appRow.name} app` : 'Things sold'} value={appRow ? (appRow.price !== undefined ? `₹${appRow.price.toLocaleString('en-IN')}` : '—') : (grid.data ? rows.length : '—')} hint={appRow ? 'a month alone' : `for ${title} in Selling`} />
        <Stat label="Comes with" value={type.comesWith.length} hint={type.comesWith.map((key) => data.features[key]?.name ?? key).join(', ') || 'nothing extra'} />
        <Stat label="Own switches" value={own.flatMap((group) => group.rows).length || 'None'} hint={own.length ? 'off until we turn them on for a business' : 'no trade-only switches'} />
        <Stat label="Businesses" value={(data.customers[kind] ?? 0).toLocaleString('en-IN')} hint="on this type" />
      </div>
      <nav className="section-tabs" aria-label="Sections">
        <a href="#c-pages" onClick={jump}>Pages and features</a><a href="#c-own" onClick={jump}>Own switches</a><a href="#c-limits" onClick={jump}>Limits</a><a href="#c-ai" onClick={jump}>AI</a><a href="#c-comes" onClick={jump}>Comes with &amp; Can buy</a><a href="#c-type" onClick={jump}>Business type</a>
      </nav>

      <section id="c-pages">
        <Card title={`${title} pages and features`} action={money ? <button type="button" className="button small" onClick={() => navigate({ page: 'selling' })}>Change in Selling</button> : undefined}>
          <p className="sub">What the Selling grid sells to {title}: its apps (Comes with, Can buy) and the extras ticked for this kind. In = included · ₹ = locked, buy alone · ↑ plan = locked, comes with a bigger plan · – = not shown. A faded cell takes the plan below. Price is per store a month.</p>
          {grid.error && <ErrorBox message={grid.error} onRetry={grid.reload} />}
          {money && !grid.data && !grid.error && <Loading />}
          {grid.data && (
            <div className="table-wrap">
              <table className="table sell-grid">
                <thead><tr><th>Thing</th>{ladder.map((plan) => <th key={plan.code}>{plan.name}<span className="sub">₹{plan.monthly.toLocaleString('en-IN')}</span></th>)}<th className="num">Price a month</th><th>Lock shows</th></tr></thead>
                <tbody>
                  {sections.map((part) => (<Fragment key={part.group}>
                    <tr className="sell-group"><td colSpan={ladder.length + 3}>{part.group}</td></tr>
                    {part.rows.map((row) => <SoldRow key={row.key} grid={grid.data!} ladder={ladder} rowKey={row.key} name={row.name} blurb={row.blurb ?? ''} />)}
                  </Fragment>))}
                  {!sections.length && <tr><td colSpan={ladder.length + 3} className="muted">Nothing sold to {title} alone: it gets what every business gets in Selling.</td></tr>}
                  {own.map((group) => (<SwitchGroupRows key={group.title} title={group.title} rows={group.rows} span={ladder.length} grid={grid.data ?? null} ladder={ladder} />))}
                </tbody>
              </table>
            </div>
          )}
          <p className="sub">Things sold to every business (Insights, Campaigns and the rest) are in Selling for all types at once.</p>
        </Card>
      </section>

      <section id="c-own">
        <Card title={`${title}-only switches`}>
          {own.length
            ? <><p className="sub">Off for everyone until we switch them on for one business below (some are sold per plan in Selling › Extras inside a page).</p>
                <ul className="biz-parts">{own.flatMap((group) => group.rows.map((row) => <li key={row.key}><span>{row.name}{row.blurb && <span className="sub">{row.blurb}</span>}</span><span className="sub">{group.title} · {row.key}</span></li>))}</ul></>
            : <p><Badge>No trade-only switches</Badge> <span className="sub">{title} has no switches of its own. It uses its plan, Selling and the switches every business has (below, in One business).</span></p>}
        </Card>
      </section>

      <section id="c-limits">
        <Card title={`Limits per plan for ${title}`} action={money ? <button type="button" className="button small" onClick={() => navigate({ page: 'plans' })}>Change in Plans</button> : undefined}>
          <p className="sub">The plan’s own numbers. Limits stop only new additions, never billing or saved data.</p>
          {cat.error && <ErrorBox message={cat.error} onRetry={cat.reload} />}
          {money && !cat.data && !cat.error && <Loading />}
          {cat.data && (
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>Limit</th>{plans.map((plan) => <th key={plan.code} className="num">{plan.name}</th>)}<th>For {title}</th></tr></thead>
                <tbody>
                  {CLINIC_LIMITS.map(({ field, name, blurb }) => {
                    const ownSet = field === 'salesPerDay' && plans.some((plan) => plan.salesPerDayByType?.[kind] !== undefined)
                    return (
                      <tr key={field}>
                        <td>{name}{field === 'salesPerDay' ? <span className="sub">{title} number set in Plans › edit a plan</span> : blurb && field !== 'spaceMb' && field !== 'staff' && field !== 'stores' ? <span className="sub">{blurb}</span> : null}</td>
                        {plans.map((plan) => {
                          const value = field === 'salesPerDay' ? plan.salesPerDayByType?.[kind] : undefined
                          return <td key={plan.code} className="num">{value !== undefined ? <strong>{limitWords(field, value)}</strong> : limitWords(field, plan[field])}</td>
                        })}
                        <td>{field === 'salesPerDay' ? (ownSet ? <Badge tone="good">Own number</Badge> : <span className="sub">Plan’s number · set one in Plans</span>) : <span className="sub">Same for every business</span>}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
          <p className="sub">Bold = the {title}-only number for sales a day; the rest is the plan’s own number for every business.</p>
        </Card>
      </section>

      <div className="grid-2" id="c-ai">
        <Card title={`AI for ${title}`}>
          <p className="sub">The AI switches a {title} business has, switched for one business below.</p>
          <ul className="biz-parts">
            {aiRows.map((row) => <li key={row.key}><span>{row.name}<span className="sub">{row.blurb}</span></span><span className="sub">{row.key}</span></li>)}
            {kind === 'clinic' && CLINIC_AI_PARTS.map(([name, blurb]) => <li key={name}><span>{name}<span className="sub">{blurb}</span></span><span className="sub">Inside Clinic AI</span></li>)}
          </ul>
        </Card>
        <Card title="AI mode and credits" action={money ? <button type="button" className="button small" onClick={() => navigate({ page: 'plans' })}>Change in Plans &amp; prices</button> : undefined}>
          <p className="sub">Modes and credits × are set in Plans &amp; prices › AI modes for every business; each owner picks one in Business settings › AI.</p>
          {ai.error && <ErrorBox message={ai.error} onRetry={ai.reload} />}
          {ai.data && <dl className="facts">{MODES.map(([key, label]) => <div key={key}><dt>{label}</dt><dd>credits ×{ai.data!.prices.modes?.[key]?.times ?? 1}</dd></div>)}</dl>}
          {cat.data && cat.data.settings.aiTopups.length > 0 && <p className="sub">More AI instructions, any plan: {cat.data.settings.aiTopups.map((t) => `${t.credits.toLocaleString('en-IN')} for ₹${t.price.toLocaleString('en-IN')}`).join(' · ')}.</p>}
        </Card>
      </div>

      <section id="c-comes">
        <Card title="Comes with & Can buy" action={<button type="button" className="button small" onClick={() => navigate({ page: 'types' })}>Open in Business types</button>}>
          <ComesWith data={data} type={type} />
        </Card>
      </section>

      <section id="c-type">
        <TypeSettings data={data} type={type} />
      </section>    </div>
  )
}

/** Business types settings for one trade: its template (groups, app parts, categories) and its automation jobs. */
function TypeSettings({ data, type }: { data: TypesData; type: TypesData['types'][number] }) {
  const tpl = templateOf(type.key)
  const jobs = data.autoKinds?.[type.key] ?? []
  return (
    <Card title="Business type settings" action={<button type="button" className="button small" onClick={() => navigate({ page: 'types' })}>Open in Business types</button>}>
      {tpl ? (
        <div className="biz-cw">
          <div><h3>Groups</h3><div className="chips">{tpl.groups.length ? tpl.groups.map((key) => <span key={key} className="chip static" title={groupOfKey(key)?.about}>{groupOfKey(key)?.name ?? key}</span>) : <span className="sub">In no group</span>}</div></div>
          <div><h3>App parts it opens with</h3><div className="chips">{tradeBlocks(tpl).map((block) => <span key={block} className="chip static is-on">{blockName(block)}</span>)}</div>
            {tpl.dropBlocks.length > 0 && <span className="sub">Works without: {tpl.dropBlocks.map(blockName).join(', ')}</span>}</div>
          <div><h3>Its setup</h3><p className="sub">{[tpl.makes ? 'Makes its own goods' : 'Makes nothing', tpl.equipment ? 'Keeps equipment' : '', tpl.regulated ? 'Licence rules' : '', tpl.settings ? `Settings page: ${tpl.settings}` : ''].filter(Boolean).join(' · ')}</p>
            {tpl.categories.length > 0 && <p className="sub">Categories: {tpl.categories.join(', ')}</p>}
            {tpl.synonyms.length > 0 && <p className="sub">Found at sign-up by: {tpl.synonyms.join(', ')}</p>}</div>
        </div>
      ) : <p className="sub">Added in Business types (no template file): its setup is the type it was copied from.</p>}
      <p className="sub">Automation jobs for this kind: {jobs.length ? jobs.map(autoJobName).join(', ') : 'none'}.</p>
    </Card>
  )
}

function jump(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault()
  document.querySelector(event.currentTarget.getAttribute('href')!)?.scrollIntoView({ behavior: 'smooth' })
}

function SoldRow({ grid, ladder, rowKey, name, blurb }: { grid: SellGrid; ladder: SellGrid['plans']; rowKey: string; name: string; blurb: string }) {
  const row = grid.rows.find((r) => r.key === rowKey)
  if (!row) return null
  return (
    <tr>
      <td className="sell-name"><strong>{name}</strong>{blurb && <span className="sub">{blurb}</span>}</td>
      {ladder.map((plan, index) => {
        const cell = grid.cells[plan.code]?.[rowKey]
        return <td key={plan.code}><span className={`sell-cell is-${cell?.state ?? 'hidden'}${inherited(cell) ? ' is-inherited' : ''}`}>{cellWord(row, cell, upPlan(row, ladder, index, grid.cells))}</span></td>
      })}
      <td className="num">{row.price !== undefined ? `₹${row.price.toLocaleString('en-IN')}` : '—'}</td>
      <td>{row.places.length ? row.places.map((p) => PLACE[p] ?? p).join(', ') : '—'}</td>
    </tr>
  )
}

/** A group of Clinic switches: sold per plan when the Selling grid has the row (migration 660), else per business only. */
function SwitchGroupRows({ title, rows, span, grid, ladder }: { title: string; rows: { key: string; name: string; blurb: string }[]; span: number; grid: SellGrid | null; ladder: SellGrid['plans'] }) {
  const sold = (key: string) => Boolean(grid?.rows.some((r) => r.key === key))
  return (<>
    <tr className="sell-group"><td colSpan={span + 3}>{title}{rows.every((row) => sold(row.key)) ? ' · sold per plan' : ' · switch per business today'}</td></tr>
    {rows.map((row) => sold(row.key) ? <SoldRow key={row.key} grid={grid!} ladder={ladder} rowKey={row.key} name={row.name} blurb={row.blurb} /> : (
      <tr key={row.key}>
        <td className="sell-name"><strong>{row.name}</strong>{row.blurb && <span className="sub">{row.blurb}</span>}</td>
        {span > 0 && <td colSpan={span} className="soon-cell">Not sold per plan · set for one business by our switch</td>}
        <td className="num soon-cell">—</td><td className="soon-cell">—</td>
      </tr>
    ))}
  </>)
}

function ComesWith({ data, type }: { data: TypesData; type: TypesData['types'][number] }) {
  const name = (key: string) => data.features[key]?.name ?? key
  const price = (key: string) => (data.features[key]?.monthlyPaise ? ` ₹${(data.features[key]!.monthlyPaise! / 100).toLocaleString('en-IN')}` : '')
  const canBuy = [...new Set([...data.everyType, ...(data.ownCanAdd[type.key] ?? type.canAdd ?? [])])].filter((key) => !type.comesWith.includes(key))
  return (
    <div className="biz-cw">
      <div><h3>Comes with</h3><div className="chips">{type.comesWith.map((key) => <span key={key} className="chip static is-on">{name(key)}</span>)}</div><span className="sub">Free on paid plans that give a business its apps.</span></div>
      <div><h3>Can buy</h3><div className="chips">{canBuy.map((key) => <span key={key} className="chip static">{name(key)}{price(key)}</span>)}</div></div>
      <div><h3>Businesses</h3><p>{(data.customers[type.key] ?? 0).toLocaleString('en-IN')} on this type</p></div>
    </div>
  )
}
