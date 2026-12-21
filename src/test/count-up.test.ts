import { describe, expect, it } from "vitest";
import { TALENTS } from "@/data/talents";
import { getCardStats } from "@/lib/card-stats";
import { countFrame } from "@/lib/count-up";
import { formatMetric } from "@/lib/metric-format";

describe("countFrame", () => {
  it("climbs through the units and keeps the prefix and locale", () => {
    expect(countFrame("≈1,26M", "es", 0)).toBe("≈0");
    expect(countFrame("≈1,26M", "es", 0.5)).toBe("≈630K");
    expect(countFrame("≈1.26M", "en", 0.9)).toBe("≈1.13M");
    expect(countFrame("12.482.826", "es", 0.5)).toBe("6.241.413");
    expect(countFrame("78,2%", "es", 0.5)).toBe("39,1%");
  });

  it("leaves text that isn't a single figure alone", () => {
    expect(countFrame("18–34", "es", 0.5)).toBeNull();
  });

  it("ends on the exact figure of every talent and never overshoots", () => {
    for (const lang of ["es", "en"] as const)
      for (const t of TALENTS) {
        const texts = [
          ...getCardStats(t, lang).map((s) => s.value),
          ...[...(t.highlights ?? []), ...t.groups.flatMap((g) => g.metrics)].map(
            (m) => (m.prefix ?? "") + formatMetric(m.value, lang, m.format),
          ),
        ];
        for (const text of texts) {
          const last = countFrame(text, lang, 1);
          if (last !== null) expect(last).toBe(text);
          // Just before the end it must already read like the final figure.
          const near = countFrame(text, lang, 0.999999999);
          if (near !== null && !/[KM]/.test(text)) expect(near, t.slug).toBe(text);
        }
      }
  });
});
