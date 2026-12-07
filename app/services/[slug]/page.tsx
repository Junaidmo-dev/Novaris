import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { services } from '@/components/site/services-data'
import { CtaBand, Eyebrow } from '@/components/site/shared-sections'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)
  if (!service) return { title: 'Service not found' }
  return { title: service.title, description: service.short }
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params
  const index = services.findIndex((item) => item.slug === slug)
  const service = services[index]
  if (!service) notFound()
  const Icon = service.icon
  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3)
  const architectures: Record<string, { title: string; layers: string[]; note: string }> = {
    'digital-experience': { title: 'Reference architecture', layers: ['Responsive web experience', 'Application services', 'APIs & integrations', 'Data & content stores', 'Identity · security · cloud'], note: 'Illustrative architecture only. Specific platforms are selected after capability, hosting and customer requirements are confirmed.' },
    'data-engineering-analytics': { title: 'Governed data foundation', layers: ['Source systems', 'Bronze · raw data', 'Silver · validated and unified', 'Gold · governed models and KPIs', 'Secure analytics and reporting'], note: 'Data quality dimensions include accuracy, completeness, consistency, validity, uniqueness and timeliness.' },
    'ai-intelligent-automation': { title: 'Knowledge assistant reference flow', layers: ['User question', 'Retrieve from approved sources', 'Grounded model response', 'Validate and cite sources', 'Human escalation when needed'], note: 'Human oversight, approved knowledge sources, access controls and evaluation are part of the proposed design.' },
    'cloud-transformation': { title: 'Cloud architecture considerations', layers: ['User workloads', 'Identity & access', 'Application and data services', 'Network · encryption · monitoring', 'Recovery · operations · governance'], note: 'Azure and AWS are architecture options. Target platform, controls and operating ownership are agreed with the customer.' },
  }
  const architecture = architectures[service.slug]

  return (
    <main>
      <section className="service-detail-hero">
        <div className="container service-detail-hero-grid">
          <div>
            <Link href="/services" className="back-link"><ArrowLeft aria-hidden="true" /> All services</Link>
            <Eyebrow>Novaris capabilities · 0{index + 1}</Eyebrow>
            <h1>{service.headline || service.title}</h1>
            <p>{service.overview}</p>
            <Link className="button button-blue" href="/contact">Discuss this service <ArrowUpRight aria-hidden="true" /></Link>
          </div>
          <div className="service-detail-image">
            <Image src="/images/novaris-hero.png" alt="Contemporary architecture reflecting enterprise technology and transformation" fill sizes="(max-width: 800px) 100vw, 45vw" />
            <div className="service-image-badge"><Icon aria-hidden="true" /><span>Practical expertise.<br />Focused delivery.</span></div>
          </div>
        </div>
      </section>

      {architecture && <section className="section offerings-section"><div className="container"><Eyebrow>{architecture.title}</Eyebrow><div className="architecture">{architecture.layers.map(layer => <span key={layer}>{layer}</span>)}</div><p>{architecture.note}</p>{service.slug === 'data-engineering-analytics' && <p className="detail-disclaimer">Technology experience identified for discussion includes Azure, Databricks, Azure Data Factory, Power BI, Microsoft Fabric, SAP BW, SQL and Python. Specific roles and delivery scope are confirmed for each opportunity.</p>}{service.slug === 'ai-intelligent-automation' && <p className="detail-disclaimer">No unsupported claims about AI accuracy or cost savings are made. Model, data, evaluation and operational choices depend on the use case.</p>}</div></section>}

      {service.slug === 'sap-enterprise-applications' && <section className="section offerings-section"><div className="container"><Eyebrow>Experience classification</Eyebrow><h2>Individual leadership experience, clearly identified.</h2><p className="experience-disclosure">This profile describes individual professional experience acquired before or outside Novaris Consulting Group and is not represented as Novaris corporate past performance.</p><p>The SAP and enterprise application capabilities above describe experience areas for discussion. They do not assert specific Novaris customer engagements, project outcomes or certifications.</p></div></section>}

      <section className="section service-detail-body">
        <div className="container service-detail-layout">
          <div className="detail-sidebar"><Eyebrow>At a glance</Eyebrow><h2>Expertise shaped around your objectives.</h2><p>Engagement scope and deliverables are confirmed with each organization based on its requirements and operating environment.</p></div>
          <div className="detail-content">
            <section className="detail-block"><Eyebrow>What we do</Eyebrow><h2>Capabilities</h2><ul className="check-list">{service.capabilities.map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul></section>
            <section className="detail-block"><Eyebrow>Ways to engage</Eyebrow><h2>Potential engagement areas</h2><div className="engagement-list">{service.engagements.map((item, i) => <article key={item}><span>0{i + 1}</span><p>{item}</p></article>)}</div></section>
            <section className="detail-block"><Eyebrow>Intended value</Eyebrow><h2>Outcomes we work toward</h2><ul className="check-list">{service.outcomes.map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul><p className="detail-disclaimer">Results depend on the scope, context, and objectives of each engagement.</p></section>
            <section className="detail-block approach-detail"><Eyebrow>Our approach</Eyebrow><h2>Grounded in your environment.</h2><p>{service.approach}</p></section>
          </div>
        </div>
      </section>

      <section className="section related-services">
        <div className="container"><div className="related-heading"><div><Eyebrow>Related capabilities</Eyebrow><h2>Connected expertise.</h2></div><Link className="text-link" href="/services">All services <ArrowRight aria-hidden="true" /></Link></div><div className="related-grid">{related.map((item) => { const RelatedIcon = item.icon; return <Link className="related-card" href={`/services/${item.slug}`} key={item.slug}><RelatedIcon aria-hidden="true" /><span>{item.title}</span><ArrowUpRight aria-hidden="true" /></Link> })}</div></div>
      </section>
      <CtaBand title="Explore what this could look like for you." description="Let’s discuss your requirements and how these capabilities may support your next initiative." button="Talk with our team" />
    </main>
  )
}
