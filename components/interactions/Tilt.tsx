/** Plain wrapper — kept as a drop-in for the pointer-tracked 3D tilt it replaced. */
export function Tilt({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
}) {
  return <div className={className}>{children}</div>;
}
