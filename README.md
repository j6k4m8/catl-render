# @j6k4m8/catl-render

![NPM Version](https://img.shields.io/npm/v/%40j6k4m8%2Fcatl-render?style=for-the-badge) [![CATL Version](https://img.shields.io/badge/CATL-v0.1-blue?style=for-the-badge)](https://github.com/j6k4m8/catl)

Raw-SVG renderer for [CATL](https://github.com/j6k4m8/catl) (Chord and Tab Language). Uses [@j6k4m8/catl-parser](https://github.com/j6k4m8/catl-parser) for parsing and renders:

-   chord diagrams from chord voicings (`X554X5`, `"Gmin7":3x332x`)
-   event-mode “tab grid” from `{eBGDAE} ...` events
-   bars (`|`) and repeats (`|:` `:|`)

## Install

```bash
npm i @j6k4m8/catl-render
```

## Usage

```ts
import { renderCATL, renderCATLToSVGBlocks } from "@j6k4m8/catl-render";

const src = `
" Gmin7":3x332x:"Nice chord!"
{eBGDAE}
0A:"When" 0D 5e:"you" 7B 3e+0D:"fall in love"
`;

const { blocks, diagnostics } = renderCATLToSVGBlocks(src);
console.log(diagnostics);

// Or get a single HTML snippet:
const html = renderCATL(src);
```

## demo

| Source | Result |
|---|---|
| `3x332x:"Nice Gmin7!"` | <img width="263" height="407" alt="image" src="https://github.com/user-attachments/assets/c624da47-36a3-4a25-b525-0a5b021a355f" /> |
| `{eBGDAE} 0A 0D \| 5e 7B \| 3e+0D:"ok"` | <img width="273" height="239" alt="image" src="https://github.com/user-attachments/assets/83432545-27aa-4040-9f25-912442b71369" /> |
| `{aECg} 0g:"my" 0C:"dog" 0E:"has" 0a:"fleas"` | <img width="234" height="157" alt="image" src="https://github.com/user-attachments/assets/5ab51a7a-9599-4c62-87a8-5e7aa06b318c" /> |



## Defaults

-   Event renderer defaults to **fret numbers inside** circles.
-   Prefix annotations render **above**; suffix annotations render **below**.

Configure via `RenderOptions`.

## License

Apache-2.0
