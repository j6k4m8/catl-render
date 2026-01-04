import { renderCATLToSVGBlocks, renderCATL } from "../dist/index.js";
import { writeFileSync } from "node:fs";

const src = `
"Gmin7":3x332x:"Nice chord!"
{eBGDAE}
0A 0D | 5e 7B | 3e+0D:"ok"
`;

const html = `<!doctype html><html><body>${renderCATL(src)}</body></html>`;
writeFileSync("demo.html", html);
console.log("Wrote demo.html");
