import { ListChecks, Webhook } from 'lucide-react';
import { useLocale } from '../../lib/LocaleContext';
import SectionHeading from '../SectionHeading';
import StatusBadge from './StatusBadge';

export default function GrcCrm() {
  const { copy } = useLocale();
  const section = copy.grc.crm;
  const cards = copy.grc.crmCards;
  const badge = copy.grc.crmBadge;

  return (
    <section id="crm" className="reveal scroll-mt-28 border-y border-border bg-white py-14 lg:py-20">
      <div className="page-shell">
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge tone="pilot">{badge}</StatusBadge>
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
          {copy.grc.crmDisclaimer}
        </p>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <CrmCard
            icon={ListChecks}
            title={cards.salesforce.title}
            body={cards.salesforce.body}
            items={cards.salesforce.items}
            badge={badge}
          />
          <CrmCard
            icon={Webhook}
            title={cards.inhouse.title}
            body={cards.inhouse.body}
            items={cards.inhouse.items}
            badge={badge}
          />
        </div>
      </div>
    </section>
  );
}

function CrmCard({
  icon: Icon,
  title,
  body,
  items,
  badge,
}: {
  icon: typeof ListChecks;
  title: string;
  body: string;
  items: readonly { title: string; body: string }[];
  badge: string;
}) {
  return (
    <article className="surface flex flex-col p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="icon-well">
          <Icon className="size-5" aria-hidden />
        </div>
        <StatusBadge tone="pilot">{badge}</StatusBadge>
      </div>
      <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
      <ul className="mt-5 space-y-4">
        {items.map((item) => (
          <li key={item.title}>
            <p className="text-sm font-semibold text-foreground">{item.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{item.body}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}
