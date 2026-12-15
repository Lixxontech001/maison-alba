'use client';

import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { generateOrderReference } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import {
  LuxuryInput,
  LuxurySelect,
  LuxuryTextarea,
} from '@/components/ui/LuxuryField';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const TOPICS = [
  'Order Support',
  'Routine Advice',
  'Shipping & Returns',
  'Press & Editorial',
  'General Question',
] as const;

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>('Routine Advice');
  const [orderRef, setOrderRef] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const clearError = (key: string) => {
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

    if (!name.trim()) {
      nextErrors.name = 'Name is required.';
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const ref = generateOrderReference(`${email}|${topic}|${message.slice(0, 20)}`).replace(
      'MA-2026-',
      'MA-SUP-2026-',
    );
    setSubmittedRef(ref);
  };

  if (submittedRef) {
    return (
      <div className="border-t border-champagne pt-8">
        <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-champagne">
          <Check size={14} strokeWidth={1.25} aria-hidden="true" />
          Message Sent
        </p>
        <h2 className="mt-3 font-serif text-[30px] font-normal text-espresso">
          Thank you, {name}.
        </h2>
        <p className="mt-3 max-w-lg font-sans text-[14px] leading-[1.7] text-stone">
          We received your inquiry regarding <span className="text-espresso">{topic}</span>{' '}
          and will reply to <span className="text-espresso">{email}</span> within one
          business day. Reference:{' '}
          <span className="font-mono text-[13px] font-medium text-espresso">
            {submittedRef}
          </span>
          .
        </p>
        <Button
          variant="secondary"
          className="mt-8"
          onClick={() => {
            setName('');
            setEmail('');
            setOrderRef('');
            setMessage('');
            setSubmittedRef(null);
          }}
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
        <LuxuryInput
          id="contact-name"
          label="Full Name"
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            clearError('name');
          }}
          showValid={name.trim().length > 1}
          error={errors.name}
          wrapperClassName="col-span-2 sm:col-span-1"
        />

        <LuxuryInput
          id="contact-email"
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            clearError('email');
          }}
          showValid={EMAIL_PATTERN.test(email.trim())}
          error={errors.email}
          wrapperClassName="col-span-2 sm:col-span-1"
        />

        <LuxurySelect
          id="contact-topic"
          label="Topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value as (typeof TOPICS)[number])}
        >
          {TOPICS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </LuxurySelect>

        <LuxuryInput
          id="contact-orderRef"
          label="Order Ref (Optional)"
          type="text"
          value={orderRef}
          onChange={(e) => setOrderRef(e.target.value)}
          hint="MA-2026-XXXX"
          className="font-mono"
        />

        <LuxuryTextarea
          id="contact-message"
          label="Message"
          rows={5}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            clearError('message');
          }}
          hint="How can we help?"
          error={errors.message}
          wrapperClassName="col-span-2"
        />
      </div>

      <Button type="submit" variant="primary" fullWidth>
        Send Message
      </Button>
    </form>
  );
}
