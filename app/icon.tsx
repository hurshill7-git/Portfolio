import { ImageResponse } from "next/og";
import { MetalIcon } from "@/components/layout/MetalIcon";

// Favicon: a still frame of the chrome logo on a dark badge. 64px so it
// stays sharp on high-density screens; browsers scale it down for tabs.
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<MetalIcon size={64} />, size);
}
