"use client";

import type { Node } from "@/lib/structures";

type Line = { text: string; isDir: boolean; depth: number };

function walk(node: Node, prefix: string, isLast: boolean, lines: Line[], depth: number, isRoot = false) {
  if (!isRoot) {
    const connector = isLast ? "└── " : "├── ";
    lines.push({
      text: prefix + connector + node.name + (node.type === "dir" ? "/" : ""),
      isDir: node.type === "dir",
      depth,
    });
  }
  if (node.type === "dir") {
    const childPrefix = isRoot ? "" : prefix + (isLast ? "    " : "│   ");
    node.children.forEach((child, i) => {
      walk(child, childPrefix, i === node.children.length - 1, lines, depth + 1);
    });
  }
}

export function BlueprintTree({
  root,
  drawingNo,
}: {
  root: Node;
  drawingNo: string;
}) {
  const lines: Line[] = [];
  if (root.type === "dir") {
    root.children.forEach((child, i) => {
      walk(child, "", i === root.children.length - 1, lines, 0);
    });
  }

  return (
    <div className="crop-marks border border-blueprint-line/40 bg-blueprint-900/50 rounded-sm">
      <div className="flex items-center justify-between border-b border-blueprint-line/30 px-4 py-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blueprint-line">
          Directory Elevation
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass">{drawingNo}</span>
      </div>
      <pre className="overflow-x-auto px-4 py-4 text-[13px] leading-[1.55] font-mono">
        {lines.map((line, i) => (
          <div key={i} className={line.isDir ? "text-brass" : "text-blueprint-paper/90"}>
            {line.text}
          </div>
        ))}
      </pre>
    </div>
  );
}
