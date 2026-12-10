import type { Density, InteractionEvent, PreferenceProfile, RankedChoice, Surface } from "./types.js";

const DWELL_CAP_SECONDS = 30;

export function aggregate(
  userId: string,
  events: readonly InteractionEvent[],
  approvedComponents: readonly string[],
  approvedLayouts: readonly string[],
): PreferenceProfile {
  const components = new Map<string, number>();
  const layouts = new Map<string, number>();
  const densityScores = new Map<Density, number>();
  const surfaceScores = new Map<Surface, number>();
  const componentAllow = new Set(approvedComponents);
  const layoutAllow = new Set(approvedLayouts);

  for (const event of events) {
    if (!componentAllow.has(event.component)) continue;
    const points = signalScore(event);
    add(components, event.component, points);
    if (event.layout && layoutAllow.has(event.layout)) add(layouts, event.layout, points);
    if (event.density) add(densityScores, event.density, points);
    add(surfaceScores, event.surface, points);
  }

  return {
    userId,
    components: rank(components),
    layouts: rank(layouts),
    density: leading(densityScores),
    surface: leading(surfaceScores),
  };
}

function signalScore(event: InteractionEvent): number {
  switch (event.signal) {
    case "visible":
      return 1;
    case "dwell":
      return Math.min((event.dwellMs ?? 0) / 1000, DWELL_CAP_SECONDS);
    case "click":
      return 3;
    case "edit":
      return 2;
    case "undo":
      return -1;
    case "dismiss":
      return -4;
    case "thumb":
      return event.thumb === "down" ? -6 : 6;
    case "feedback":
      return 1;
    default:
      return 0;
  }
}

function add<K>(scores: Map<K, number>, key: K, points: number): void {
  scores.set(key, (scores.get(key) ?? 0) + points);
}

function rank(scores: Map<string, number>): RankedChoice[] {
  return [...scores.entries()]
    .map(([id, score]) => ({ id, score: round(score) }))
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
}

function leading<K extends string>(scores: Map<K, number>): K | null {
  let best: K | null = null;
  let bestScore = 0;
  for (const [key, score] of scores) {
    if (score > bestScore) {
      best = key;
      bestScore = score;
    }
  }
  return best;
}

function round(value: number): number {
  return Math.round(value * 10) / 10;
}
