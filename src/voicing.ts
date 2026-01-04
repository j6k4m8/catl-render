export type VoicingFret = number | "X";

export function parseVoicingToken(token: string): VoicingFret[] {
  const out: VoicingFret[] = [];
  let i = 0;
  while (i < token.length) {
    const c = token[i];
    if (c === "X" || c === "x") { out.push("X"); i++; continue; }
    if (c >= "0" && c <= "9") { out.push(Number(c)); i++; continue; }
    if (c === "(") {
      i++;
      let digits = "";
      while (i < token.length && token[i] !== ")") {
        const d = token[i];
        if (d < "0" || d > "9") throw new Error(`Invalid fret in parentheses: ${token}`);
        digits += d; i++;
      }
      if (i >= token.length || token[i] !== ")") throw new Error(`Unclosed paren fret: ${token}`);
      i++; // consume ')'
      out.push(Number(digits));
      continue;
    }
    throw new Error(`Invalid voicing char '${c}' in ${token}`);
  }
  return out;
}

export function computeFretOffset(voicing: VoicingFret[]): number {
  let min = Infinity;
  for (const v of voicing) {
    if (typeof v === "number" && v > 0) min = Math.min(min, v);
  }
  if (!Number.isFinite(min)) return 0;
  return min > 5 ? (min - 2) : 0;
}
