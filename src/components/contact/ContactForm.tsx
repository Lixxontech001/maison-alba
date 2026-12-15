'use client';

import { useState, type FormEvent } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { generateOrderReference, cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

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
      <div className="border-t border-burgundy pt-8">
        <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy">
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

  const labelClass =
    'mb-2 block font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-espresso/75';
  const inputClass = (key: string) => cn('input-luxury', errors[key] && 'input-luxury-error');

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-7">
      <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Full Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearError('name');
            }}
            className={inputClass('name')}
          />
          {errors.name && (
            <p className="mt-1.5 font-sans text-[11px] text-error">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearError('email');
            }}
            className={inputClass('email')}
          />
          {errors.email && (
            <p className="mt-1.5 font-sans text-[11px] text-error">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-topic" className={labelClass}>
            Topic
          </label>
          <div className="relative">
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value as (typeof TOPICS)[number])}
              className="input-luxury cursor-pointer appearance-none pr-10"
            >
              {TOPICS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              strokeWidth={1.25}
              aria-hidden="true"
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-stone"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-orderRef" className={labelClass}>
            Order Reference (Optional)
          </label>
          <input
            id="contact-orderRef"
            type="text"
            value={orderRef}
            onChange={(e) => setOrderRef(e.target.value)}
            placeholder="MA-2026-XXXX"
            className="input-luxury font-mono text-[13px] placeholder:font-sans"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className={labelClass}>
            Message
          </label>
          <textarea
            id="contact-message"
            rows={5}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              clearError('message');
            }}
            placeholder="How can we help?"
            className={cn(inputClass('message'), 'input-luxury-textarea resize-y')}
          />
          {errors.message && (
            <p className="mt-1.5 font-sans text-[11px] text-error">{errors.message}</p>
          )}
        </div>
      </div>

      <Button type="submit" variant="primary" fullWidth>
        Send Message
      </Button>
    </form>
  );
}
