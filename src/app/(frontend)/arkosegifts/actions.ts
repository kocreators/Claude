'use server'

import { Resend } from 'resend'
import { getCachedPayload } from '@/lib/getCachedPayload'

export type GiftFormState = { status: 'idle' | 'success' | 'error'; message?: string }

// Every successful gift request is emailed here.
const NOTIFY_TO = 'sales@kocreators.com'

async function verifyTurnstile(token: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return true
  if (!token) return false
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ secret, response: token }),
  })
  const data = await res.json()
  return Boolean(data.success)
}

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const FIELDS: [key: string, label: string, required: boolean][] = [
  ['firstName', 'First name', true],
  ['lastName', 'Last name', true],
  ['company', 'Company', true],
  ['jobTitle', 'Job title', false],
  ['email', 'Work email', true],
  ['phone', 'Phone', false],
  ['address1', 'Shipping address', true],
  ['address2', 'Apartment, suite, floor', false],
  ['city', 'City', true],
  ['state', 'State / Region', true],
  ['zip', 'ZIP / Postal code', true],
  ['country', 'Country', true],
  ['jacketSize', 'Jacket size', true],
  ['fit', 'Fit', true],
  ['notes', 'Delivery notes', false],
]

export async function submitGiftForm(_prev: GiftFormState, formData: FormData): Promise<GiftFormState> {
  try {
    // Honeypot: only bots fill this in. Fake success so they don't adapt.
    if (String(formData.get('website') || '')) return { status: 'success' }

    if (!(await verifyTurnstile(String(formData.get('cf-turnstile-response') || '')))) {
      return { status: 'error', message: 'Please complete the verification check above, then submit again.' }
    }

    const v: Record<string, string> = {}
    for (const [key] of FIELDS) v[key] = String(formData.get(key) || '').trim().slice(0, 1000)

    if (FIELDS.some(([key, , required]) => required && !v[key])) {
      return { status: 'error', message: 'Please fill in all the required fields.' }
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) {
      return { status: 'error', message: 'Please enter a valid email address.' }
    }
    if (formData.get('adultSignature') !== 'yes') {
      return { status: 'error', message: 'Please confirm someone 21 or older can sign for the wine.' }
    }

    const name = `${v.firstName} ${v.lastName}`.trim()
    const addressBlock = [
      v.address1,
      v.address2,
      `${v.city}, ${v.state} ${v.zip}`,
      v.country,
    ]
      .filter(Boolean)
      .join('\n')

    const summary = [
      'Arkose Labs holiday gift request (kocreators.com/arkosegifts)',
      '',
      ...FIELDS.filter(([key]) => v[key]).map(([key, label]) => `${label}: ${v[key]}`),
      'Adult (21+) signature confirmed: yes',
    ].join('\n')

    let saved = false
    let emailed = false

    // Keep a copy in the CMS too, so nothing is lost if an email bounces.
    try {
      const payload = await getCachedPayload()
      await payload.create({
        collection: 'form-submissions',
        data: {
          formType: 'contact',
          name,
          firstName: v.firstName,
          lastName: v.lastName,
          email: v.email,
          phone: v.phone,
          organization: v.company,
          productInterest: `Arkose Labs gift — jacket ${v.jacketSize} (${v.fit})`,
          message: summary,
        },
      })
      saved = true
    } catch (err) {
      console.error('Arkose gift: saving submission failed:', err)
    }

    if (process.env.RESEND_API_KEY) {
      try {
        const resend = new Resend(process.env.RESEND_API_KEY)
        const rows = FIELDS.filter(([key]) => v[key])
          .map(
            ([key, label]) =>
              `<tr><td style="padding:6px 12px 6px 0;color:#666;vertical-align:top;white-space:nowrap">${label}</td><td style="padding:6px 0;white-space:pre-wrap">${escape(v[key])}</td></tr>`,
          )
          .join('')
        const { error } = await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL || 'Kocreators <onboarding@resend.dev>',
          to: NOTIFY_TO,
          replyTo: v.email,
          subject: `Arkose Labs gift — ${name} (${v.company}) — jacket ${v.jacketSize} ${v.fit}`,
          text: `${summary}\n\nShip to:\n${name}\n${addressBlock}`,
          html: `<div style="font-family:Arial,sans-serif;font-size:14px;color:#111">
<h2 style="margin:0 0 4px">New Arkose Labs gift request</h2>
<p style="margin:0 0 16px;color:#666">Jacket + backpack + wine &middot; submitted at kocreators.com/arkosegifts</p>
<table style="border-collapse:collapse">${rows}
<tr><td style="padding:6px 12px 6px 0;color:#666">21+ signature</td><td style="padding:6px 0">Confirmed</td></tr></table>
<h3 style="margin:20px 0 4px">Ship to</h3>
<p style="margin:0;white-space:pre-wrap">${escape(`${name}\n${addressBlock}`)}${v.phone ? `\n${escape(v.phone)}` : ''}</p>
</div>`,
        })
        if (error) throw error
        emailed = true
      } catch (err) {
        console.error('Arkose gift: email to sales failed:', err)
      }
    } else {
      console.error('Arkose gift: RESEND_API_KEY is not set, no email sent')
    }

    if (!saved && !emailed) {
      return {
        status: 'error',
        message: 'Something went wrong sending your details. Please try again in a moment.',
      }
    }
    return { status: 'success' }
  } catch (err) {
    console.error('Arkose gift submission failed:', err)
    return { status: 'error', message: 'Something went wrong. Please try again in a moment.' }
  }
}
