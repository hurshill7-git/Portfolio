/** Plain static paragraph — kept as a drop-in for the scroll-linked word reveal it replaced. */
export function ScrollTextReveal({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return <p className={className}>{text}</p>;
}
