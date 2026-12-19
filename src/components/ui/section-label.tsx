export function SectionLabel({
  index,
  children,
}: {
  index?: string;
  children: string;
}) {
  return (
    <p className="label flex items-center gap-3">
      {index ? <span className="text-gold">{index}</span> : null}
      <span className="h-px w-8 bg-line" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
