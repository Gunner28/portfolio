"use client";

import { useEffect, useRef, useState } from "react";

export default function CountUp({
  end,
  suffix = "",
  prefix = "",
  decimals = 0,
  duration = 1400,
}: {
  end: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  // Server HTML carries the real figure; only off-screen tiles reset to 0 and count up
  const [value, setValue] = useState(end);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || el.getBoundingClientRect().top < window.innerHeight) return;
    setValue(0);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            setValue(eased * end);
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [end, duration]);

  // Fixed "en" so 41.99 never renders as 41,99 next to its sourced value
  const fmt = (n: number) =>
    n.toLocaleString("en", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  return (
    <span ref={ref}>
      {/* Paper and PDFs get the final figure; the count-up never runs there */}
      <span className="print:hidden">
        {prefix}
        {fmt(value)}
        {suffix}
      </span>
      <span className="hidden print:inline">
        {prefix}
        {fmt(end)}
        {suffix}
      </span>
    </span>
  );
}
