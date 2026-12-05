import { H_PATH } from "@/components/layout/logo-path";
import { LiquidLogo } from "@/components/layout/LiquidLogo";

/**
 * The H mark. `metallic` renders it as animated liquid chrome
 * (LiquidLogo); otherwise a flat currentColor mark, used for the faint
 * footer watermark.
 */
export function Logo({
  className,
  metallic = false,
}: {
  className?: string;
  metallic?: boolean;
}) {
  if (metallic) return <LiquidLogo className={className} />;
  return (
    <svg viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d={H_PATH} fill="currentColor" />
    </svg>
  );
}
