import { ListChecks, AlignLeft, Cable } from 'lucide-react';
import { useLocale } from '../../lib/LocaleContext';
import SectionHeading from '../SectionHeading';
import StatusBadge from './StatusBadge';

const icons = [ListChecks, AlignLeft, Cable];

export default function GrcSalesforce() {
  const { copy } = useLocale();
  const section = copy.grc.salesforce;
  const log = copy.grc.salesforceCard;

  return (
    <section id="salesforce" className="reveal scroll-mt-28 border-y border-border bg-white py-14 lg:py-20">
      <div className="page-shell">
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge tone="pilot">{copy.grc.salesforceBadge}</StatusBadge>
        </div>
        <div className="mt-4">
          <SectionHeading
            eyebrow={section.eyebrow}
            title={section.title}
            subtitle={section.subtitle}
          />
        </div>

        <p
          className="surface mt-8 border-primary/25 bg-accent p-5 text-sm leading-relaxed text-foreground"
          role="note"
        >
          {copy.grc.salesforceDisclaimer}
        </p>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {section.items.map((item, index) => {
            const Icon = icons[index] ?? ListChecks;
            return (
              <article key={item.title} className="surface p-6">
                <div className="icon-well">
                  <Icon className="size-5" aria-hidden />
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </article>
            );
          })}
        </div>

        <aside className="surface mt-8 p-6" aria-label={log.title}>
          <p className="text-xs font-semibold tracking-wide text-muted uppercase">{log.title}</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {log.items.map((item) => (
              <li key={item.label}>
                <p className="text-sm font-semibold text-foreground">{item.label}</p>
                <p className="mt-1 text-sm text-muted">{item.value}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-muted">{log.caption}</p>
        </aside>
      </div>
    </section>
  );
}
