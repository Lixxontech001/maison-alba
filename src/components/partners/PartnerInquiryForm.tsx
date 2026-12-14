'use client';

import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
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
      <div className="border border-burgundy bg-burgundy-tint p-7 sm:p-10">
        <div className="inline-flex items-center gap-2 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-burgundy">
          <Check size={14} strokeWidth={1.5} aria-hidden="true" />
          Inquiry Logged
        </div>
        <h3 className="mt-3 font-serif text-[28px] font-normal text-espresso sm:text-[34px]">
          Thank you, {form.fullName}.
        </h3>
        <p className="mt-3 font-sans text-[14px] leading-[1.68] text-stone">
          Our Hospitality &amp; Retail Partnerships Desk has registered your dossier for{' '}
          <span className="font-medium text-espresso">{form.businessName}</span> (
          {form.region}). Reference:{' '}
          <span className="font-medium tabular-nums text-espresso">{submittedRef}</span>.
        </p>
        {form.requestDiscoveryKit && (
          <p className="mt-3 font-sans text-[12px] text-sage">
            Professional Discovery Coffret request noted for dispatch review.
          </p>
        )}
        <Button
          variant="secondary"
          className="mt-7"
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

  const inputClass = (key: string) =>
    cn(
      'h-12 w-full rounded-none border bg-crisp px-4 font-sans text-[14px] text-espresso placeholder:text-stone/60 transition-colors focus:border-espresso focus:outline-none',
      errors[key] ? 'border-error' : 'border-hairline',
    );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="partner-fullName"
            className="mb-2 block font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone"
          >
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
          <label
            htmlFor="partner-roleTitle"
            className="mb-2 block font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone"
          >
            Role / Title
          </label>
          <input
            id="partner-roleTitle"
            type="text"
            value={form.roleTitle}
            onChange={(e) => updateField('roleTitle', e.target.value)}
            placeholder="Spa Director, Buyer..."
            className={inputClass('roleTitle')}
          />
          {errors.roleTitle && (
            <p className="mt-1.5 font-sans text-[11px] text-error">{errors.roleTitle}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="partner-businessName"
            className="mb-2 block font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone"
          >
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
          <label
            htmlFor="partner-businessType"
            className="mb-2 block font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone"
          >
            Partnership Category
          </label>
          <select
            id="partner-businessType"
            value={form.businessType}
            onChange={(e) =>
              updateField('businessType', e.target.value as PartnerInquiry['businessType'])
            }
            className={inputClass('businessType')}
          >
            {BUSINESS_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="partner-region"
            className="mb-2 block font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone"
          >
            Primary Region
          </label>
          <select
            id="partner-region"
            value={form.region}
            onChange={(e) =>
              updateField('region', e.target.value as PartnerInquiry['region'])
            }
            className={inputClass('region')}
          >
            {REGIONS.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="partner-email"
            className="mb-2 block font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone"
          >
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
          <label
            htmlFor="partner-phone"
            className="mb-2 block font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone"
          >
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
          <label
            htmlFor="partner-website"
            className="mb-2 block font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone"
          >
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
          <label
            htmlFor="partner-locations"
            className="mb-2 block font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone"
          >
            Treatment Rooms / Locations
          </label>
          <select
            id="partner-locations"
            value={form.locationsOrRooms}
            onChange={(e) =>
              updateField(
                'locationsOrRooms',
                e.target.value as PartnerInquiry['locationsOrRooms'],
              )
            }
            className={inputClass('locationsOrRooms')}
          >
            {ROOM_TIERS.map((tier) => (
              <option key={tier} value={tier}>
                {tier}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="partner-notes"
            className="mb-2 block font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone"
          >
            Program Goals &amp; Launch Timing
          </label>
          <textarea
            id="partner-notes"
            rows={4}
            value={form.notes}
            onChange={(e) => updateField('notes', e.target.value)}
            placeholder="Outline your treatment suites, retail assortment needs, or target opening window..."
            className={cn(
              'w-full rounded-none border bg-crisp px-4 py-3 font-sans text-[14px] text-espresso placeholder:text-stone/60 transition-colors focus:border-espresso focus:outline-none',
              errors.notes ? 'border-error' : 'border-hairline',
            )}
          />
          {errors.notes && (
            <p className="mt-1.5 font-sans text-[11px] text-error">{errors.notes}</p>
          )}
        </div>
      </div>

      <label className="flex cursor-pointer items-start gap-3 py-2">
        <input
          type="checkbox"
          checked={form.requestDiscoveryKit}
          onChange={(e) => updateField('requestDiscoveryKit', e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded-[2px] border border-hairline accent-burgundy"
        />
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
