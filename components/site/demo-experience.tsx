'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'

const disclosure = 'Illustrative solution demonstration using synthetic data. Not a completed customer implementation.'
const serviceItems = ['Permits and forms', 'Parks and recreation', 'Waste and recycling', 'Public works', 'Water and utilities', 'Library services']
const campuses = [
  { name: 'North Valley Academy', enrollment: 310, attendance: 94 },
  { name: 'Riverbend School', enrollment: 295, attendance: 92 },
  { name: 'Pine Grove Academy', enrollment: 318, attendance: 96 },
  { name: 'Eastview School', enrollment: 302, attendance: 93 },
]
const documents = [
  { title: 'Employee handbook', category: 'Human Resources', excerpt: 'Policies and procedures for the fictional City of Brookhaven workforce.', date: 'Updated May 12' },
  { title: 'Remote work guidance', category: 'Human Resources', excerpt: 'Illustrative guidance for flexible work and information handling.', date: 'Updated April 28' },
  { title: 'Public records process', category: 'City Clerk', excerpt: 'How residents may submit a public records request.', date: 'Updated April 08' },
]

export function DemoExperience({ kind }: { kind: string }) {
  const isCivic = kind === 'civic-platform'
  const isData = kind === 'enterprise-data-intelligence'
  const [tab, setTab] = useState('Overview')
  const [query, setQuery] = useState('')
  const [response, setResponse] = useState(false)
  const [feedback, setFeedback] = useState<string | null>(null)
  const [campus, setCampus] = useState('All campuses')
  const [draftTitle, setDraftTitle] = useState('Community services')
  const [draftSaved, setDraftSaved] = useState(false)
  const tabs = isCivic ? ['Overview', 'Services', 'Notices & events', 'Employee intranet', 'CMS preview', 'AI assistant'] : isData ? ['Overview', 'Source systems', 'Pipelines', 'Data quality', 'Reconciliation', 'Governance'] : ['Overview', 'Assistant', 'Knowledge sources']
  const selected = useMemo(() => campus === 'All campuses' ? campuses : campuses.filter(item => item.name === campus), [campus])
  const total = selected.reduce((sum, item) => sum + item.enrollment, 0)
  const attendance = total ? Math.round(selected.reduce((sum, item) => sum + item.attendance * item.enrollment, 0) / total) : 0
  const visibleServices = serviceItems.filter(item => item.toLowerCase().includes(query.toLowerCase()))
  const isAssistant = (!isCivic && !isData && (tab === 'Overview' || tab === 'Assistant')) || (isCivic && tab === 'AI assistant')

  function ask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setResponse(true)
    setFeedback(null)
  }

  return <section className="section"><div className="container">
    <p className="demo-notice">{disclosure} All roles and access controls shown are simulated.</p>
    <div className="demo-controls" aria-label="Demo sections">{tabs.map(item => <button key={item} type="button" aria-pressed={tab === item} onClick={() => { setTab(item); setResponse(false); setFeedback(null) }}>{item}</button>)}</div>
    {isCivic && <div className="civic-banner" role="status"><strong>Service notice</strong> — This fictional city preview uses synthetic information. No real emergency alert is active.</div>}

    {isCivic && tab === 'Overview' && <div className="demo-panel">
      <p className="eyebrow">City of Brookhaven · fictional demonstration</p><h2>Welcome to Brookhaven.</h2><p>City information and services, organized around what residents need to do.</p>
      <div className="civic-shortcuts">{['Pay a bill', 'Apply for a permit', 'Report an issue', 'Find a service'].map((item, index) => <Link href="#resident-services" key={item}><span>0{index + 1}</span>{item} <b aria-hidden="true">→</b></Link>)}</div>
      <div className="civic-columns"><article><p className="eyebrow">From the city</p><h3>Community updates</h3><p>Spring parks schedule and recreation registration information.</p><p>Road maintenance calendar and planned service notices.</p></article><article><p className="eyebrow">Upcoming</p><h3>City calendar</h3><p>Monday · City Council meeting · 6:00 PM</p><p>Wednesday · Parks advisory meeting · 5:30 PM</p><p>Saturday · Community clean-up · 9:00 AM</p></article></div>
      <div id="resident-services"><h3>Resident services</h3><div className="content-grid">{serviceItems.slice(0, 4).map(item => <article className="content-card" key={item}><h3>{item}</h3><p>Illustrative service information and next steps.</p></article>)}</div></div>
    </div>}

    {isCivic && tab === 'Services' && <div id="resident-services"><h2>Find a city service</h2><label className="form-field"><span>Search resident services</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Try “parks” or “permits”" /></label><div className="content-grid">{visibleServices.map(item => <article className="content-card" key={item}><h3>{item}</h3><p>Fictional service description, requirements and related forms.</p><a className="text-link" href="#documents">View service details →</a></article>)}</div>{visibleServices.length === 0 && <p>No services match that search. Try a broader term.</p>}<div id="documents"><h3>Document library</h3><ul className="demo-document-list">{['Building permit application (PDF)', 'Parks registration guide (PDF)', 'Public works service request (PDF)'].map(item => <li key={item}>{item}<span>Illustrative document</span></li>)}</ul></div></div>}

    {isCivic && tab === 'Notices & events' && <div className="civic-columns"><article><p className="eyebrow">Public notices</p><h2>Notices and announcements</h2>{['City Council agenda — fictional meeting notice', 'Seasonal street maintenance schedule', 'Community grant application period'].map(item => <p className="notice-row" key={item}>{item}<span>Brookhaven City Clerk</span></p>)}</article><article><p className="eyebrow">Community events</p><h2>City calendar</h2>{['Monday · 6:00 PM · City Council', 'Wednesday · 5:30 PM · Parks Advisory Board', 'Saturday · 9:00 AM · Community clean-up', 'Next Tuesday · 4:00 PM · Library story hour'].map(item => <p className="notice-row" key={item}>{item}<span>Fictional calendar listing</span></p>)}</article></div>}

    {isCivic && tab === 'Employee intranet' && <div className="demo-panel"><p className="eyebrow">Simulated employee preview</p><h2>Good morning, Brookhaven team.</h2><p>This screen does not authenticate users or protect information.</p><div className="content-grid">{[{title:'Internal announcements',text:'Benefits enrollment window and upcoming staff town hall.'},{title:'HR resources',text:'Leave guidance, onboarding checklist and employee assistance information.'},{title:'Policies & procedures',text:'Records handling, travel guidance and workplace policies.'},{title:'Department resources',text:'City Clerk, Public Works, Parks, Finance and Communications.'},{title:'Employee directory',text:'Illustrative directory listing with fictional teams only.'},{title:'Internal forms',text:'Equipment request, travel request and change of address forms.'}].map(card => <article className="content-card" key={card.title}><h3>{card.title}</h3><p>{card.text}</p></article>)}</div></div>}

    {isCivic && tab === 'CMS preview' && <div className="demo-panel"><p className="eyebrow">Simulated content administration</p><h2>Content workspace</h2><p>Draft editing, review and publishing actions are local to this demo and do not publish content.</p><div className="content-grid"><article className="content-card"><h3>Content list</h3><ul className="demo-document-list"><li>Resident services <span>Published · City Clerk</span></li><li>Spring recreation <span>In review · Parks</span></li><li>Road work update <span>Draft · Public Works</span></li></ul></article><article className="content-card"><h3>Edit a draft</h3><form onSubmit={event => { event.preventDefault(); setDraftSaved(true) }}><label className="form-field"><span>Page title</span><input value={draftTitle} onChange={event => { setDraftTitle(event.target.value); setDraftSaved(false) }} /></label><label className="form-field"><span>Department category</span><select defaultValue="Communications"><option>Communications</option><option>City Clerk</option><option>Public Works</option><option>Parks</option></select></label><button className="button button-blue" type="submit">Save draft</button>{draftSaved && <p role="status">Draft saved in this browser demonstration.</p>}</form></article><article className="content-card"><h3>Review workflow</h3><p>Draft → Department review → Accessibility check → Approve → Publish</p><h3>Media library</h3><p>Fictional city seal, parks image, meeting-room image. Uploads are disabled in this preview.</p></article></div></div>}

    {isData && <div className="demo-panel"><p className="eyebrow">Synthetic demonstration</p><h2>{tab === 'Overview' ? 'Enterprise data intelligence' : tab}</h2><p>Illustrative operations view using fictional source systems and sample pipeline states.</p>{tab === 'Overview' && <div className="content-grid">{[['Active pipelines','12'],['Quality checks passed','97.4%'],['Records reconciled','24,580'],['Governed assets','86']].map(([label, value]) => <article className="content-card" key={label}><p>{label}</p><h3>{value}</h3><small>Synthetic example</small></article>)}</div>}{tab === 'Source systems' && <table className="demo-table"><caption>Fictional source inventory</caption><thead><tr><th>System</th><th>Data domain</th><th>Refresh</th><th>Owner</th></tr></thead><tbody>{[['Finance ERP','Finance','Daily','Finance data steward'],['People system','Workforce','Daily','HR data steward'],['Service platform','Operations','Hourly','Operations data steward'],['CRM','Customer','Daily','Customer data steward']].map(row=><tr key={row[0]}>{row.map(cell=><td key={cell}>{cell}</td>)}</tr>)}</tbody></table>}{tab === 'Pipelines' && <><div className="architecture">{['Source systems','Bronze · raw','Silver · validated','Gold · governed','Operational dashboards'].map(item=><span key={item}>{item}</span>)}</div><table className="demo-table"><caption>Sample pipeline activity</caption><thead><tr><th>Pipeline</th><th>Last run</th><th>Status</th><th>Records</th></tr></thead><tbody>{[['Finance ingestion','08:05','Complete','8,640'],['Workforce integration','08:12','Complete','4,820'],['Service events','08:20','Review','11,120']].map(row=><tr key={row[0]}>{row.map(cell=><td key={cell}>{cell}</td>)}</tr>)}</tbody></table></>}{tab === 'Data quality' && <div className="content-grid">{[['Completeness','98.2%'],['Consistency','96.8%'],['Validity','99.1%'],['Timeliness','94.6%']].map(([label,value])=><article className="content-card" key={label}><h3>{label}</h3><p>{value} · illustrative quality indicator</p></article>)}</div>}{tab === 'Reconciliation' && <div className="content-card"><h3>Fictional finance reconciliation</h3><p>Source total: 1,284,550 · Warehouse total: 1,284,550 · Difference: 0</p><p>Reconciliation status: matched in this synthetic example.</p></div>}{tab === 'Governance' && <div className="content-grid">{['Data owner assigned','Business definition documented','Lineage available','Sensitive fields classified','Retention rule recorded','Quality threshold defined'].map(item=><article className="content-card" key={item}><h3>{item}</h3><p>Illustrative governance indicator</p></article>)}</div>}</div>}

    {!isCivic && !isData && tab === 'Knowledge sources' && <div className="content-grid">{documents.map(doc => <article className="content-card" key={doc.title}><p className="eyebrow">{doc.category} · approved sample</p><h3>{doc.title}</h3><p>{doc.excerpt}</p><small>{doc.date}</small></article>)}</div>}
    {isAssistant && <div className="demo-panel"><p className="eyebrow">{isCivic ? 'Brookhaven information assistant' : 'Scripted knowledge assistant'}</p><h2>Ask an organizational question</h2><p>This scripted sample does not connect to a live AI model or knowledge base.</p><form onSubmit={ask}><label className="form-field"><span>Your question</span><input required maxLength={300} value={query} onChange={event => setQuery(event.target.value)} placeholder="For example: Where can I find the employee handbook?" /></label><button className="button button-blue" type="submit">Ask question</button></form>{response && <div className="assistant-response" role="status"><p><strong>Sample response</strong></p><p>{query.toLowerCase().includes('handbook') || query.toLowerCase().includes('policy') ? 'The fictional employee handbook is available in the Human Resources knowledge collection. Review the linked document for current guidance.' : 'I could not find an approved answer in the sample documents. Please contact the appropriate department for help.'}</p>{query.toLowerCase().includes('handbook') || query.toLowerCase().includes('policy') ? <p>Source: <a href="#knowledge-documents">Employee handbook</a> · Human Resources · Updated May 12</p> : <p>Escalation: please contact the relevant department. No unverified answer was generated.</p>}<div className="demo-controls"><button type="button" aria-pressed={feedback === 'helpful'} onClick={() => setFeedback('helpful')}>Helpful</button><button type="button" aria-pressed={feedback === 'not-helpful'} onClick={() => setFeedback('not-helpful')}>Not helpful</button></div>{feedback && <p>Feedback recorded in this local demonstration only.</p>}</div>}<div id="knowledge-documents"><h3>Approved sample documents</h3><ul className="demo-document-list">{documents.map(doc => <li key={doc.title}><a href="#knowledge-documents">{doc.title}</a><span>{doc.category} · {doc.date}</span></li>)}</ul></div></div>}

    <p><Link className="text-link" href="/contact">Request a demonstration →</Link></p>
  </div></section>
}
