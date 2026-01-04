import { describe, it, expect } from "vitest";
import { renderCATLToSVGBlocks } from "../src/render";

describe("event renderer", () => {
  it("renders event svg with bars", () => {
    const src = `{eBGDAE}\n0A 0D | 5e 7B | 3e+0D:"ok"\n`;
    const { blocks, diagnostics } = renderCATLToSVGBlocks(src);
    expect(diagnostics.filter((d: any) => d.severity === 'error')).toHaveLength(0);
    const ev = blocks.find(b => b.kind === "EventSVG") as any;
    expect(ev).toBeTruthy();
    expect(ev.svg).toContain('stroke-width="3"'); // bars
  });

  it("renders repeat markers when present", () => {
    const src = `{eBGDAE}\n|: 0A 0D | 5e 7B :|\n`;
    const { blocks, diagnostics } = renderCATLToSVGBlocks(src);
    expect(diagnostics.filter((d: any) => d.severity === 'error')).toHaveLength(0);
    const ev = blocks.find(b => b.kind === "EventSVG") as any;
    expect(ev.svg).toContain("|:");
    expect(ev.svg).toContain(":|");
  });
});
