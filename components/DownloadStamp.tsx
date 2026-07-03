"use client";

import { useState } from "react";

export function DownloadStamp({ onDownload }: { onDownload: () => Promise<void> | void }) {
  const [status, setStatus] = useState<"idle" | "issuing" | "issued">("idle");

  async function handleClick() {
    if (status === "issuing") return;
    setStatus("issuing");
    await onDownload();
    setStatus("issued");
    setTimeout(() => setStatus("idle"), 1800);
  }

  return (
    <button
      onClick={handleClick}
      className={[
        "group relative inline-flex items-center gap-2 rounded-sm border-2 px-5 py-2.5",
        "font-mono text-xs uppercase tracking-[0.15em] transition-all duration-150",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass",
        status === "issued"
          ? "border-brass bg-brass text-blueprint-900"
          : "border-brass text-brass hover:bg-brass hover:text-blueprint-900",
      ].join(" ")}
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
        <path d="M7 1v8m0 0L4 6m3 3l3-3M2 11h10v2H2z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {status === "idle" && "Download .zip"}
      {status === "issuing" && "Packing files\u2026"}
      {status === "issued" && "Issued \u2713"}
    </button>
  );
}
