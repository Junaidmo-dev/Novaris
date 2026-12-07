import type { Metadata } from 'next'
import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { ContactForm } from '@/components/site/contact-form'
import { Eyebrow } from '@/components/site/shared-sections'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Connect with Novaris Consulting Group to discuss technology requirements, business objectives, or government opportunities.',
}

export default function ContactPage() {
  return (
    <main>
      <section className="contact-hero">
        <div className="container contact-hero-inner"><Eyebrow>Contact Novaris</Eyebrow><h1>Let&apos;s Discuss Your Next Technology Initiative.</h1><p>Tell us about your technology requirements, business objectives, or government opportunity. Our team will be glad to hear from you.</p></div>
      </section>
      <section className="section contact-main-section">
        <div className="container contact-layout">
          <aside className="contact-aside">
            <div><Eyebrow>Get in touch</Eyebrow><h2>Start a thoughtful conversation.</h2><p>Share a brief overview and the right Novaris contact can follow up.</p></div>
            <div className="contact-method"><span><Mail aria-hidden="true" /></span><div><small>Email</small><a href="mailto:info@novarisconsultinggroup.us">info@novarisconsultinggroup.us <ArrowUpRight aria-hidden="true" /></a></div></div>
            <div className="contact-method"><span><MapPin aria-hidden="true" /></span><div><small>Serving</small><p>Organizations across the United States</p></div></div>
          </aside>
          <div className="contact-form-card"><div className="form-heading"><h2>How can we help?</h2><p>Fields marked with <b>*</b> are required.</p></div><ContactForm /></div>
        </div>
      </section>
      <section className="contact-privacy"><div className="container"><p><strong>Privacy note</strong> — Your inquiry is sent only when email delivery is configured. The form reports any delivery failure and provides our direct email address. Please do not submit sensitive or procurement-sensitive information.</p></div></section>
    </main>
  )
}
