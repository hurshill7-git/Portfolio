"use client";

import { MotionConfig } from "motion/react";

/** Honours the OS "reduce motion" setting for every motion component:
 *  movement is dropped, only opacity fades remain. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
