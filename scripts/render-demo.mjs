import { renderCATLToSVGBlocks, renderCATL } from "../dist/index.js";
import { writeFileSync } from "node:fs";

const src = [
    `3x332x:"Nice Gmin7!"`,
    `{eBGDAE}\n0A 0D | 5e 7B | 3e+0D:"ok"`,
    `4x222x:"Power Chord!"`,
    `{aECg}\n0g:"my" 0C:"dog" 0E:"has" 0a:"fleas"`,
];

const converteds = src.map(s => renderCATL(s));

// Zip together the source as a <pre> and the rendered SVG inside a <div>
const html = `<!doctype html><html><body>
${converteds.map((svg, i) => `
  <div style="margin-bottom:2em;">
    <pre style="background:#eee;padding:1em;">${src[i]}</pre>
    <div>${svg}</div>
  </div>
`).join("\n")}

</body></html>`;
writeFileSync("demo.html", html);
console.log("Wrote demo.html");
