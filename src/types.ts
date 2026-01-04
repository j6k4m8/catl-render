export type RenderOptions = {
  chord?: {
    width?: number;
    height?: number;
    margin?: number;
    fretCount?: number;
    showName?: boolean;
    showAnnotations?: boolean;
  };
  events?: {
    stepWidth?: number;
    stringHeight?: number;
    margin?: number;
    showFretNumbersInside?: boolean; // default true
    showLabels?: boolean;
  };
};

export type SVGBlock =
  | { kind: "ChordSVG"; svg: string; name?: string; prefixNote?: string; suffixNote?: string }
  | { kind: "EventSVG"; svg: string; prefixNote?: string; suffixNote?: string }
  | { kind: "Text"; text: string };
