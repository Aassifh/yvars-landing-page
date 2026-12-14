import { ArrowDown } from 'lucide-react';
import { useLocale } from '../../lib/LocaleContext';
import GrcHeroCard from './GrcHeroCard';

export default function GrcHero() {
  const { copy } = useLocale();
  const hero = copy.grc.hero;

  return (
    <section
      id="top"
      className="relative flex min-h-[88svh] flex-col justify-center overflow-x-clip py-28 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_45%_at_50%_-8%,_oklch(0.94_0.04_264)_0%,_transparent_68%)]"
      />
      <div className="page-shell grid items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            {hero.eyebrow}
          </p>
          <h1 className="mt-5 max-w-[16ch] text-[clamp(2.5rem,5vw+0.5rem,5.25rem)] leading-[1.04] font-semibold tracking-[-0.04em] text-foreground">
            {hero.lines.map((line, index) => (
              <span
                key={line}
                className={`block ${index === hero.lines.length - 1 ? 'text-primary' : ''}`}
              >
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg sm:leading-[1.7]">
            {hero.subtitle}
          </p>
          <p className="mt-4 text-sm font-medium tracking-tight text-foreground">{hero.languages}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn-primary">
              {hero.cta}
            </a>
            <a href="#fonctionnement" className="btn-ghost gap-2">
              {hero.secondary}
              <ArrowDown className="size-4" aria-hidden />
            </a>
          </div>
        </div>

        <div className="relative w-full lg:justify-self-end">
          <GrcHeroCard />
        </div>
      </div>
    </section>
  );
}
