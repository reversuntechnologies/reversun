"use client";

import { useSyncExternalStore } from "react";

const never = () => () => {};

// Pages are saved copies, so the visitor's own date keeps the year right from midnight on 1 January.
export default function Year({ built }: { built: number }) {
  return useSyncExternalStore(never, () => Math.max(built, new Date().getFullYear()), () => built);
}
