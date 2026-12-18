'use client'

import { useActionState, useState } from 'react'
import { Turnstile } from '@/components/Turnstile'
import { submitGiftForm, type GiftFormState } from './actions'

const initialState: GiftFormState = { status: 'idle' }

const SIZES = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL']
const COUNTRIES = [
  'United States',
  'Canada',
  'Mexico',
  'United Kingdom',
  'Ireland',
  'Germany',
  'France',
  'Netherlands',
  'Spain',
  'Italy',
  'Australia',
  'India',
  'Japan',
  'Singapore',
  'Other',
]

const inputClass =
  'w-full rounded-[3px] border border-neutral-300 bg-white px-4 py-3 text-[15px] text-neutral-900 placeholder:text-neutral-400 focus:border-[#E01F26] focus:outline-none focus:ring-1 focus:ring-[#E01F26]'
const selectClass = `${inputClass} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23333' stroke-width='1.5'/%3E%3C/svg%3E")] bg-[length:12px_8px] bg-[right_1rem_center] bg-no-repeat pr-10`

type Values = Record<string, string>
const EMPTY: Values = {
  firstName: '',
  lastName: '',
  company: '',
  jobTitle: '',
  email: '',
  phone: '',
  address1: '',
  address2: '',
  city: '',
  state: '',
  zip: '',
  country: 'United States',
  jacketSize: '',
  fit: '',
  notes: '',
}

function Field({
  label,
  htmlFor,
  required,
  className = '',
  children,
}: {
  label: string
  htmlFor: string
  required?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold text-neutral-800">
        {label}
        {required && <span className="text-neutral-800"> *</span>}
      </label>
      {children}
    </div>
  )
}

export function GiftForm() {
  const [state, formAction, pending] = useActionState(submitGiftForm, initialState)
  // Controlled fields so nothing is wiped if the server sends back an error.
  const [values, setValues] = useState<Values>(EMPTY)
  const [adult, setAdult] = useState(false)

  const bind = (name: string) => ({
    id: `gift-${name}`,
    name,
    value: values[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setValues((prev) => ({ ...prev, [name]: e.target.value })),
  })

  if (state.status === 'success') {
    return (
      <div className="flex flex-col items-start py-10">
        <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#E01F26] text-white">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-neutral-900">You&rsquo;re all set.</h2>
        <p className="max-w-md text-neutral-600">
          Thanks{values.firstName ? `, ${values.firstName}` : ''}. We have your details and your jacket, backpack and
          wine will be on their way soon. Keep an eye out for the delivery, as the wine needs an adult
          signature.
        </p>
      </div>
    )
  }

  return (
    <form action={formAction} className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
      {/* Honeypot: hidden from people, filled in by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Field label="First name" htmlFor="gift-firstName" required>
        <input {...bind('firstName')} required autoComplete="given-name" placeholder="Jane" className={inputClass} />
      </Field>
      <Field label="Last name" htmlFor="gift-lastName" required>
        <input {...bind('lastName')} required autoComplete="family-name" placeholder="Doe" className={inputClass} />
      </Field>

      <Field label="Company" htmlFor="gift-company" required>
        <input {...bind('company')} required autoComplete="organization" placeholder="Company name" className={inputClass} />
      </Field>
      <Field label="Job title" htmlFor="gift-jobTitle">
        <input {...bind('jobTitle')} autoComplete="organization-title" placeholder="Title" className={inputClass} />
      </Field>

      <Field label="Work email" htmlFor="gift-email" required>
        <input {...bind('email')} type="email" required autoComplete="email" placeholder="jane@company.com" className={inputClass} />
      </Field>
      <Field label="Phone (for the courier)" htmlFor="gift-phone">
        <input {...bind('phone')} type="tel" autoComplete="tel" placeholder="(555) 555-5555" className={inputClass} />
      </Field>

      <Field label="Shipping address" htmlFor="gift-address1" required className="sm:col-span-2">
        <input {...bind('address1')} required autoComplete="address-line1" placeholder="Street address" className={inputClass} />
      </Field>
      <Field label="Apartment, suite, floor" htmlFor="gift-address2" className="sm:col-span-2">
        <input {...bind('address2')} autoComplete="address-line2" placeholder="Suite 100" className={inputClass} />
      </Field>

      <Field label="City" htmlFor="gift-city" required>
        <input {...bind('city')} required autoComplete="address-level2" className={inputClass} />
      </Field>
      <Field label="State / Region" htmlFor="gift-state" required>
        <input {...bind('state')} required autoComplete="address-level1" className={inputClass} />
      </Field>

      <Field label="ZIP / Postal code" htmlFor="gift-zip" required>
        <input {...bind('zip')} required autoComplete="postal-code" className={inputClass} />
      </Field>
      <Field label="Country" htmlFor="gift-country" required>
        <select {...bind('country')} required autoComplete="country-name" className={selectClass}>
          {COUNTRIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Jacket size" htmlFor="gift-jacketSize" required>
        <select {...bind('jacketSize')} required className={selectClass}>
          <option value="" disabled>
            Select size
          </option>
          {SIZES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Fit" htmlFor="gift-fit" required>
        <select {...bind('fit')} required className={selectClass}>
          <option value="" disabled>
            Select fit
          </option>
          <option value="Men's">Men&rsquo;s</option>
          <option value="Women's">Women&rsquo;s</option>
        </select>
      </Field>

      <Field label="Delivery notes" htmlFor="gift-notes" className="sm:col-span-2">
        <textarea
          {...bind('notes')}
          rows={3}
          placeholder="Gate code, reception hours, anything the courier should know"
          className={inputClass}
        />
      </Field>

      <label className="flex items-start gap-3 text-sm text-neutral-700 sm:col-span-2">
        <input
          type="checkbox"
          name="adultSignature"
          value="yes"
          required
          checked={adult}
          onChange={(e) => setAdult(e.target.checked)}
          className="mt-0.5 h-4 w-4 accent-[#E01F26]"
        />
        <span>
          I&rsquo;m 21 or older, and someone 21+ will be available to sign for the wine. <span>*</span>
        </span>
      </label>

      <div className="sm:col-span-2">
        <Turnstile />
      </div>

      {state.status === 'error' && <p className="text-sm text-red-600 sm:col-span-2">{state.message}</p>}

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-[3px] bg-[#E01F26] px-8 py-4 text-base font-bold text-white transition hover:bg-[#c41a20] disabled:opacity-60 sm:w-auto"
        >
          {pending ? 'Sending…' : 'Send my gift'}
        </button>
      </div>
    </form>
  )
}
