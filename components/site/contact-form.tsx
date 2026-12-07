'use client'

import { useState, type FormEvent } from 'react'
import { ArrowUpRight, CheckCircle2, CircleAlert } from 'lucide-react'

type Status = { kind: 'success' | 'error'; message: string } | null

export function ContactForm() {
  const [status, setStatus] = useState<Status>(null)
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus(null)
    setPending(true)
    const form = event.currentTarget
    const formData = new FormData(form)
    const payload = Object.fromEntries(formData.entries())
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'We could not deliver your inquiry. Please try again.')
      form.reset()
      setStatus({ kind: 'success', message: 'Your inquiry was sent. Thank you for contacting Novaris.' })
    } catch (error) {
      setStatus({ kind: 'error', message: error instanceof Error ? error.message : 'We could not deliver your inquiry. Please email info@novarisconsultinggroup.us.' })
    } finally {
      setPending(false)
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      {status && <div className={`form-feedback form-feedback-${status.kind}`} role="status" aria-live="polite">{status.kind === 'success' ? <CheckCircle2 aria-hidden="true" /> : <CircleAlert aria-hidden="true" />}<span>{status.message}{status.kind === 'error' && <> <a href="mailto:info@novarisconsultinggroup.us">Email Novaris directly.</a></>}</span></div>}
      <div className="form-grid">
        <label className="form-field"><span>Full name <b aria-hidden="true">*</b></span><input autoComplete="name" name="name" required minLength={2} maxLength={120} /></label>
        <label className="form-field"><span>Business email <b aria-hidden="true">*</b></span><input autoComplete="email" type="email" name="email" required maxLength={254} /></label>
        <label className="form-field"><span>Organization</span><input autoComplete="organization" name="organization" maxLength={160} /></label>
        <label className="form-field"><span>Phone number <small>(optional)</small></span><input type="tel" name="phone" autoComplete="tel" maxLength={50} /></label>
        <label className="form-field"><span>Job title <small>(optional)</small></span><input name="jobTitle" autoComplete="organization-title" maxLength={120} /></label>
        <label className="form-field"><span>Industry <b aria-hidden="true">*</b></span><select name="industry" required defaultValue=""><option value="" disabled>Select an industry</option><option>Government & Municipal</option><option>Education</option><option>Energy & Utilities</option><option>Healthcare</option><option>Manufacturing</option><option>Financial Services</option><option>Retail & Consumer Goods</option><option>Other</option></select></label>
        <label className="form-field"><span>Area of interest <b aria-hidden="true">*</b></span><select name="interest" required defaultValue=""><option value="" disabled>Select an area</option><option>Government & Municipal Solutions</option><option>Education Analytics</option><option>Digital Transformation</option><option>Data Engineering & Analytics</option><option>AI & Intelligent Automation</option><option>Cloud Modernization</option><option>SAP & Enterprise Applications</option><option>Government Contracting</option><option>Strategic Partnerships</option><option>Other</option></select></label>
        <label className="form-field form-field-wide"><span>Project description <b aria-hidden="true">*</b></span><textarea name="message" required minLength={10} maxLength={5000} rows={5} placeholder="Share a brief overview of your goals or requirements." /></label>
      </div>
      <label className="honeypot" aria-hidden="true" tabIndex={-1}>Leave this field empty<input name="website" autoComplete="off" tabIndex={-1} /></label>
      <p className="privacy-note">Please do not include sensitive, classified, export-controlled, or procurement-sensitive information. Your inquiry is sent only after delivery is configured. If delivery is unavailable, the form will tell you.</p>
      <label className="form-field"><span><input type="checkbox" required name="privacy" value="acknowledged" /> I acknowledge the <a href="/privacy">privacy information</a>.</span></label>
      <button className="button button-blue" type="submit" disabled={pending}>{pending ? 'Sending…' : 'Send inquiry'} <ArrowUpRight aria-hidden="true" /></button>
    </form>
  )
}
