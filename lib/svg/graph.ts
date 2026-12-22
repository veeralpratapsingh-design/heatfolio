import { DEFAULT_SETTINGS, type ContributionData, type GraphSettings } from "../schema";
import { THEMES } from "./themes";

// Pure function: the same code draws the graph on the server and in the browser.

const PAD = 16;
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";
const FONT_SIZE = 11;
const CHAR = 6.2; // approximate text width per character at FONT_SIZE
const WEEKDAY_W = 30;
const MONTH_H = 18;
const FOOTER_H = 26;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const HEX = /^#?[0-9a-fA-F]{6}$/;

/** Only hex colours ever reach the SVG, so no markup can be injected. */
function hex(value: string | undefined, fallback: string): string {
  return value && HEX.test(value) ? `#${value.replace("#", "")}` : fallback;
}

function escapeXml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function isLight(color: string): boolean {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 150;
}

function clamp(value: number, min: number, max: number, fallback: number): number {
  return Number.isFinite(value) ? Math.min(max, Math.max(min, Math.round(value))) : fallback;
}

function rangeText(range: string): string {
  if (range === "6m") return "in the last 6 months";
  if (range === "1y") return "in the last year";
  return `in ${range}`;
}

export function renderGraph(
  data: ContributionData,
  options: Partial<GraphSettings> = {},
  /** Adds the date and count to each day, for hover in the editor. */
  hover = false,
): string {
  const s: GraphSettings = { ...DEFAULT_SETTINGS, ...options };
  const theme = THEMES[s.theme] ?? THEMES.classic;

  const size = clamp(s.size, 8, 18, DEFAULT_SETTINGS.size);
  const gap = clamp(s.gap, 2, 8, DEFAULT_SETTINGS.gap);
  const radius = Math.min(clamp(s.radius, 0, 8, DEFAULT_SETTINGS.radius), size / 2);
  const step = size + gap;

  const levels = theme.levels.map((color, i) => hex(s.colors?.[i], color));
  const transparent = s.bg === "transparent";
  const background = transparent ? theme.background : hex(s.bg, theme.background);
  const text = isLight(background) ? "#57606A" : "#8B8B96";

  const total = data.total.toLocaleString("en-US");
  const title = `${total} contribution${data.total === 1 ? "" : "s"} ${rangeText(s.range)}`;

  const left = PAD + (s.labels ? WEEKDAY_W : 0);
  const top = PAD + (s.labels ? MONTH_H : 0);
  const gridW = Math.max(data.weeks.length * step - gap, 0);
  const gridH = 7 * step - gap;

  const swatch = Math.min(size, 12);
  const legendW = 4 * CHAR + 6 + 5 * (swatch + 3) + 3 + 4 * CHAR;
  const footerW = s.legend ? Math.ceil(title.length * CHAR + 24 + legendW) : 0;

  const contentW = Math.max(left - PAD + gridW, footerW);
  const width = contentW + PAD * 2;
  const height = top + gridH + (s.legend ? FOOTER_H : 0) + PAD;

  const cell = (x: number, y: number, side: number, attrs = "") => {
    if (s.shape === "circle") {
      return `<circle cx="${x + side / 2}" cy="${y + side / 2}" r="${side / 2}"${attrs}/>`;
    }
    const r = s.shape === "rounded" ? Math.min(radius, side / 2) : 0;
    return `<rect x="${x}" y="${y}" width="${side}" height="${side}"${r ? ` rx="${r}"` : ""}${attrs}/>`;
  };

  // Cells are grouped by level so each colour is written only once.
  const groups: string[][] = [[], [], [], [], []];
  data.weeks.forEach((week, w) => {
    for (const day of week) {
      const info = hover ? ` data-date="${escapeXml(day.date)}" data-count="${Number(day.count)}"` : "";
      groups[day.level].push(cell(left + w * step, top + day.weekday * step, size, info));
    }
  });

  const parts: string[] = [];
  if (!transparent) {
    parts.push(`<rect width="${width}" height="${height}" rx="10" fill="${background}"/>`);
  }
  groups.forEach((cells, level) => {
    if (cells.length) parts.push(`<g fill="${levels[level]}">${cells.join("")}</g>`);
  });

  const labels: string[] = [];
  if (s.labels) {
    // A month is labelled above the first week that starts in it.
    const starts: { month: number; week: number }[] = [];
    data.weeks.forEach((week, w) => {
      if (!week.length) return;
      const month = Number(week[0].date.slice(5, 7)) - 1;
      if (starts.at(-1)?.month !== month) starts.push({ month, week: w });
    });
    starts.forEach((m, i) => {
      // Skip a label that has no room before the next one or the right edge.
      const next = starts[i + 1]?.week ?? data.weeks.length;
      if ((next - m.week) * step >= 3 * CHAR + 4) {
        labels.push(`<text x="${left + m.week * step}" y="${PAD + 10}">${MONTHS[m.month]}</text>`);
      }
    });
    ([["Mon", 1], ["Wed", 3], ["Fri", 5]] as const).forEach(([name, row]) => {
      labels.push(`<text x="${PAD}" y="${top + row * step + size / 2 + 4}">${name}</text>`);
    });
  }

  if (s.legend) {
    const y = top + gridH + FOOTER_H - swatch;
    const baseline = y + swatch / 2 + 4;
    let x = width - PAD - legendW;
    labels.push(`<text x="${PAD}" y="${baseline}">${title}</text>`);
    labels.push(`<text x="${x}" y="${baseline}">Less</text>`);
    x += 4 * CHAR + 6;
    for (const color of levels) {
      parts.push(cell(x, y, swatch, ` fill="${color}"`));
      x += swatch + 3;
    }
    labels.push(`<text x="${x + 3}" y="${baseline}">More</text>`);
  }

  if (labels.length) {
    parts.push(`<g fill="${text}" font-family="${FONT}" font-size="${FONT_SIZE}">${labels.join("")}</g>`);
  }

  const name = escapeXml(`${data.username}: ${title}`);
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${name}">` +
    `<title>${name}</title>${parts.join("")}</svg>`
  );
}
