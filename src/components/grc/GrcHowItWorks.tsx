import { useLocale } from '../../lib/LocaleContext';
import SectionHeading from '../SectionHeading';
import StatusBadge from './StatusBadge';

export default function GrcHowItWorks() {
  const { copy } = useLocale();
  const how = copy.grc.how;

  return (
    <section id="fonctionnement" className="reveal scroll-mt-28 py-14 lg:py-20">
      <div className="page-shell">
        <SectionHeading eyebrow={how.eyebrow} title={how.title} subtitle={how.subtitle} />

        <ol className="mt-12 grid gap-4 lg:grid-cols-2">
          {how.steps.map((step) => (
            <li key={step.kicker} className="surface flex flex-col p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip">{step.kicker}</span>
                {step.badge ? <StatusBadge tone={step.tone}>{step.badge}</StatusBadge> : null}
              </div>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
