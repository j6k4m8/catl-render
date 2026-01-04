import { describe, it, expect } from "vitest";
import { renderCATLToSVGBlocks } from "../src/render";

describe("chord renderer", () => {
  it("renders a chord svg block", () => {
    const src = `"Gmin7":3x332x:"Nice chord!"\n`;
    const { blocks, diagnostics } = renderCATLToSVGBlocks(src);
    expect(diagnostics.filter((d:any)=>d.severity==='error')).toHaveLength(0);
    const chord = blocks.find(b => b.kind === "ChordSVG");
    expect(chord).toBeTruthy();
    // @ts-ignore
    expect(chord.svg).toContain("<svg");
    // @ts-ignore
    expect(chord.svg).toContain("circle");
  });
});
