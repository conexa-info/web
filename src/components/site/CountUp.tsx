import { useEffect } from "react";
import { countFrame } from "@/lib/count-up";
import type { Lang } from "@/lib/i18n";
import { useInView } from "./Motion";

const DURATION_MS = 1800;

/**
 * Counts up to an already formatted figure the first time it enters the viewport.
 * The final text is what the server renders, so it is there without JavaScript, for
 * search engines and for visitors who prefer reduced motion.
 */
export function CountUp({ text, lang }: { text: string; lang: Lang }) {
  const { ref, inView } = useInView<HTMLSpanElement>(0);
  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || countFrame(text, lang, 0) === null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let start: number | undefined;
    // Written straight to the DOM: dozens of figures count at once and none needs a re-render.
    const tick = (now: number) => {
      start ??= now;
      const t = Math.min(1, (now - start) / DURATION_MS);
      el.textContent = countFrame(text, lang, 1 - (1 - t) ** 4);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ref, inView, text, lang]);
  return <span ref={ref}>{text}</span>;
}
