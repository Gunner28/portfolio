"use client";

import dynamic from "next/dynamic";

// Hidden-until-summoned extras: kept out of the first download, fetched after the page is interactive.
const CommandPalette = dynamic(() => import("@/components/CommandPalette"), { ssr: false });
const Diary = dynamic(() => import("@/components/Diary"), { ssr: false });
const SecretWords = dynamic(() => import("@/components/SecretWords"), { ssr: false });

export default function LazyExtras() {
  return (
    <>
      <CommandPalette />
      <Diary />
      <SecretWords />
    </>
  );
}
