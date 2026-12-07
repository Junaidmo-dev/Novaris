import type { Metadata } from 'next'
import Link from 'next/link'
import { PageIntro, CtaBand, Eyebrow } from '@/components/site/shared-sections'
import { PrintButton } from '@/components/site/print-button'
import { capabilityMatrix } from '@/lib/company-config'

export const metadata: Metadata = { title: 'Government Capability Statement', description: 'Review Novaris Consulting Group capabilities and request an approved capability statement.' }

export default function CapabilityStatement() {
  return <main className="capability-page"><PageIntro eyebrow="Government contracting" title="Capabilities for Complex Public-Sector Challenges." description="A capability overview for government agencies, acquisition teams and potential teaming partners. Procurement identifiers and credentials are provided directly after verification."/>
    <section className="section"><div className="container capability-sheet">
      <div className="capability-sheet-head"><div><Eyebrow>Novaris Consulting Group</Eyebrow><h2>Technology consulting and delivery support</h2></div><PrintButton/></div>
      <section><h3>Company overview</h3><p>Novaris Consulting Group helps organizations modernize digital platforms, transform complex data, and apply cloud, enterprise application and AI technologies. Work connects strategy, architecture, implementation and ongoing support.</p></section>
      <section><h3>Core competencies</h3><div className="capability-grid">{['Digital experience and application modernization','Data engineering and enterprise analytics','AI and intelligent automation','Cloud and enterprise transformation','SAP and enterprise applications','IT professional services','Government and municipal digital solutions','Education data and analytics'].map(item=><p key={item}>{item}</p>)}</div></section>
      <section><h3>Delivery differentiators</h3><div className="capability-grid">{['Business-first solution design','Integrated architecture and engineering','Structured project governance','Security and accessibility considered by design','Quality assurance and customer acceptance','Knowledge transfer and customer ownership'].map(item=><p key={item}>{item}</p>)}</div></section>
      <section><h3>Leadership</h3><div className="leadership-print-grid">{[['Zima Khan','Founder & CEO'],['Faraz Khan','Co-Founder & COO'],['Ahmed Quadri','Managing Partner'],['Nazeer Mujtaba','Managing Partner']].map(([name, role])=><p key={name}><strong>{name}</strong><br/>{role}</p>)}</div><p>Leadership experience includes government, utilities, financial services, healthcare, manufacturing and retail technology environments. Individual experience is distinct from Novaris corporate past performance.</p></section>
      <section><h3>Technology capability areas</h3>{capabilityMatrix.map(group => <p className="capability-line" key={group.category}><strong>{group.category}:</strong> {group.technologies.filter(item => item.status === 'verified' || item.status === 'delivery-ready').map(item => item.name).join(', ')}</p>)}<p>Proposed technologies and reference architectures are discussed separately and are not asserted as verified delivery credentials.</p></section>
      <section><h3>Past performance and procurement</h3><p>No Novaris corporate project examples or procurement identifiers are currently published here. Legal entity details, UEI, CAGE, NAICS, SAM status, ownership, certifications and contract vehicles are shared only after verification and approval.</p></section>
      <section><h3>Business contact</h3><p><a href="mailto:info@novarisconsultinggroup.us">info@novarisconsultinggroup.us</a> · United States</p><p>Request an approved statement or discuss an opportunity through the inquiry form.</p><Link className="button button-blue print-control" href="/contact">Request Capability Statement</Link></section>
    </div></section><CtaBand title="Discuss a government technology initiative." button="Contact Novaris"/>
  </main>
}
