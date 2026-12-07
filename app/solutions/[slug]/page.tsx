import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { PageIntro, Eyebrow, CtaBand } from '@/components/site/shared-sections'
import { EducationDemo } from '@/components/site/education-demo'
import { DemoExperience } from '@/components/site/demo-experience'

type Solution = { title: string; description: string; intro: string; text: string; capabilities: string[]; architecture: string[]; demo: string; privacy: string; migration?: string[] }
const pages: Record<string, Solution> = {
  'government-municipal': {
    title: 'Modern Technology for Better Public Services.',
    description: 'Modernize municipal digital services, improve resident experiences and strengthen operational efficiency through accessible, secure and sustainable technology solutions.',
    intro: 'Municipal digital transformation',
    text: 'Modern digital platforms can make information easier to find, simplify content management and support employee productivity. We design around the needs of residents and staff.',
    capabilities: ['Municipal website modernization', 'Citizen service portals', 'Employee intranets', 'Enterprise content management', 'Accessible digital forms', 'Public notices and calendars', 'Intelligent website search and resident assistance', 'GIS, payment and registration integration', 'Content and document migration', 'Cloud hosting and managed support'],
    architecture: ['Residents → public website → public content services', 'Employees → authenticated intranet → restricted employee services', 'Separate identity, permissions and audit boundaries', 'Content management and controlled API services', 'Public content isolated from restricted employee data', 'Microsoft Azure cloud infrastructure'],
    demo: '/demos/civic-platform',
    privacy: 'The proposed accessibility method includes semantic HTML, keyboard navigation, screen-reader compatibility, accessible documents, contrast review and manual and automated testing against WCAG 2.1 AA or other agreed standards. No certification or conformance claim is made.',
    migration: ['Inventory', 'Classification', 'Extraction', 'Transformation', 'Accessibility review', 'Validation & publication'],
  },
  'education-analytics': {
    title: 'Unified Data. Better Decisions. Stronger Educational Outcomes.',
    description: 'Connect fragmented education systems, establish trusted student records and empower authorized school leaders with actionable analytics.',
    intro: 'A clearer picture of education data',
    text: 'Fragmented systems, manual reporting and inconsistent definitions can make it difficult to understand student needs. A governed data foundation helps authorized teams work from consistent information.',
    capabilities: ['Student information system integration', 'Unified student records', 'Education data warehouses', 'Enrollment and attendance analytics', 'Academic performance reporting', 'Campus and network comparisons', 'Student intervention monitoring', 'Data quality dashboards', 'Role-based reporting', 'Training and knowledge transfer'],
    architecture: ['Student information · attendance · assessment · enrollment systems', 'Automated data integration', 'Bronze · raw data', 'Silver · validated and unified records', 'Gold · governed KPIs and dimensional models', 'Secure APIs and analytics services', 'Education Intelligence portal'],
    demo: '/demos/education-intelligence',
    privacy: 'The proposed approach considers applicable FERPA requirements, role-based and campus-level restrictions, secure integrations, data lineage, auditability, retention and customer ownership. These are design considerations, not a claim of FERPA certification.',
  },
}
type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() { return Object.keys(pages).map(slug => ({ slug })) }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const page = pages[(await params).slug]; return page ? { title: page.title, description: page.description } : {} }

export default async function SolutionPage({ params }: Props) {
  const slug = (await params).slug
  const page = pages[slug]
  if (!page) notFound()
  return <main>
    <PageIntro eyebrow="Solution offering" title={page.title} description={page.description}/>
    <section className="section"><div className="container overview-grid"><div className="overview-copy"><Eyebrow>Our approach</Eyebrow><h2>{page.intro}</h2></div><div className="home-intro-copy"><p className="lead-copy">{page.text}</p><Link className="text-link" href={page.demo}>Explore the illustrative demo →</Link></div></div></section>
    <section className="section home-solutions"><div className="container"><div className="section-heading"><Eyebrow>Capabilities</Eyebrow><h2>Designed for the work ahead.</h2></div><div className="content-grid">{page.capabilities.map(item => <article className="content-card" key={item}><h3>{item}</h3></article>)}</div></div></section>
    <section className="section"><div className="container"><Eyebrow>Illustrative reference architecture</Eyebrow><h2>A connected foundation.</h2><div className="architecture">{page.architecture.map(item => <span key={item}>{item}</span>)}</div><p>Reference architecture shown for discussion; specific technologies, boundaries and hosting decisions are determined by the engagement.</p></div></section>
    {page.migration && <section className="section offerings-section"><div className="container"><Eyebrow>Content migration</Eyebrow><h2>Move content with traceability and review.</h2><div className="lifecycle">{page.migration.map((item, index) => <div key={item}><span>0{index + 1}</span><h3>{item}</h3></div>)}</div><p>Human approval, metadata preservation, reconciliation and quality assurance are planned across the migration.</p></div></section>}
    <section className="section offerings-section"><div className="container overview-grid"><div className="overview-copy"><Eyebrow>Trust by design</Eyebrow><h2>Responsible delivery from the start.</h2></div><p>{page.privacy}</p></div></section>
    <section className="section"><div className="container"><Eyebrow>Solution demonstration preview</Eyebrow>{slug === 'education-analytics' ? <EducationDemo/> : <DemoExperience kind="civic-platform"/>}</div></section>
    <CtaBand title="Let's discuss your initiative."/>
  </main>
}
