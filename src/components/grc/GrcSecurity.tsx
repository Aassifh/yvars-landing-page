import { Server, FileText, Scale, Landmark } from 'lucide-react';
import { useLocale } from '../../lib/LocaleContext';
import SectionHeading from '../SectionHeading';

const icons = [Server, FileText, Scale, Landmark];

export default function GrcSecurity() {
  const { copy } = useLocale();
  const security = copy.grc.security;

  return (
    <section id="securite" className="reveal scroll-mt-28 py-14 lg:py-20">
      <div className="page-shell">
        <SectionHeading
          eyebrow={security.eyebrow}
          title={security.title}
          subtitle={security.subtitle}
        />

        <ol className="mt-12 grid gap-4 sm:grid-cols-2">
          {security.items.map((item, index) => {
            const Icon = icons[index] ?? Server;
            return (
              <li key={item.title} className="surface p-6">
                <div className="icon-well">
                  <Icon className="size-5" aria-hidden />
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
