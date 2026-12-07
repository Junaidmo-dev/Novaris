import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Check, FileCheck2, Handshake, Landmark, ShieldCheck } from 'lucide-react'
import { Eyebrow, PageIntro, SectionHeading } from '@/components/site/shared-sections'

export const metadata: Metadata = {
  title: 'Government Solutions',
  description: 'Government technology consulting, modernization, and professional services capabilities for agencies, acquisition teams, primes, and potential teaming partners.',
}

const capabilities = [
  'Technology modernization planning and delivery support',
  'Enterprise applications and business systems',
  'Cloud solutions and application modernization',
  'Data engineering, analytics, and reporting',
  'Custom software and platform integration',
  'AI, intelligent automation, and process improvement',
]

const procurementItems = [
  { label: 'Legal business entity details', status: 'To be confirmed by Novaris' },
  { label: 'UEI and CAGE code', status: 'Not provided — confirm before publication' },
  { label: 'SAM.gov registration status', status: 'Not provided — confirm before publication' },
  { label: 'NAICS and PSC codes', status: 'To be confirmed for applicable opportunities' },
  { label: 'Socioeconomic certifications', status: 'Not provided — do not infer or claim' },
  { label: 'Contract vehicles and schedule access', status: 'Not provided — confirm before publication' },
  { label: 'Government past performance', status: 'No information supplied for publication' },
]

export default function GovernmentPage() {
  return (
    <main>
      <PageIntro eyebrow="Government solutions" title="Technology Solutions for Government and Public-Sector Organizations." description="Delivering technology consulting and professional services to support government modernization and mission-critical initiatives." />
      <section className="section gov-intro-section">
        <div className="container gov-intro-grid">
          <div className="gov-intro-copy"><Eyebrow>Public sector capabilities</Eyebrow><h2>Technology support built around mission needs.</h2><p>Novaris brings enterprise technology capabilities to government programs and public-sector organizations. Our work spans modernization planning, business systems, cloud, data, software, and delivery support.</p><p>Engagement scope, contract access, and procurement details are confirmed for each opportunity. This page does not represent an assertion of registration, certification, contract vehicle, or past performance.</p></div>
          <div className="gov-image"><Image src="/images/novaris-civic.png" alt="Civic campus with contemporary public-sector architecture" fill sizes="(max-width: 800px) 100vw, 50vw" /></div>
        </div>
      </section>
      <section className="section gov-capabilities-section">
        <div className="container gov-capabilities-layout">
          <div><Eyebrow>Mission support</Eyebrow><h2>Relevant capabilities for complex environments.</h2><p>Technology consulting and professional services aligned with modernization and mission-critical initiatives.</p></div>
          <ul className="check-list gov-capability-list">{capabilities.map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul>
        </div>
      </section>
      <section className="section procurement-section"><div className="container"><div className="procurement-header"><div><Eyebrow>Procurement information</Eyebrow><h2>Connect with our team.</h2><p>For acquisition and teaming inquiries, contact Novaris directly for current company information and opportunity-specific details.</p><Link className="text-link" href="/government/capability-statement">Request a capability statement <ArrowUpRight aria-hidden="true" /></Link></div></div></div></section>
      <section className="section teaming-section">
        <div className="container"><SectionHeading eyebrow="Partner with Novaris" title="An informed, opportunity-specific conversation." description="Prime contractors and potential teaming partners are invited to discuss relevant requirements, capability fit, and next steps directly with our team." /><div className="teaming-grid"><article><Handshake aria-hidden="true" /><h3>Teaming discussions</h3><p>Explore potential alignment around an identified opportunity and its requirements.</p></article><article><ShieldCheck aria-hidden="true" /><h3>Responsive coordination</h3><p>Confirm capability fit, points of contact, and requested company information directly.</p></article><article><Landmark aria-hidden="true" /><h3>Mission context</h3><p>Discuss the operational environment, outcomes, and delivery needs for the work.</p></article></div></div>
      </section>
      <section className="gov-contact-band"><div className="container gov-contact-inner"><div><Eyebrow light>Government inquiries</Eyebrow><h2>Let&apos;s discuss the requirement.</h2><p>For solicitations, teaming inquiries, or capability discussions, connect with Novaris directly.</p></div><Link className="button button-light" href="/contact">Contact Our Team <ArrowUpRight aria-hidden="true" /></Link></div></section>
    </main>
  )
}
