import type { Talent } from "@/data/talents";
import { DICT, type Lang } from "./i18n";
import { formatCompact, formatMetric } from "./metric-format";

/** Up to two figures for the card and the profile hero; `cardStats` overrides `keyStats`. */
export function getCardStats(talent: Talent, lang: Lang) {
  if (talent.cardStats)
    return talent.cardStats.map((m) => ({
      label: m.label[lang],
      value: (m.prefix ?? "") + formatMetric(m.value, lang, m.format),
    }));
  const t = DICT[lang].talents;
  const { followers, followersPrefix, monthlyViews, viewsApprox } = talent.keyStats;
  const stats: { label: string; value: string }[] = [];
  if (followers !== undefined)
    stats.push({
      label: t.cardFollowers,
      value: (followersPrefix ?? "") + formatCompact(followers, lang),
    });
  if (monthlyViews !== undefined)
    stats.push({
      label: t.cardViews,
      value: (viewsApprox ? "≈" : "") + formatCompact(monthlyViews, lang),
    });
  return stats;
}
