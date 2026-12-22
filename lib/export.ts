// Browser-only helpers for the export window.
import type { ContributionData, GraphSettings } from "./schema";
import { renderGraph } from "./svg/graph";

export function saveFile(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadSvg(data: ContributionData, settings: GraphSettings) {
  const svg = renderGraph(data, settings);
  saveFile(new Blob([svg], { type: "image/svg+xml" }), `${data.username}-heatfolio.svg`);
}

export async function downloadPng(data: ContributionData, settings: GraphSettings, scale: number) {
  // Enlarge the SVG before it is drawn, so edges stay sharp at 2x and 4x.
  const svg = renderGraph(data, settings).replace(
    /width="([\d.]+)" height="([\d.]+)"/,
    (_, w, h) => `width="${w * scale}" height="${h * scale}"`,
  );
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    canvas.getContext("2d")!.drawImage(image, 0, 0);
    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/png"));
    if (!blob) throw new Error("PNG export failed");
    saveFile(blob, `${data.username}-heatfolio@${scale}x.png`);
  } finally {
    URL.revokeObjectURL(url);
  }
}
