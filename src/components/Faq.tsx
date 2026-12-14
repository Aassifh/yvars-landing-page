import { ChevronDown } from 'lucide-react';
import type { Copy } from '../copy';
import { useLocale } from '../lib/LocaleContext';
import SectionHeading from './SectionHeading';

type Props = {
  faq?: Copy['faq'] | Copy['grc']['faq'];
};

export default function Faq({ faq }: Props) {
  const { copy } = useLocale();
  const content = faq ?? copy.faq;
  return (
    <section id="faq" className="reveal scroll-mt-28 py-14 lg:py-20">
      <div className="page-shell max-w-3xl">
        <SectionHeading eyebrow={content.eyebrow} title={content.title} tight />

        <div className="mt-10 space-y-3">
          {content.items.map((item) => (
            <details
              key={item.q}
              name="faq"
              className="surface group px-5 transition-colors duration-200 open:border-primary/25"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-start text-base font-semibold tracking-tight text-foreground transition-colors duration-200 hover:text-primary rtl:tracking-normal [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown
                  className="size-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                  aria-hidden
                />
              </summary>
              <p className="pb-5 text-sm leading-relaxed text-muted rtl:leading-[1.85]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
