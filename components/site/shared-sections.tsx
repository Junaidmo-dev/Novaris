import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Service } from './services-data'

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`eyebrow${light ? ' eyebrow-light' : ''}`}>{children}</p>
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string
  title: string
  description?: string
  light?: boolean
}) {
  return (
    <div className={`section-heading${light ? ' section-heading-light' : ''}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="page-intro">
      <div className="container page-intro-inner">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  )
}

export function ArrowLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return <Link className={`text-link${light ? ' text-link-light' : ''}`} href={href}>{children}<ArrowRight aria-hidden="true" /></Link>
}

export function ServiceCard({ service, index }: { service: Service; index?: number }) {
  const Icon = service.icon
  return (
    <article className="service-card">
      <div className="service-card-top">
        <span className="service-icon"><Icon aria-hidden="true" /></span>
        {typeof index === 'number' && <span className="service-index">0{index + 1}</span>}
      </div>
      <h3>{service.title}</h3>
      <p>{service.short}</p>
      <ArrowLink href={`/services/${service.slug}`}>Explore service</ArrowLink>
    </article>
  )
}

export function CtaBand({
  title = "Let's Build What's Next.",
  description = 'Connect with Novaris Consulting Group to discuss your technology requirements and business objectives.',
  button = 'Contact Our Team',
}: {
  title?: string
  description?: string
  button?: string
}) {
  return (
    <section className="cta-band">
      <div className="container cta-band-inner">
        <div>
          <Eyebrow light>Start a conversation</Eyebrow>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <Link href="/contact" className="button button-light">{button}<ArrowUpRight aria-hidden="true" /></Link>
      </div>
    </section>
  )
}
