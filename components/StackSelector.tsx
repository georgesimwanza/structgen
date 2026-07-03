"use client";

import type { Stack } from "@/lib/structures";

export function StackSelector({
  stacks,
  selectedId,
  onSelect,
}: {
  stacks: Stack[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Choose a stack">
      {stacks.map((stack) => {
        const active = stack.id === selectedId;
        return (
          <button
            key={stack.id}
            role="radio"
            aria-checked={active}
            onClick={() => onSelect(stack.id)}
            className={[
              "crop-marks text-left rounded-sm border px-4 py-3 transition-colors",
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass",
              active
                ? "border-brass bg-blueprint-700/80"
                : "border-blueprint-line/40 bg-blueprint-900/40 hover:border-blueprint-line/80",
            ].join(" ")}
          >
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-sm tracking-wide uppercase text-blueprint-paper">
                {stack.name}
              </span>
              <span className="font-mono text-[10px] text-blueprint-line uppercase">
                {stack.language}
              </span>
            </div>
            <p className="mt-1 text-xs text-blueprint-line leading-snug">{stack.tagline}</p>
          </button>
        );
      })}
    </div>
  );
}
