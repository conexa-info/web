import type { Lang } from "./i18n";

export type MetricFormat = "percent" | "compact" | "compact2";

/** "compact" keeps one decimal at any scale: 135600 → "135,6K" (es) / "135.6K" (en). "compact2" keeps two. */
export function formatMetric(value: string | number, lang: Lang, format?: MetricFormat) {
  // Older figures are stored as text ("13.6M"): only the decimal mark changes per language.
  if (typeof value === "string")
    return lang === "es" ? value.replace(/(\d)\.(\d{1,2})(?=[KM%])/g, "$1,$2") : value;
  if (format === "compact") return formatCompact(value, lang, 1);
  if (format === "compact2") return formatCompact(value, lang, 2);
  const formatted = value.toLocaleString(lang === "es" ? "es-AR" : "en-US", {
    minimumFractionDigits: format === "percent" ? 1 : 0,
    maximumFractionDigits: format === "percent" ? 1 : 0,
  });
  return format === "percent" ? `${formatted}%` : formatted;
}

/** Short form for cards and hero: 1590000 → "1,6M" (es) / "1.6M" (en), 460000 → "460K". */
export function formatCompact(value: number, lang: Lang, decimals?: number) {
  const [div, suffix] = value >= 1e6 ? [1e6, "M"] : value >= 1e3 ? [1e3, "K"] : [1, ""];
  const n = value / div;
  return (
    n.toLocaleString(lang === "es" ? "es-AR" : "en-US", {
      maximumFractionDigits: decimals ?? (n < 100 && div > 1 ? 1 : 0),
    }) + suffix
  );
}

/** Rounds down so totals shown with "+" are never overstated (2.356M → 2.3M, 87.4M → 87M). */
export function floorForDisplay(value: number) {
  if (value >= 1e7) return Math.floor(value / 1e6) * 1e6;
  if (value >= 1e6) return Math.floor(value / 1e5) * 1e5;
  if (value >= 1e3) return Math.floor(value / 1e3) * 1e3;
  return value;
}
