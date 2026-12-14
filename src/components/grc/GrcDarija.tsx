import { useLocale } from '../../lib/LocaleContext';
import SectionHeading from '../SectionHeading';
import StatusBadge from './StatusBadge';

export default function GrcDarija() {
  const { copy } = useLocale();
  const darija = copy.grc.darija;

  return (
    <section id="darija" className="reveal scroll-mt-28 py-14 lg:py-20">
      <div className="page-shell">
        {darija.badge ? (
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <StatusBadge tone="extension">{darija.badge}</StatusBadge>
          </div>
        ) : null}
        <SectionHeading eyebrow={darija.eyebrow} title={darija.title} subtitle={darija.subtitle} />

        <ul className="mt-10 grid gap-4 lg:grid-cols-2">
          {darija.examples.map((example) => (
            <li key={example.role} className="surface p-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase rtl:tracking-normal">
                {example.role}
              </p>
              <blockquote
                lang="ar"
                dir="rtl"
                className="mt-4 font-arabic text-lg leading-[1.85] text-foreground"
              >
                {example.text}
              </blockquote>
              <p className="mt-3 text-sm leading-relaxed text-muted">{example.caption}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
