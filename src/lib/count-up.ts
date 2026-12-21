import type { Lang } from "./i18n";

const UNIT: Record<string, number> = { K: 1e3, M: 1e6 };

/**
 * The text to show while a formatted figure counts up: progress 0 → "≈0", 1 → the text itself.
 * It climbs through the units ("≈850" → "≈420K" → "≈1,26M"). Returns null when the text isn't
 * a single figure (e.g. "18–34"), which must stay still.
 */
export function countFrame(text: string, lang: Lang, progress: number): string | null {
  const match = /^(\D*)(\d[\d.,]*)([KM]?)(\D*)$/.exec(text);
  if (!match) return null;
  if (progress >= 1) return text;
  const [, before = "", digits = "", unit = "", after = ""] = match;
  const [group, point] = lang === "es" ? [".", ","] : [",", "."];
  const plain = digits.split(group).join("").replace(point, ".");
  const target = Number(plain);
  if (!Number.isFinite(target)) return null;

  const scale = UNIT[unit] ?? 1;
  const now = target * scale * progress;
  const show = (value: number, decimals: number) =>
    value.toLocaleString(lang === "es" ? "es-AR" : "en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  // Below its final unit, the figure is shown in the smaller one.
  let figure: string;
  if (now >= scale || scale === 1)
    figure = show(now / scale, plain.split(".")[1]?.length ?? 0) + unit;
  else if (now >= 1e3) figure = show(Math.floor(now / 1e3), 0) + "K";
  else figure = show(Math.floor(now), 0);
  return before + figure + after;
}
