import { Headphones, Languages, FileText, PhoneOff, AudioLines, Server } from 'lucide-react';
import { useLocale } from '../../lib/LocaleContext';
import SectionHeading from '../SectionHeading';

const icons = [Languages, Headphones, FileText, PhoneOff, AudioLines, Server];

export default function GrcLive() {
  const { copy } = useLocale();
  return (
    <section id="aujourdhui" className="reveal scroll-mt-28 border-y border-border bg-white py-14 lg:py-20">
      <div className="page-shell">
        <SectionHeading
          eyebrow={copy.grc.liveEyebrow}
          title={copy.grc.liveTitle}
          subtitle={copy.grc.liveIntro}
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {copy.grc.liveItems.map((item, index) => {
            const Icon = icons[index] ?? Headphones;
            return (
              <li key={item.title} className={`surface p-6 ${index === 0 ? 'border-primary/25' : ''}`}>
                <div className="icon-well">
                  <Icon className="size-5" aria-hidden />
                </div>
                <h3 className="mt-4 text-base font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
