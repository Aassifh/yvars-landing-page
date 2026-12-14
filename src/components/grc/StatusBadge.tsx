import BidiText from '../BidiText';

const TONE_CLASS: Record<string, string> = {
  soon: 'inline-flex max-w-full items-center rounded-full border border-border bg-slate-50 px-2.5 py-1 text-[0.7rem] font-semibold leading-none text-muted whitespace-nowrap',
  beta: 'inline-flex max-w-full items-center rounded-full border border-violet-200 bg-violet-50 px-2.5 py-1 text-[0.7rem] font-semibold leading-none text-violet-800 whitespace-nowrap',
  pilot:
    'chip py-1 text-[0.7rem] leading-none',
};

export default function StatusBadge({
  children,
  tone = 'pilot',
}: {
  children: string;
  tone?: string;
}) {
  if (!children) return null;
  return (
    <span className={TONE_CLASS[tone] ?? TONE_CLASS.pilot}>
      <BidiText>{children}</BidiText>
    </span>
  );
}
