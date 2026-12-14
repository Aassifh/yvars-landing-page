import { ListChecks, FolderSync } from 'lucide-react';
import { useLocale } from '../../lib/LocaleContext';
import SectionHeading from '../SectionHeading';
import StatusBadge from './StatusBadge';

export default function GrcCrm() {
  const { copy } = useLocale();
  const section = copy.grc.crm;
  const cards = copy.grc.crmCards;
  const badge = copy.grc.crmBadge;

  return (
    <section id="crm" className="reveal scroll-mt-28 border-y border-border bg-white">
      <div className="page-shell">
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge tone="extension">{badge}</StatusBadge>
        </div>
        <div className="mt-4">
          <SectionHeading
            eyebrow={section.eyebrow}
            title={section.title}
            subtitle={section.subtitle}
          />
        </div>

        <p
          className="surface mt-8 border-primary/25 bg-accent p-5 text-sm leading-relaxed text-foreground rtl:leading-[1.85]"
          role="note"
        >
          {copy.grc.crmDisclaimer}
        </p>

        <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-2 lg:gap-5">
          <CrmCard
            icon={ListChecks}
            title={cards.salesforce.title}
            body={cards.salesforce.body}
            items={cards.salesforce.items}
            badge={badge}
            latin
          />
          <CrmCard
            icon={FolderSync}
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
  latin = false,
}: {
  icon: typeof ListChecks;
  title: string;
  body: string;
  items: readonly { title: string; body: string }[];
  badge: string;
  latin?: boolean;
}) {
  return (
    <article className="surface flex h-full flex-col p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="icon-well">
          <Icon className="size-5" aria-hidden />
        </div>
        <StatusBadge tone="extension">{badge}</StatusBadge>
      </div>
      <h3
        className="mt-5 text-lg font-semibold tracking-tight text-foreground rtl:tracking-normal"
        dir={latin ? 'ltr' : undefined}
        lang={latin ? 'en' : undefined}
      >
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted rtl:leading-[1.8]">{body}</p>
      <ul className="mt-5 space-y-4 border-t border-border pt-5">
        {items.map((item) => (
          <li key={item.title} className="space-y-1">
            <p className="text-sm font-semibold text-foreground">{item.title}</p>
            <p className="text-sm leading-relaxed text-muted rtl:leading-[1.8]">{item.body}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}
