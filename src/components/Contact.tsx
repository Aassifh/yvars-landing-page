import { type FormEvent, type InputHTMLAttributes, useState } from 'react';
import { CONTACT_EMAIL, type Copy } from '../copy';
import { useLocale } from '../lib/LocaleContext';
import BidiText from './BidiText';
import SectionHeading from './SectionHeading';

type Props = {
  content?: Copy['contact'] | Copy['grc']['contact'];
};

export default function Contact({ content }: Props) {
  const { copy } = useLocale();
  const fields = content ?? copy.contact;
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const org = String(data.get('org') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    const body = [
      `${fields.name} : ${name}`,
      `${fields.email} : ${email}`,
      `${fields.org} : ${org}`,
      '',
      message,
    ].join('\n');

    setStatus('sending');
    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(fields.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    window.setTimeout(() => setStatus('sent'), 400);
  };

  const statusText =
    status === 'sending' ? fields.sending : status === 'sent' ? fields.sent : fields.privacy;

  return (
    <section
      id="contact"
      className="reveal scroll-mt-28 border-t border-border bg-white py-14 lg:py-20"
    >
      <div className="page-shell grid gap-8 lg:grid-cols-2 lg:gap-10">
        <div>
          <SectionHeading
            eyebrow={fields.eyebrow}
            title={fields.title}
            subtitle={fields.subtitle}
          />
          <ul className="mt-8 space-y-3">
            {fields.points.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-relaxed text-foreground">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <form className="surface p-6 sm:p-8" onSubmit={onSubmit} noValidate={false}>
          <div className="space-y-4">
            <Field id="name" name="name" label={fields.name} autoComplete="name" required />
            <Field
              id="email"
              name="email"
              type="email"
              label={fields.email}
              autoComplete="email"
              inputMode="email"
              required
            />
            <Field
              id="org"
              name="org"
              label={fields.org}
              autoComplete="organization"
              required
            />
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground">
                {fields.message}
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="input-field mt-1.5 min-h-32 resize-y"
              />
            </div>
          </div>
          <button type="submit" className="btn-primary mt-6 w-full" disabled={status === 'sending'}>
            <BidiText>{status === 'sending' ? fields.sending : fields.submit}</BidiText>
          </button>
          <p className="mt-3 text-xs leading-relaxed text-muted" aria-live="polite">
            {statusText}
          </p>
        </form>
      </div>
    </section>
  );
}

function Field({
  id,
  name,
  label,
  type = 'text',
  autoComplete,
  inputMode,
  required,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  inputMode?: InputHTMLAttributes<HTMLInputElement>['inputMode'];
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        inputMode={inputMode}
        required={required}
        className="input-field mt-1.5"
      />
    </div>
  );
}
