import { ClipboardCheck, CalendarClock, PhoneOutgoing, Inbox, Megaphone, PhoneForwarded } from 'lucide-react';
import { useLocale } from '../../lib/LocaleContext';
import SectionHeading from '../SectionHeading';
import StatusBadge from './StatusBadge';

const icons = [ClipboardCheck, CalendarClock, PhoneOutgoing, Inbox, Megaphone, PhoneForwarded];

export default function GrcUseCases() {
  const { copy } = useLocale();
  const useCases = copy.grc.useCases;

  return (
    <section id="cas-crc" className="reveal scroll-mt-28 border-y border-border bg-white py-14 lg:py-20">
      <div className="page-shell">
        <SectionHeading
          eyebrow={useCases.eyebrow}
          title={useCases.title}
          subtitle={useCases.subtitle}
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {useCases.items.map((item, index) => {
            const Icon = icons[index] ?? ClipboardCheck;
            const tone = item.status === 'soon' ? 'soon' : 'extension';
            const badge =
              item.status === 'soon' ? copy.grc.labels.soon : copy.grc.labels.extension;
            return (
              <article
                key={item.title}
                className={`surface flex flex-col p-6 ${item.status === 'extension' ? 'border-primary/25' : ''}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="icon-well">
                    <Icon className="size-5" aria-hidden />
                  </div>
                  <StatusBadge tone={tone}>{badge}</StatusBadge>
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {item.chips.map((chip) => (
                    <li key={chip} className="chip text-primary">
                      {chip}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
