import JSZip from "jszip";
import { saveAs } from "file-saver";
import type { Node } from "./structures";

function addNode(zip: JSZip, node: Node) {
  if (node.type === "file") {
    zip.file(node.name, node.content ?? "");
  } else {
    const folder = node.name === "root" ? zip : zip.folder(node.name)!;
    for (const child of node.children) {
      addNode(folder as JSZip, child);
    }
  }
}

export async function downloadTreeAsZip(tree: Node, filename: string) {
  const zip = new JSZip();
  addNode(zip, tree);
  const blob = await zip.generateAsync({ type: "blob" });
  saveAs(blob, filename);
}
