'use client';

import { useState, type FormEvent } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import type { PartnerInquiry } from '@/types/commerce';
import { generateOrderReference, cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

const BUSINESS_TYPES: PartnerInquiry['businessType'][] = [
  'Luxury Hotel Spa',
  'Independent Spa / Hammam',
  'Dermatology / Medspa Clinic',
  'Department Store / Luxury Retail',
  'Regional Distributor',
];

const REGIONS: PartnerInquiry['region'][] = [
  'Qatar & GCC',
  'Canada',
  'United States',
  'Europe / UK',
  'Other International',
];

const ROOM_TIERS: PartnerInquiry['locationsOrRooms'][] = ['1-3', '4-10', '11-25', '25+'];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM: PartnerInquiry = {
  fullName: '',
  roleTitle: '',
  businessName: '',
  businessType: 'Luxury Hotel Spa',
  region: 'Qatar & GCC',
  email: '',
  phone: '',
  website: '',
  locationsOrRooms: '4-10',
  requestDiscoveryKit: true,
  notes: '',
};

export function PartnerInquiryForm() {
  const [form, setForm] = useState<PartnerInquiry>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const updateField = <K extends keyof PartnerInquiry>(
    key: K,
    value: PartnerInquiry[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.';
    }
    if (!form.roleTitle.trim()) {
      nextErrors.roleTitle = 'Role or title is required.';
    }
    if (!form.businessName.trim()) {
      nextErrors.businessName = 'Business or property name is required.';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid business email address.';
    }
    if (form.phone.trim().length < 7) {
      nextErrors.phone = 'Enter a valid contact telephone number.';
    }
    if (form.notes.trim().length < 10) {
      nextErrors.notes = 'Share brief context on your treatment menu or retail space.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const ref = generateOrderReference(`${form.email}|${form.businessName}`).replace(
      'MA-2026-',
      'MA-PRT-2026-',
    );
    setSubmittedRef(ref);
  };

  if (submittedRef) {
    return (
      <div className="border-t border-burgundy pt-8">
        <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy">
          <Check size={14} strokeWidth={1.25} aria-hidden="true" />
          Inquiry Logged
        </div>
        <h3 className="mt-3 font-serif text-[30px] font-normal text-espresso sm:text-[36px]">
          Thank you, {form.fullName}.
        </h3>
        <p className="mt-3 max-w-xl font-sans text-[14px] leading-[1.7] text-stone">
          Our Hospitality &amp; Retail Partnerships Desk has registered your dossier for{' '}
          <span className="font-medium text-espresso">{form.businessName}</span> (
          {form.region}). Reference:{' '}
          <span className="font-mono text-[13px] font-medium tabular-nums text-espresso">
            {submittedRef}
          </span>
          .
        </p>
        {form.requestDiscoveryKit && (
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.1em] text-sage">
            Professional Discovery Coffret request noted.
          </p>
        )}
        <Button
          variant="secondary"
          className="mt-8"
          onClick={() => {
            setForm(INITIAL_FORM);
            setSubmittedRef(null);
          }}
        >
          Submit Another Inquiry
        </Button>
      </div>
    );
  }

  const inputClass = (key: string) => cn('input-luxury', errors[key] && 'input-luxury-error');
  const labelClass =
    'mb-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-stone';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-7">
      <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
        <div>
          <label htmlFor="partner-fullName" className={labelClass}>
            Full Name
          </label>
          <input
            id="partner-fullName"
            type="text"
            value={form.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            className={inputClass('fullName')}
          />
          {errors.fullName && (
            <p className="mt-1.5 font-sans text-[11px] text-error">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="partner-roleTitle" className={labelClass}>
            Role / Title
          </label>
          <input
            id="partner-roleTitle"
            type="text"
            value={form.roleTitle}
            onChange={(e) => updateField('roleTitle', e.target.value)}
            placeholder="Spa Director, Buyer"
            className={inputClass('roleTitle')}
          />
          {errors.roleTitle && (
            <p className="mt-1.5 font-sans text-[11px] text-error">{errors.roleTitle}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="partner-businessName" className={labelClass}>
            Property / Business Name
          </label>
          <input
            id="partner-businessName"
            type="text"
            value={form.businessName}
            onChange={(e) => updateField('businessName', e.target.value)}
            className={inputClass('businessName')}
          />
          {errors.businessName && (
            <p className="mt-1.5 font-sans text-[11px] text-error">
              {errors.businessName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="partner-businessType" className={labelClass}>
            Partnership Category
          </label>
          <div className="relative">
            <select
              id="partner-businessType"
              value={form.businessType}
              onChange={(e) =>
                updateField('businessType', e.target.value as PartnerInquiry['businessType'])
              }
              className="input-luxury cursor-pointer appearance-none bg-transparent pr-8"
            >
              {BUSINESS_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              strokeWidth={1.25}
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-stone"
            />
          </div>
        </div>

        <div>
          <label htmlFor="partner-region" className={labelClass}>
            Primary Region
          </label>
          <div className="relative">
            <select
              id="partner-region"
              value={form.region}
              onChange={(e) =>
                updateField('region', e.target.value as PartnerInquiry['region'])
              }
              className="input-luxury cursor-pointer appearance-none bg-transparent pr-8"
            >
              {REGIONS.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              strokeWidth={1.25}
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-stone"
            />
          </div>
        </div>

        <div>
          <label htmlFor="partner-email" className={labelClass}>
            Business Email
          </label>
          <input
            id="partner-email"
            type="email"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            className={inputClass('email')}
          />
          {errors.email && (
            <p className="mt-1.5 font-sans text-[11px] text-error">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="partner-phone" className={labelClass}>
            Telephone
          </label>
          <input
            id="partner-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            className={inputClass('phone')}
          />
          {errors.phone && (
            <p className="mt-1.5 font-sans text-[11px] text-error">{errors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="partner-website" className={labelClass}>
            Website (Optional)
          </label>
          <input
            id="partner-website"
            type="url"
            value={form.website ?? ''}
            onChange={(e) => updateField('website', e.target.value)}
            placeholder="https://"
            className={inputClass('website')}
          />
        </div>

        <div>
          <label htmlFor="partner-locations" className={labelClass}>
            Treatment Rooms / Locations
          </label>
          <div className="relative">
            <select
              id="partner-locations"
              value={form.locationsOrRooms}
              onChange={(e) =>
                updateField(
                  'locationsOrRooms',
                  e.target.value as PartnerInquiry['locationsOrRooms'],
                )
              }
              className="input-luxury cursor-pointer appearance-none bg-transparent pr-8"
            >
              {ROOM_TIERS.map((tier) => (
                <option key={tier} value={tier}>
                  {tier}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              strokeWidth={1.25}
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-stone"
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="partner-notes" className={labelClass}>
            Program Goals &amp; Launch Timing
          </label>
          <textarea
            id="partner-notes"
            rows={4}
            value={form.notes}
            onChange={(e) => updateField('notes', e.target.value)}
            placeholder="Outline your treatment suites, retail assortment needs, or target opening window…"
            className={cn(inputClass('notes'), 'resize-y')}
          />
          {errors.notes && (
            <p className="mt-1.5 font-sans text-[11px] text-error">{errors.notes}</p>
          )}
        </div>
      </div>

      {/* Custom Architectural 16x16 Burgundy Checkbox */}
      <label className="group flex cursor-pointer select-none items-start gap-3 py-1">
        <input
          type="checkbox"
          checked={form.requestDiscoveryKit}
          onChange={(e) => updateField('requestDiscoveryKit', e.target.checked)}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className={cn(
            'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-none border transition-colors peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-espresso',
            form.requestDiscoveryKit
              ? 'border-burgundy bg-burgundy text-alabaster'
              : 'border-espresso/40 bg-transparent group-hover:border-espresso',
          )}
        >
          {form.requestDiscoveryKit && <Check size={11} strokeWidth={1.5} />}
        </span>
        <span className="font-sans text-[13px] leading-[1.55] text-espresso">
          Request the Professional Discovery Coffret and wholesale rate sheet.
        </span>
      </label>

      <Button type="submit" variant="primary" fullWidth>
        Submit Partnership Inquiry
      </Button>
    </form>
  );
}
