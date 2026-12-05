import { ImageResponse } from "next/og";
import { MetalIcon } from "@/components/layout/MetalIcon";

// iOS home-screen icon. Square: iOS applies its own rounded mask.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(<MetalIcon size={180} round={false} />, size);
}
