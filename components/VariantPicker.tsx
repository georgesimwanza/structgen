"use client";

import type { Variant } from "@/lib/structures";

export function VariantPicker({
  variants,
  selectedId,
  onSelect,
}: {
  variants: Variant[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="space-y-2" role="radiogroup" aria-label="Choose an architecture variant">
      {variants.map((variant) => {
        const active = variant.id === selectedId;
        return (
          <button
            key={variant.id}
            role="radio"
            aria-checked={active}
            onClick={() => onSelect(variant.id)}
            className={[
              "w-full text-left rounded-sm border px-3 py-2.5 transition-colors",
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass",
              active
                ? "border-brass/80 bg-blueprint-700/60"
                : "border-blueprint-line/30 bg-transparent hover:border-blueprint-line/60",
            ].join(" ")}
          >
            <div className="flex items-center gap-2">
              <span
                className={[
                  "inline-block h-2 w-2 rounded-full border",
                  active ? "bg-brass border-brass" : "border-blueprint-line/60",
                ].join(" ")}
                aria-hidden
              />
              <span className="font-mono text-xs uppercase tracking-wide">{variant.label}</span>
            </div>
            <p className="mt-1 pl-4 text-xs text-blueprint-line">{variant.blurb}</p>
            {variant.extra.length > 0 && (
              <ul className="mt-1.5 pl-4 space-y-0.5">
                {variant.extra.map((e) => (
                  <li key={e} className="text-[11px] text-blueprint-line/80 before:content-['+_'] before:text-brass">
                    {e}
                  </li>
                ))}
              </ul>
            )}
          </button>
        );
      })}
    </div>
  );
}
