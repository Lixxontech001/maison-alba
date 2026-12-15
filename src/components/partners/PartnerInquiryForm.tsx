'use client';

import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import type { PartnerInquiry } from '@/types/commerce';
import { generateOrderReference, cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import {
  LuxuryInput,
  LuxurySelect,
  LuxuryTextarea,
} from '@/components/ui/LuxuryField';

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
      <div className="border-t border-champagne pt-8">
        <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-champagne">
          <Check size={14} strokeWidth={1.25} aria-hidden="true" />
          Inquiry Logged
        </div>
        <h3 className="mt-3 font-serif text-[30px] font-normal text-espresso sm:text-[36px]">
          Thank you, {form.fullName}.
        </h3>
        <p className="mt-3 max-w-xl font-sans text-[14px] leading-[1.7] text-stone">
          Our Partnerships team has recorded your inquiry for{' '}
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

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
        <LuxuryInput
          id="partner-fullName"
          label="Full Name"
          type="text"
          value={form.fullName}
          onChange={(e) => updateField('fullName', e.target.value)}
          error={errors.fullName}
          wrapperClassName="col-span-2 sm:col-span-1"
        />

        <LuxuryInput
          id="partner-roleTitle"
          label="Role / Title"
          type="text"
          value={form.roleTitle}
          onChange={(e) => updateField('roleTitle', e.target.value)}
          hint="Spa Director, Buyer"
          error={errors.roleTitle}
          wrapperClassName="col-span-2 sm:col-span-1"
        />

        <LuxuryInput
          id="partner-businessName"
          label="Property / Business Name"
          type="text"
          value={form.businessName}
          onChange={(e) => updateField('businessName', e.target.value)}
          error={errors.businessName}
          wrapperClassName="col-span-2"
        />

        <LuxurySelect
          id="partner-businessType"
          label="Partnership Category"
          value={form.businessType}
          onChange={(e) =>
            updateField('businessType', e.target.value as PartnerInquiry['businessType'])
          }
          wrapperClassName="col-span-2 sm:col-span-1"
        >
          {BUSINESS_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </LuxurySelect>

        <LuxurySelect
          id="partner-region"
          label="Primary Region"
          value={form.region}
          onChange={(e) =>
            updateField('region', e.target.value as PartnerInquiry['region'])
          }
          wrapperClassName="col-span-2 sm:col-span-1"
        >
          {REGIONS.map((region) => (
            <option key={region} value={region}>
              {region}
            </option>
          ))}
        </LuxurySelect>

        <LuxuryInput
          id="partner-email"
          label="Business Email"
          type="email"
          value={form.email}
          onChange={(e) => updateField('email', e.target.value)}
          showValid={EMAIL_PATTERN.test(form.email.trim())}
          error={errors.email}
          wrapperClassName="col-span-2 sm:col-span-1"
        />

        <LuxuryInput
          id="partner-phone"
          label="Telephone"
          type="tel"
          value={form.phone}
          onChange={(e) => updateField('phone', e.target.value)}
          error={errors.phone}
          wrapperClassName="col-span-2 sm:col-span-1"
        />

        <LuxuryInput
          id="partner-website"
          label="Website (Optional)"
          type="url"
          value={form.website ?? ''}
          onChange={(e) => updateField('website', e.target.value)}
          hint="https://"
        />

        <LuxurySelect
          id="partner-locations"
          label="Rooms / Locations"
          value={form.locationsOrRooms}
          onChange={(e) =>
            updateField(
              'locationsOrRooms',
              e.target.value as PartnerInquiry['locationsOrRooms'],
            )
          }
        >
          {ROOM_TIERS.map((tier) => (
            <option key={tier} value={tier}>
              {tier}
            </option>
          ))}
        </LuxurySelect>

        <LuxuryTextarea
          id="partner-notes"
          label="Program Goals & Launch Timing"
          rows={4}
          value={form.notes}
          onChange={(e) => updateField('notes', e.target.value)}
          hint="Outline your treatment suites, retail assortment needs, or target opening window…"
          error={errors.notes}
          wrapperClassName="col-span-2"
        />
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
              : 'border-espresso/40 bg-transparent group-hover:border-champagne',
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
