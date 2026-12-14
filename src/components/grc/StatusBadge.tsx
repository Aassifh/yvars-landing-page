import BidiText from '../BidiText';

const TONE_CLASS: Record<string, string> = {
  soon: 'inline-flex max-w-full items-center rounded-full border border-border bg-slate-50 px-2.5 py-1 text-[0.7rem] font-semibold leading-none text-muted whitespace-nowrap',
  extension:
    'chip py-1 text-[0.7rem] leading-none',
};

export default function StatusBadge({
  children,
  tone = 'extension',
}: {
  children: string;
  tone?: string;
}) {
  if (!children) return null;
  return (
    <span className={TONE_CLASS[tone] ?? TONE_CLASS.extension}>
      <BidiText>{children}</BidiText>
    </span>
  );
}
