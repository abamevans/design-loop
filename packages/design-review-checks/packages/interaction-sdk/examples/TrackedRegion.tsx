// Sample site integration. Not part of the package build. The host app supplies React.
import { useEffect, useRef, type ReactNode } from "react";
import type { Density, Tracker } from "interaction-sdk";

interface TrackedRegionProps {
  tracker: Tracker;
  userId: string;
  component: string;
  layout?: string;
  density?: Density;
  children: ReactNode;
}

// Records visibility, dwell, and clicks for one approved component on the site.
export function TrackedRegion({
  tracker,
  userId,
  component,
  layout,
  density,
  children,
}: TrackedRegionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    let visibleAt: number | null = null;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.5);
      if (visible && visibleAt === null) {
        visibleAt = Date.now();
        void tracker.track({
          userId,
          surface: "site",
          component,
          layout,
          density,
          signal: "visible",
        });
      }
      if (!visible && visibleAt !== null) {
        const dwellMs = Date.now() - visibleAt;
        visibleAt = null;
        void tracker.track({
          userId,
          surface: "site",
          component,
          layout,
          density,
          signal: "dwell",
          dwellMs,
        });
      }
    });

    observer.observe(node);
    return () => observer.disconnect();
  }, [tracker, userId, component, layout, density]);

  return (
    <div
      ref={ref}
      onClick={() => {
        void tracker.track({
          userId,
          surface: "site",
          component,
          layout,
          density,
          signal: "click",
        });
      }}
    >
      {children}
    </div>
  );
}
