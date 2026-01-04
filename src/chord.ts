import { SVGBuilder, svgHeader, svgFooter, line, circle, text } from "./svg";
import { parseVoicingToken, computeFretOffset, VoicingFret } from "./voicing";
import type { RenderOptions, SVGBlock } from "./types";

function drawX(b: SVGBuilder, cx: number, cy: number, r: number, strokeWidth: number) {
  b.push(line(cx-r, cy-r, cx+r, cy+r, strokeWidth));
  b.push(line(cx-r, cy+r, cx+r, cy-r, strokeWidth));
}

export function renderChordSVG(
  voicingToken: string,
  name?: string,
  suffixNote?: string,
  prefixNote?: string,
  opts?: RenderOptions
): SVGBlock {
  const w = opts?.chord?.width ?? 300;
  const h = opts?.chord?.height ?? 400;
  const margin = opts?.chord?.margin ?? 30;
  const fretCount = opts?.chord?.fretCount ?? 6;
  const showName = opts?.chord?.showName ?? true;
  const showAnnos = opts?.chord?.showAnnotations ?? true;

  let voicing: VoicingFret[];
  try {
    voicing = parseVoicingToken(voicingToken);
  } catch {
    // fallback as text block if invalid
    return { kind: "Text", text: `${name ? name + ": " : ""}${voicingToken}` };
  }

  const stringCount = voicing.length;
  const offset = computeFretOffset(voicing);
  const radius = w / 20;

  // Layout areas
  const topOffset = margin;
  const leftOffset = margin;

  const gridLeft = leftOffset + margin;
  const gridRight = w - margin;
  const gridTop = topOffset + margin;
  const gridBottom = h - margin;

  const b = new SVGBuilder();
  b.push(svgHeader(w, h, name ? `${name} chord` : "Chord diagram"));

  // Prefix note above
  if (showAnnos && prefixNote) {
    b.push(text(w/2, margin, prefixNote, 14, "middle"));
  }

  // Nut
  b.push(line(gridLeft, gridTop, gridRight, gridTop, 8));

  // Strings
  const stringSpan = (gridRight - gridLeft);
  for (let s = 0; s < stringCount; s++) {
    const x = gridLeft + (s * stringSpan) / (stringCount - 1);
    b.push(line(x, gridTop, x, gridBottom, 2));
  }

  // Frets
  const fretSpan = (gridBottom - gridTop);
  for (let f = 0; f <= fretCount; f++) {
    const y = gridTop + (f * fretSpan) / fretCount;
    b.push(line(gridLeft, y, gridRight, y, 1));
  }

  // Offset text
  if (offset > 0) {
    b.push(text(leftOffset/2, gridTop + radius, String(offset), radius*1.2, "start"));
  }

  // Fingers: input is high->low; drawing uses same orientation (left->right high->low)
  for (let s = 0; s < stringCount; s++) {
    const x = gridLeft + (s * stringSpan) / (stringCount - 1);
    const v = voicing[s];
    const topMarkY = gridTop - 1.6 * radius;

    if (v === "X") {
      drawX(b, x, topMarkY, radius*0.6, 2);
      continue;
    }
    const fret = v as number;
    if (fret === 0) {
      b.push(circle(x, topMarkY, radius*0.6, "none", 2));
      continue;
    }
    const drawFret = fret - offset;
    const cy = gridTop + ((drawFret - 0.5) * fretSpan) / fretCount;
    b.push(circle(x, cy, radius*0.7, "black"));
  }

  // Name + suffix note below
  const textY1 = h - margin/2;
  if (showName && name) b.push(text(w/2, textY1, name, 16, "middle"));
  if (showAnnos && suffixNote) b.push(text(w/2, textY1 + 18, suffixNote, 14, "middle"));

  b.push(svgFooter());
  return { kind: "ChordSVG", svg: b.toString(), name, prefixNote, suffixNote };
}
