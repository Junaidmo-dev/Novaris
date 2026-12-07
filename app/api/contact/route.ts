import { NextResponse } from 'next/server'
import { z } from 'zod'

const inquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  organization: z.string().trim().max(160).optional().default(''),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(50).optional().default(''),
  jobTitle: z.string().trim().max(120).optional().default(''),
  industry: z.string().trim().min(1).max(100),
  interest: z.string().trim().min(1).max(100),
  message: z.string().trim().min(10).max(5000),
  privacy: z.literal('acknowledged'),
  website: z.string().max(0).optional().default(''),
})

// Per-instance protection is a fallback. Production deployments should add a
// shared rate-limit store when running multiple serverless instances.
const windows = new Map<string, { count: number; expires: number }>()

export async function POST(request: Request) {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const now = Date.now()
  const limit = windows.get(forwarded)
  if (limit && limit.expires > now && limit.count >= 5) {
    return NextResponse.json({ error: 'Too many inquiries. Please try again later.' }, { status: 429 })
  }
  windows.set(forwarded, limit && limit.expires > now ? { count: limit.count + 1, expires: limit.expires } : { count: 1, expires: now + 15 * 60_000 })

  let payload: unknown
  try { payload = await request.json() } catch { return NextResponse.json({ error: 'Please check the form and try again.' }, { status: 400 }) }
  const parsed = inquirySchema.safeParse(payload)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Please check the required fields and try again.', fields: parsed.error.flatten().fieldErrors }, { status: 400 })
  }
  if (parsed.data.website) return NextResponse.json({ ok: true })

  const apiKey = process.env.RESEND_API_KEY
  const recipient = process.env.CONTACT_TO_EMAIL
  const sender = process.env.CONTACT_FROM_EMAIL
  if (!apiKey || !recipient || !sender) {
    return NextResponse.json({ error: 'Inquiry delivery is not configured yet. Please email info@novarisconsultinggroup.us directly.' }, { status: 503 })
  }

  const { name, organization, email, phone, jobTitle, industry, interest, message } = parsed.data
  const delivery = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: sender,
      to: [recipient],
      reply_to: email,
      subject: `Website inquiry — ${interest}`,
      text: [`Name: ${name}`, `Email: ${email}`, `Organization: ${organization || 'Not provided'}`, `Phone: ${phone || 'Not provided'}`, `Job title: ${jobTitle || 'Not provided'}`, `Industry: ${industry}`, `Area of interest: ${interest}`, '', 'How can we help?', message].join('\n'),
    }),
    cache: 'no-store',
  })
  if (!delivery.ok) return NextResponse.json({ error: 'We could not deliver your inquiry just now. Please email info@novarisconsultinggroup.us directly.' }, { status: 502 })
  return NextResponse.json({ ok: true })
}
