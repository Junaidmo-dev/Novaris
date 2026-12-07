import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CtaBand, PageIntro } from '@/components/site/shared-sections'

export const metadata: Metadata = { title: 'Industries', description: 'Technology solutions across government, education, utilities and enterprise environments.' }

const industries = [
  ['government-municipal', 'Government & Municipal', 'Modernize resident services and public-sector digital platforms.'],
  ['education', 'Education & School Systems', 'Connect student data and create trusted reporting for school leaders.'],
  ['energy-utilities', 'Energy & Utilities', 'Improve operational visibility across utility technology environments.'],
  ['healthcare', 'Healthcare', 'Connect systems and information across healthcare operations.'],
  ['manufacturing', 'Manufacturing', 'Align enterprise applications, operational data and analytics.'],
  ['financial-services', 'Financial Services', 'Support governed data, reporting and enterprise modernization.'],
  ['retail', 'Retail & Consumer Goods', 'Connect digital experiences, data and business applications.'],
]

export default function IndustriesPage() {
  return <main><PageIntro eyebrow="Industries" title="Technology Solutions for Complex Industry Challenges." description="Different missions and operating environments call for solutions shaped around the work. Explore how Novaris capabilities may support public-sector and enterprise organizations."/><section className="section"><div className="container content-grid">{industries.map(([slug, title, description]) => <Link className="content-card" href={`/industries/${slug}`} key={slug}><h2>{title}</h2><p>{description}</p><span className="text-link">Explore industry <ArrowUpRight aria-hidden="true"/></span></Link>)}</div></section><CtaBand title="Let's discuss your priorities."/></main>
}
