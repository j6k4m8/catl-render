import { SVGBuilder, svgHeader, svgFooter, line, circle, text } from "./svg";
import type { RenderOptions, SVGBlock } from "./types";

export type EventPoint = { stringIndex: number; fret: number };
export type Step = { points: EventPoint[]; suffixNote?: string; prefixNote?: string };
export type EventBlockIR = {
  header: string[]; // high->low
  steps: Step[];
  bars: number[]; // draw bar before this step index
  repeatBegin: number[];
  repeatEnd: number[];
  prefixNote?: string;
  suffixNote?: string;
};

export function renderEventSVG(ir: EventBlockIR, opts?: RenderOptions): SVGBlock {
  const margin = opts?.events?.margin ?? 20;
  const stepW = opts?.events?.stepWidth ?? 48;
  const stringH = opts?.events?.stringHeight ?? 34;
  const showInside = opts?.events?.showFretNumbersInside ?? true;
  const showLabels = opts?.events?.showLabels ?? true;

  const nStrings = ir.header.length;
  const nSteps = Math.max(1, ir.steps.length);

  const w = margin*2 + nSteps * stepW;
  const h = margin*2 + (nStrings-1) * stringH + 80; // extra for labels

  const gridTop = margin + 20;
  const gridLeft = margin;
  const gridRight = w - margin;
  const gridBottom = gridTop + (nStrings-1)*stringH;

  const b = new SVGBuilder();
  b.push(svgHeader(w, h, "CATL events"));

  // Prefix note above whole block
  if (ir.prefixNote) b.push(text(w/2, margin, ir.prefixNote, 14, "middle"));

  // Draw strings (horizontal)
  for (let s = 0; s < nStrings; s++) {
    const y = gridTop + s*stringH;
    b.push(line(gridLeft, y, gridRight, y, 2));
    // string label at left
    b.push(text(gridLeft - 8, y + 5, ir.header[s], 12, "end"));
  }

  // Vertical step separators and bars
  for (let t = 0; t <= nSteps; t++) {
    const x = gridLeft + t*stepW;
    const isBar = ir.bars.includes(t);
    const sw = isBar ? 3 : 1;
    b.push(line(x, gridTop, x, gridBottom, sw));
    if (ir.repeatBegin.includes(t)) b.push(text(x + 6, gridTop - 6, "|:", 12, "start"));
    if (ir.repeatEnd.includes(t)) b.push(text(x - 6, gridTop - 6, ":|", 12, "end"));
  }

  // Points
  const r = 10;
  for (let t = 0; t < ir.steps.length; t++) {
    const step = ir.steps[t];
    const cx = gridLeft + t*stepW + stepW/2;
    for (const p of step.points) {
      const y = gridTop + p.stringIndex*stringH;
      // open string: hollow
      if (p.fret === 0) {
        b.push(circle(cx, y, r, "none", 2));
        if (!showInside) b.push(text(cx, y + 4, "0", 11, "middle"));
      } else {
        b.push(circle(cx, y, r, "black"));
        if (showInside) {
          b.push(`<text x="${cx}" y="${y+4}" font-family="system-ui, sans-serif" font-size="11" text-anchor="middle" fill="white">${p.fret}</text>`);
        } else {
          b.push(text(cx, y - 14, String(p.fret), 11, "middle"));
        }
      }
    }

    // Per-step prefix/suffix notes
    if (showLabels) {
      if (step.prefixNote) b.push(text(cx, gridTop - 18, step.prefixNote, 12, "middle"));
      if (step.suffixNote) b.push(text(cx, gridBottom + 28, step.suffixNote, 12, "middle"));
    }
  }

  // Suffix note below whole block
  if (ir.suffixNote) b.push(text(w/2, h - margin, ir.suffixNote, 14, "middle"));

  b.push(svgFooter());
  return { kind: "EventSVG", svg: b.toString(), prefixNote: ir.prefixNote, suffixNote: ir.suffixNote };
}
