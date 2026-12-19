'use client';

import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Lock } from 'lucide-react';
import { track, trackEvent } from '@/lib/analytics';
import { Button } from '@/components/ui/Button';

const fieldClass =
  'w-full rounded-ios-lg border border-ios-separator bg-white px-4 py-3.5 font-ios text-sm text-ios-ink placeholder:text-ios-tertiary outline-none transition-all duration-200 focus:border-ios-electric/60 focus:ring-4 focus:ring-ios-electric/10';

const labelClass =
  'mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ios-tertiary';

export function ContactForm({
  className = '',
  email = 'hello.creativictor@gmail.com',
}: {
  className?: string;
  email?: string;
}) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    const form = e.currentTarget;
    const formData = new FormData(form);

    const requestedProject =
      new URLSearchParams(window.location.search).get('project') ?? '';
    const project = /^[a-z0-9-]{1,80}$/i.test(requestedProject)
      ? requestedProject
      : '';

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          message: formData.get('message'),
          company: formData.get('company'),
          project,
        }),
        headers: { 'Content-Type': 'application/json' },
      });

      if (res.ok) {
        setStatus('sent');

        if (project) {
          track('generate_lead', { method: 'project_enquiry', project });
          trackEvent('project_enquiry_submit', {
            project,
            label: `Project enquiry: ${project}`,
          });
        } else {
          track('generate_lead', { method: 'contact_form' });
          trackEvent('contact_form_submit', { label: 'Contact form' });
        }

        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-ios-2xl border border-ios-electric/20 bg-ios-pale p-6 text-center sm:p-8"
      >
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-ios-electric text-white">
          <CheckCircle2 className="size-6" strokeWidth={2.2} />
        </span>
        <h3 className="mt-5 text-xl font-semibold tracking-tight text-ios-ink">
          Message sent.
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ios-secondary">
          Thanks for reaching out. I&rsquo;ll reply within one working day. If it
          is urgent, email me directly.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button type="button" variant="outline" onClick={() => setStatus('idle')}>
            Send another message
          </Button>
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold text-ios-electric"
          >
            Email directly
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${className}`}>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" type="text" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            placeholder="Your name"
            required
            autoComplete="name"
            maxLength={120}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            placeholder="you@company.com"
            required
            autoComplete="email"
            maxLength={200}
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          placeholder="Tell me what you're building and how I can help."
          rows={5}
          required
          maxLength={4000}
          className={`${fieldClass} resize-y`}
        />
      </div>

      {status === 'error' && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-ios-lg border border-ios-red/20 bg-ios-red/5 p-3 text-xs leading-relaxed text-ios-red"
        >
          <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />
          Something went wrong. Please try again or email me at{' '}
          <a href={`mailto:${email}`} className="font-semibold underline">
            {email}
          </a>
          .
        </p>
      )}

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-1.5 text-[11px] leading-relaxed text-ios-tertiary">
          <Lock className="size-3.5 shrink-0" />
          Your details stay between us. No spam.
        </p>
        <Button
          type="submit"
          variant="primary"
          loading={status === 'sending'}
          className="w-full px-6 py-3.5 sm:w-auto"
        >
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </Button>
      </div>

      <p aria-live="polite" className="sr-only">
        {status === 'sending' && 'Sending your message'}
        {status === 'error' && 'There was an error sending your message'}
      </p>
    </form>
  );
}
