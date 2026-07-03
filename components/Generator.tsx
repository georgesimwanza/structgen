"use client";

import { useMemo, useState } from "react";
import { STACKS, getStack } from "@/lib/structures";
import { downloadTreeAsZip } from "@/lib/zip";
import { StackSelector } from "./StackSelector";
import { VariantPicker } from "./VariantPicker";
import { BlueprintTree } from "./BlueprintTree";
import { DownloadStamp } from "./DownloadStamp";

export function Generator() {
  const [stackId, setStackId] = useState(STACKS[0].id);
  const stack = getStack(stackId)!;
  const [variantId, setVariantId] = useState(stack.variants[0].id);

  const activeVariantId = stack.variants.some((v) => v.id === variantId) ? variantId : stack.variants[0].id;

  const tree = useMemo(() => stack.buildTree(activeVariantId), [stack, activeVariantId]);

  const drawingNo = `${stack.id.toUpperCase()}-${activeVariantId.toUpperCase()}-001`;
  const today = useMemo(
    () => new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
    []
  );

  function handleSelectStack(id: string) {
    setStackId(id);
    const next = getStack(id);
    if (next) setVariantId(next.variants[0].id);
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <header className="mb-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">Structure Drafting</p>
        <h1 className="mt-2 font-mono text-3xl sm:text-4xl font-medium tracking-tight text-blueprint-paper">
          Draft a project, folder by folder.
        </h1>
        <p className="mt-3 max-w-xl text-sm text-blueprint-line">
          Pick a stack and an architecture. The elevation on the right updates live — download it as a
          real, runnable scaffold when it&rsquo;s ready.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <div className="space-y-6">
          <section>
            <h2 className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-blueprint-line">
              01 &nbsp;Stack
            </h2>
            <StackSelector stacks={STACKS} selectedId={stackId} onSelect={handleSelectStack} />
          </section>

          <section>
            <h2 className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-blueprint-line">
              02 &nbsp;Architecture
            </h2>
            <VariantPicker
              variants={stack.variants}
              selectedId={activeVariantId}
              onSelect={setVariantId}
            />
          </section>

          <section className="pt-2">
            <DownloadStamp
              onDownload={() => downloadTreeAsZip(tree, `${stack.id}-${activeVariantId}.zip`)}
            />
          </section>
        </div>

        <div className="space-y-4">
          <BlueprintTree root={tree} drawingNo={drawingNo} />

          <div className="crop-marks flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border border-blueprint-line/30 bg-blueprint-900/30 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.15em] text-blueprint-line">
            <span>
              Stack: <span className="text-blueprint-paper">{stack.name}</span>
            </span>
            <span>
              Scale: <span className="text-blueprint-paper">NTS</span>
            </span>
            <span>
              Drawn: <span className="text-blueprint-paper">{today}</span>
            </span>
            <span>
              Dwg No: <span className="text-blueprint-paper">{drawingNo}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
