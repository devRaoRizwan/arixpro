import { useEffect, useRef, useState } from 'react'
import { ArrowRight, BarChart3, ShoppingBag, UsersRound, X } from 'lucide-react'

const demos = [
  {
    id: 'analytics',
    title: 'Analytics dashboard',
    description: 'Switch reporting windows and inspect a sample set of business metrics.',
    Icon: BarChart3,
  },
  {
    id: 'store',
    title: 'Store operations',
    description: 'Search sample orders and filter them by their current status.',
    Icon: ShoppingBag,
  },
  {
    id: 'crm',
    title: 'CRM pipeline',
    description: 'Browse a sample pipeline and filter leads by stage.',
    Icon: UsersRound,
  },
] as const

type DemoId = (typeof demos)[number]['id']

function DemoPreview({ demoId }: { demoId: DemoId }) {
  if (demoId === 'store') {
    return (
      <div className="sample-preview sample-preview-store" aria-hidden="true">
        <div className="sample-preview-top"><ShoppingBag size={14} /><span>ORDERS</span><i /></div>
        {['#1042  Canvas tote', '#1041  Desk lamp', '#1040  Field bottle'].map((item, index) => (
          <div className="sample-preview-row" key={item}><span>{item}</span><i className={`sample-preview-status sample-preview-status-${index}`} /></div>
        ))}
      </div>
    )
  }

  if (demoId === 'crm') {
    return (
      <div className="sample-preview sample-preview-crm" aria-hidden="true">
        <div className="sample-preview-top"><UsersRound size={14} /><span>PIPELINE</span><i /></div>
        <div className="sample-preview-columns">
          {['NEW', 'QUALIFIED', 'PROPOSAL'].map((stage, index) => (
            <div key={stage}><span>{stage}</span><i className={`sample-preview-lead sample-preview-lead-${index}`} /><i className={`sample-preview-lead sample-preview-lead-${index}`} /></div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="sample-preview sample-preview-analytics" aria-hidden="true">
      <div className="sample-preview-top"><BarChart3 size={14} /><span>OVERVIEW</span><i /></div>
      <div className="sample-preview-metrics"><i /><i /><i /></div>
      <div className="sample-preview-bars">
        {[42, 68, 54, 82, 60, 94, 72].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}
      </div>
    </div>
  )
}

function AnalyticsDemo() {
  const [period, setPeriod] = useState<'7 days' | '30 days'>('7 days')
  const longPeriod = period === '30 days'
  const bars = longPeriod ? [38, 54, 48, 66, 61, 78, 92] : [42, 68, 54, 82, 60, 94, 72]

  return (
    <div className="sample-demo-app">
      <div className="sample-demo-toolbar">
        <div><span className="sample-demo-kicker">SAMPLE DATA</span><h3>Business overview</h3></div>
        <div className="sample-demo-filters" aria-label="Reporting period">
          {(['7 days', '30 days'] as const).map((item) => (
            <button type="button" key={item} aria-pressed={period === item} onClick={() => setPeriod(item)}>{item}</button>
          ))}
        </div>
      </div>
      <div className="sample-kpi-grid">
        <article><span>Gross sales</span><strong>{longPeriod ? '$82,410' : '$24,680'}</strong><small>Illustrative total</small></article>
        <article><span>Orders</span><strong>{longPeriod ? '932' : '284'}</strong><small>Sample activity</small></article>
        <article><span>Conversion</span><strong>{longPeriod ? '3.6%' : '3.8%'}</strong><small>Sample rate</small></article>
      </div>
      <div className="sample-chart-card">
        <div className="sample-chart-heading"><strong>Sales trend</strong><span>{period}</span></div>
        <div className="sample-chart" role="img" aria-label={`Illustrative sales chart for ${period}`}>
          {bars.map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}
        </div>
        <div className="sample-chart-axis"><span>{longPeriod ? 'Week 1' : 'Mon'}</span><span>{longPeriod ? 'Week 2' : 'Thu'}</span><span>{longPeriod ? 'Week 4' : 'Sun'}</span></div>
      </div>
    </div>
  )
}

const sampleOrders = [
  { id: '#1042', item: 'Canvas tote', status: 'Pending' },
  { id: '#1041', item: 'Desk lamp', status: 'Paid' },
  { id: '#1040', item: 'Field bottle', status: 'Fulfilled' },
  { id: '#1039', item: 'Wool throw', status: 'Paid' },
  { id: '#1038', item: 'Ceramic mug', status: 'Pending' },
] as const

function StoreDemo() {
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const filters = ['All', 'Pending', 'Paid', 'Fulfilled']
  const orders = sampleOrders.filter((order) => (
    (filter === 'All' || order.status === filter)
    && `${order.id} ${order.item}`.toLowerCase().includes(query.toLowerCase())
  ))

  return (
    <div className="sample-demo-app">
      <div className="sample-demo-toolbar">
        <div><span className="sample-demo-kicker">SAMPLE DATA</span><h3>Orders</h3></div>
        <label className="sample-search"><span className="visually-hidden">Search sample orders</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search orders" /></label>
      </div>
      <div className="sample-demo-filters" aria-label="Filter orders">
        {filters.map((item) => <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
      </div>
      <div className="sample-order-list" aria-live="polite">
        {orders.length ? orders.map((order) => (
          <div className="sample-order-row" key={order.id}>
            <span><strong>{order.id}</strong><small>{order.item}</small></span>
            <span className={`sample-order-status sample-order-status-${order.status.toLowerCase()}`}>{order.status}</span>
          </div>
        )) : <p className="sample-empty-state">No sample orders match that search.</p>}
      </div>
    </div>
  )
}

const sampleLeads = [
  { id: 'Lead 01', need: 'Internal reporting', stage: 'New' },
  { id: 'Lead 02', need: 'Customer portal', stage: 'Qualified' },
  { id: 'Lead 03', need: 'Mobile booking', stage: 'Proposal' },
  { id: 'Lead 04', need: 'Inventory tools', stage: 'New' },
  { id: 'Lead 05', need: 'Workflow automation', stage: 'Qualified' },
] as const

function CrmDemo() {
  const [stage, setStage] = useState('All stages')
  const stages = ['All stages', 'New', 'Qualified', 'Proposal']
  const leads = sampleLeads.filter((lead) => stage === 'All stages' || lead.stage === stage)

  return (
    <div className="sample-demo-app">
      <div className="sample-demo-toolbar">
        <div><span className="sample-demo-kicker">SAMPLE DATA</span><h3>Lead pipeline</h3></div>
        <span className="sample-demo-count">{leads.length} sample leads</span>
      </div>
      <div className="sample-demo-filters" aria-label="Filter leads by stage">
        {stages.map((item) => <button type="button" key={item} aria-pressed={stage === item} onClick={() => setStage(item)}>{item}</button>)}
      </div>
      <div className="sample-lead-list" aria-live="polite">
        {leads.map((lead) => (
          <article className="sample-lead-row" key={lead.id}>
            <span className="sample-lead-avatar" aria-hidden="true"><UsersRound size={16} /></span>
            <span className="sample-lead-copy"><strong>{lead.id}</strong><small>{lead.need}</small></span>
            <span className={`sample-order-status sample-order-status-${lead.stage.toLowerCase()}`}>{lead.stage}</span>
          </article>
        ))}
      </div>
    </div>
  )
}

function DemoContent({ demoId }: { demoId: DemoId }) {
  if (demoId === 'store') return <StoreDemo />
  if (demoId === 'crm') return <CrmDemo />
  return <AnalyticsDemo />
}

export default function WorkSamples() {
  const [activeDemo, setActiveDemo] = useState<DemoId | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const selectedDemo = demos.find((demo) => demo.id === activeDemo)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (activeDemo && !dialog.open) dialog.showModal()
    if (!activeDemo && dialog.open) dialog.close()
  }, [activeDemo])

  return (
    <section className="work-samples-section" aria-labelledby="work-samples-heading">
      <div className="work-group-heading">
        <div>
          <p className="section-label">Try the examples</p>
          <h2 id="work-samples-heading">Interactive sample projects</h2>
        </div>
        <p>Illustrative demos with sample data</p>
      </div>
      <p className="work-samples-note">These working examples demonstrate common product interfaces. They are not client deployments, and all displayed data is fictional sample data.</p>
      <div className="work-sample-grid">
        {demos.map(({ id, title, description, Icon }) => (
          <article className="work-sample-card" key={id}>
            <DemoPreview demoId={id} />
            <div className="work-sample-body">
              <div className="work-sample-title"><span><Icon size={17} aria-hidden="true" /></span><p>Interactive demo</p></div>
              <h3>{title}</h3>
              <p className="work-sample-description">{description}</p>
              <button type="button" className="work-sample-action" onClick={() => setActiveDemo(id)}>
                Try sample <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>

      <dialog
        className="work-demo-dialog"
        ref={dialogRef}
        aria-labelledby="work-demo-dialog-title"
        onClose={() => setActiveDemo(null)}
        onClick={(event) => { if (event.target === event.currentTarget) setActiveDemo(null) }}
      >
        {selectedDemo && (
          <>
            <div className="work-demo-dialog-header">
              <div><p className="work-project-type">Illustrative demo · sample data</p><h2 id="work-demo-dialog-title">{selectedDemo.title}</h2></div>
              <button type="button" className="work-demo-close" aria-label="Close demo" onClick={() => setActiveDemo(null)}><X size={20} /></button>
            </div>
            <DemoContent demoId={selectedDemo.id} />
            <p className="work-demo-disclaimer">This demo runs locally in your browser. Changes affect only this sample view and are not saved or sent anywhere.</p>
          </>
        )}
      </dialog>
    </section>
  )
}
