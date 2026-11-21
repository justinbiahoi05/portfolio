"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// The critical inline bootstrap must execute while parsing <head>, before paint.
// next/script beforeInteractive queues inline code until Next's bootstrap loads;
// that produced incorrect first frames on a dark OS with a saved light theme.
// Next 16 also renders the locale root on EN/VI navigation. Emit this document
// script during SSR/hydration only, never as a newly mounted client script.
export function DocumentThemeScript({
  children,
}: {
  children: React.ReactNode;
}) {
  const clientNavigation = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  if (clientNavigation) return null;
  return children;
}
