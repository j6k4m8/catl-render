export class SVGBuilder {
  private parts: string[] = [];
  push(s: string) { this.parts.push(s); }
  toString() { return this.parts.join(""); }
}

export function escapeXML(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

export function svgHeader(w: number, h: number, label?: string): string {
  const aria = label ? ` role="img" aria-label="${escapeXML(label)}"` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"${aria}>`;
}

export function svgFooter(): string { return `</svg>`; }

export function line(x1:number,y1:number,x2:number,y2:number, strokeWidth:number): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="black" stroke-width="${strokeWidth}" />`;
}

export function circle(cx:number,cy:number,r:number, fill:string, strokeWidth=2): string {
  const stroke = fill === "none" ? ` stroke="black" stroke-width="${strokeWidth}"` : "";
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke} />`;
}

export function text(x:number,y:number, s:string, size:number, anchor:"start"|"middle"|"end"="start"): string {
  return `<text x="${x}" y="${y}" font-family="system-ui, sans-serif" font-size="${size}" text-anchor="${anchor}" fill="black">${escapeXML(s)}</text>`;
}

export function path(d:string, strokeWidth:number, fill="none"): string {
  return `<path d="${d}" stroke="black" stroke-width="${strokeWidth}" fill="${fill}" />`;
}
