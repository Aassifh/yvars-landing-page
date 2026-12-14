import { PhoneCall, Clock, Languages } from 'lucide-react';
import { useLocale } from '../../lib/LocaleContext';
import SectionHeading from '../SectionHeading';

const icons = [PhoneCall, Clock, Languages];

export default function GrcProblem() {
  const { copy } = useLocale();
  const problem = copy.grc.problem;

  return (
    <section id="probleme" className="reveal scroll-mt-28 py-14 lg:py-20">
      <div className="page-shell">
        <SectionHeading
          eyebrow={problem.eyebrow}
          title={problem.title}
          subtitle={problem.subtitle}
        />

        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {problem.items.map((item, index) => {
            const Icon = icons[index] ?? PhoneCall;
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
        </ul>

        <div className="mt-8">
          <p className="text-sm font-medium text-foreground">{problem.sectorsLabel}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {problem.sectors.map((sector) => (
              <li key={sector} className="chip">
                {sector}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
