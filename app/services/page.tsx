import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { services } from '@/components/site/services-data'
import { CtaBand, PageIntro, ServiceCard } from '@/components/site/shared-sections'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Explore Novaris technology consulting, custom software, cloud, data, AI, and enterprise application services.',
}

export default function ServicesPage() {
  return (
    <main>
      <PageIntro eyebrow="Our services" title="Technology capabilities for what comes next." description="Novaris provides consulting and delivery support across enterprise technology, digital transformation, and specialized IT initiatives." />
      <section className="section services-overview-section">
        <div className="container">
          <div className="services-intro-row">
            <p className="lead-copy">Bring a complex challenge, a modernization priority, or a need for experienced technology professionals. We help connect the right expertise to the work.</p>
            <Link href="/contact" className="text-link">Discuss an engagement <ArrowUpRight aria-hidden="true" /></Link>
          </div>
          <div className="service-grid service-grid-overview">
            {services.map((service, index) => <ServiceCard service={service} index={index} key={service.slug} />)}
          </div>
        </div>
      </section>
      <section className="section service-delivery-band">
        <div className="container delivery-grid">
          <div><p className="eyebrow eyebrow-light">Engagement focus</p><h2>Designed around your operating context.</h2></div>
          <div><p>Each engagement begins with your objectives and current environment. Scope, delivery approach, and collaboration are shaped to fit the work rather than a one-size-fits-all model.</p><p>Capabilities and service availability are discussed and confirmed for each opportunity.</p></div>
        </div>
      </section>
      <CtaBand title="Find the right expertise for your priorities." description="Share your goals and we can explore a practical path forward together." button="Start a conversation" />
    </main>
  )
}
