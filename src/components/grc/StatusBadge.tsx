export default function StatusBadge({
  children,
  tone = 'pilot',
}: {
  children: string;
  tone?: string;
}) {
  if (!children) return null;
  const className =
    tone === 'soon'
      ? 'inline-flex rounded-full border border-border bg-slate-50 px-2.5 py-0.5 text-[0.7rem] font-semibold tracking-wide text-muted uppercase'
      : 'chip';
  return <span className={className}>{children}</span>;
}
