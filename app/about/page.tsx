import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Compass, Layers3, UsersRound } from 'lucide-react'
import { CtaBand, Eyebrow, PageIntro, SectionHeading } from '@/components/site/shared-sections'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn how Novaris Consulting Group approaches enterprise and public-sector technology consulting and delivery.',
}

const principles = [
  { title: 'Practical by design', text: 'Advice and solutions grounded in your operating environment, priorities, and constraints.', icon: Compass },
  { title: 'Connected thinking', text: 'A view across business processes, enterprise systems, data, and delivery.', icon: Layers3 },
  { title: 'Collaborative delivery', text: 'Working alongside stakeholders to move complex initiatives forward.', icon: UsersRound },
]

export default function AboutPage() {
  return (
    <main>
      <PageIntro eyebrow="About Novaris" title="Technology work that starts with your priorities." description="Novaris Consulting Group helps enterprises and public-sector organizations address complex technology challenges with practical expertise and focused delivery." />
      <section className="section about-story">
        <div className="container about-story-grid">
          <div className="about-story-copy">
            <Eyebrow>Our perspective</Eyebrow>
            <h2>Better technology outcomes begin with a clear understanding of the work.</h2>
            <p>Modernization is rarely just a systems question. It calls for a thoughtful view of business processes, data, architecture, and the people responsible for change.</p>
            <p>Novaris brings together technology consulting, enterprise solutions, and specialized professional services to help organizations plan and deliver meaningful change.</p>
            <Link href="/services" className="text-link">Explore our capabilities <ArrowUpRight aria-hidden="true" /></Link>
          </div>
          <div className="about-photo">
            <Image src="/images/novaris-civic.png" alt="Contemporary civic architecture in natural daylight" width={1180} height={790} sizes="(max-width: 800px) 100vw, 50vw" />
            <span>Enterprise and public-sector technology</span>
          </div>
        </div>
      </section>
      <section className="section principles-section">
        <div className="container">
          <SectionHeading eyebrow="How we think" title="A thoughtful partner for complex work." description="Our approach connects the strategic view with the practical realities of technology delivery." />
          <div className="principles-grid">
            {principles.map(({ title, text, icon: Icon }) => <article className="principle-card" key={title}><span className="service-icon"><Icon aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>
      <section className="section offerings-section"><div className="container"><SectionHeading eyebrow="Purpose and principles" title="Practical technology work, in service of meaningful outcomes." description="Novaris brings strategy, architecture, engineering and delivery support together around organizational priorities."/><div className="content-grid"><article className="content-card"><h3>Mission</h3><p>Help organizations address complex business and public-sector challenges through thoughtful technology consulting and delivery.</p></article><article className="content-card"><h3>Vision</h3><p>Support organizations in building digital services, data foundations and technology environments that remain useful and sustainable.</p></article><article className="content-card"><h3>Core values</h3><p>Practicality, accountability, collaboration, responsible technology and customer ownership.</p></article><article className="content-card"><h3>Delivery organization</h3><p>Engagements may bring together leadership, program coordination, architecture, engineering, data and quality assurance. Specific staffing and responsibilities are agreed for each opportunity.</p></article><article className="content-card"><h3>Industry experience</h3><p>Leadership experience includes government, utilities, financial services, healthcare, manufacturing and retail technology environments.</p></article><article className="content-card"><h3>Corporate governance</h3><p>Scope, decision rights, delivery checkpoints, quality review and customer acceptance are defined with the organization at the start of an engagement.</p></article></div></div></section>
      <section className="section approach-section">
        <div className="container approach-layout">
          <div><Eyebrow>Our working model</Eyebrow><h2>From understanding to continuous improvement.</h2></div>
          <div className="approach-steps">
            <article><span>01</span><div><h3>Discover</h3><p>Understand needs, systems, risks, and intended outcomes.</p></div></article>
            <article><span>02</span><div><h3>Design & deliver</h3><p>Develop an actionable plan and implement the right solution.</p></div></article>
            <article><span>03</span><div><h3>Support & improve</h3><p>Measure progress, optimize performance, and plan what comes next.</p></div></article>
          </div>
        </div>
      </section>
      <section className="section" id="leadership"><div className="container"><SectionHeading eyebrow="Leadership" title="Experienced leadership, focused on your priorities." description="Meet the people guiding Novaris Consulting Group." /><div className="content-grid">{[{name:'Zima Khan',role:'Founder & CEO'},{name:'Faraz Khan',role:'Co-Founder & COO'},{name:'Ahmed Quadri',role:'Managing Partner'},{name:'Nazeer Mujtaba',role:'Managing Partner'}].map(person => <article className="content-card" key={person.name}><h3>{person.name}</h3><p>{person.role}</p></article>)}</div></div></section>
      <CtaBand title="A partner for your next initiative." description="Tell us what you are working toward. We would welcome a conversation about your goals." button="Contact Novaris" />
    </main>
  )
}
