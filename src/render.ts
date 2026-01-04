import { parseCATL } from "@j6k4m8/catl-parser";
import type { RenderOptions, SVGBlock } from "./types";
import { renderChordSVG } from "./chord";
import { renderEventSVG, EventBlockIR, Step } from "./events";

export function renderCATLToSVGBlocks(input: string, opts?: RenderOptions): { blocks: SVGBlock[]; diagnostics: any[] } {
  const ast = parseCATL(input);
  const blocks: SVGBlock[] = [];
  let currentHeader: string[] | null = null;

  for (const line of ast.lines) {
    if (line.kind === "HeaderLine") {
      currentHeader = line.header.stringIds;
      continue;
    }
    if (line.kind !== "StatementLine") continue;

    // Collect chords directly
    for (const el of line.elements) {
      if (el.kind === "ChordSpec") {
        const c = el as unknown as any;
        blocks.push(renderChordSVG(c.voicing, c.name, c.annotation?.text, undefined, opts));
      }
    }

    // If any EventSpec exists, render one EventSVG block for the line
    const hasEvent = line.elements.some(e => e.kind === "EventSpec");
    if (hasEvent) {
      if (!currentHeader) {
        blocks.push({ kind: "Text", text: "Event line without header" });
        continue;
      }
      const ir: EventBlockIR = {
        header: currentHeader,
        steps: [],
        bars: [],
        repeatBegin: [],
        repeatEnd: []
      };

      // Walk elements; bars/repeats attach between steps
      let stepIndex = 0;
      for (const el of line.elements) {
        if (el.kind === "Bar") { ir.bars.push(stepIndex); continue; }
        if (el.kind === "RepeatBegin") { ir.repeatBegin.push(stepIndex); continue; }
        if (el.kind === "RepeatEnd") { ir.repeatEnd.push(stepIndex); continue; }
        if (el.kind !== "EventSpec") continue;

        const ev = el as unknown as any;
        const points = ev.group.events.map((e: any) => {
          if (e.kind === "NamedEvent") {
            const idx = currentHeader!.indexOf(e.stringId);
            return { stringIndex: Math.max(0, idx), fret: e.fret };
          } else {
            // IndexedEvent: 1..N high->low
            return { stringIndex: e.stringIndex - 1, fret: e.fret };
          }
        });

        // Prefix vs suffix annotations: CATL currently only has suffix label syntactically.
        // Here we interpret: annotation attached to EventSpec is a *suffix* note (below).
        const step: Step = { points, suffixNote: ev.annotation?.text };
        ir.steps.push(step);
        stepIndex++;
      }

      blocks.push(renderEventSVG(ir, opts));
    }
  }

  return { blocks, diagnostics: ast.diagnostics };
}

export function renderCATL(input: string, opts?: RenderOptions): string {
  const { blocks } = renderCATLToSVGBlocks(input, opts);
  // Simple HTML snippet: stack blocks
  const parts: string[] = [];
  parts.push(`<div class="catl">`);
  for (const b of blocks) {
    if (b.kind === "ChordSVG" || b.kind === "EventSVG") {
      parts.push(`<div class="catl-block">${b.svg}</div>`);
    } else {
      parts.push(`<pre class="catl-text">${b.text}</pre>`);
    }
  }
  parts.push(`</div>`);
  return parts.join("");
}
