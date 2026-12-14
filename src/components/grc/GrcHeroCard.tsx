import { Mic } from 'lucide-react';
import { useLocale } from '../../lib/LocaleContext';
import StatusBadge from './StatusBadge';

const WAVE_HEIGHTS = [36, 64, 44, 88, 52, 76, 40, 70, 48, 82, 42, 66];
const PULSE_INDEXES = new Set([3, 5, 9]);

export default function GrcHeroCard() {
  const { copy } = useLocale();
  const card = copy.grc.hero.card;
  const log = copy.grc.crmCard;

  return (
    <div className="surface overflow-hidden p-5 shadow-md ring-1 ring-border/70 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase rtl:tracking-normal">
          {card.eyebrow}
        </p>
        <span className="chip inline-flex items-center gap-1.5">
          <Mic className="size-3.5" aria-hidden />
          {card.liveChip}
        </span>
      </div>

      <h2 className="mt-4 text-xl font-semibold tracking-tight text-foreground sm:text-2xl rtl:tracking-normal">
        {card.title}
      </h2>

      <div className="mt-4 flex h-10 items-end gap-1.5" aria-hidden>
        {WAVE_HEIGHTS.map((height, index) => (
          <span
            key={index}
            className={`w-1.5 rounded-full bg-primary/70 sm:w-2 ${
              PULSE_INDEXES.has(index) ? 'wave-bar-pulse' : ''
            }`}
            style={{
              height: `${Math.round(height * 0.4)}px`,
              animationDelay: PULSE_INDEXES.has(index) ? `${index * 0.12}s` : undefined,
            }}
          />
        ))}
      </div>

      <blockquote
        lang="ar"
        dir="rtl"
        className="mt-5 rounded-xl border border-border bg-slate-50/80 p-4 font-arabic text-base leading-[1.85] text-foreground"
      >
        {card.quote}
      </blockquote>
      <p className="mt-2 text-xs leading-relaxed text-muted">{card.quoteCaption}</p>
      <p className="mt-3 text-xs font-semibold tracking-wide text-primary uppercase rtl:tracking-normal">
        {card.transcriptLabel}
      </p>

      <div className="mt-5 rounded-xl border border-border bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold tracking-wide text-muted uppercase rtl:tracking-normal">
            {log.title}
          </p>
          <StatusBadge tone="extension">{copy.grc.crmBadge}</StatusBadge>
        </div>
        <ul className="mt-3 space-y-2">
          {log.items.map((item) => (
            <li key={item.label} className="flex items-baseline justify-between gap-3 text-sm">
              <span className="font-medium text-foreground">{item.label}</span>
              <span className="text-end text-muted">{item.value}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs leading-relaxed text-muted">{log.caption}</p>
      </div>
    </div>
  );
}
