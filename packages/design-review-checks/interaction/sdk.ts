// Chooses a presentation from an explicit request, past outcomes, or a small explore share.

export type Reason = "explicit" | "learned" | "exploring";
export type TableTaste = "color-coded" | "plain";

export interface OutcomeCount {
  intent: string;
  component: string;
  worked: number;
  failed: number;
}

export interface Preferences {
  exploreRate: number;
  taste: {
    table: TableTaste;
  };
  outcomes: OutcomeCount[];
}

export interface Recommendation {
  component: string;
  layout: string;
  reason: Reason;
}

export interface RecommendationRequest {
  userId: string;
  intent: string;
  explicitFormat?: string;
}

export interface OutcomeRecord {
  userId: string;
  intent: string;
  component: string;
  worked: boolean;
}

const DEFAULT_EXPLORE_RATE = 0.2;

const PRESENTATIONS: Record<string, readonly string[]> = {
  compare: ["comparison-table", "bar-list", "paired-summary"],
};

const FALLBACK_PRESENTATIONS = ["summary", "list", "table"];

interface UserState {
  exploreRate: number;
  taste: { table: TableTaste };
  outcomes: OutcomeCount[];
}

const users = new Map<string, UserState>();

export function resetInteractionState(): void {
  users.clear();
}

export function getPreferences(userId: string): Preferences {
  const state = ensure(required(userId, "userId"));
  return {
    exploreRate: state.exploreRate,
    taste: { table: state.taste.table },
    outcomes: state.outcomes.map((row) => ({ ...row })),
  };
}

export function setPreferences(
  userId: string,
  update: { exploreRate?: number; taste?: { table?: TableTaste } },
): Preferences {
  const state = ensure(required(userId, "userId"));
  if (update.exploreRate !== undefined) {
    if (!Number.isFinite(update.exploreRate) || update.exploreRate < 0 || update.exploreRate > 1) {
      throw new Error("exploreRate must be a number from 0 to 1.");
    }
    state.exploreRate = update.exploreRate;
  }
  if (update.taste?.table !== undefined) {
    if (update.taste.table !== "color-coded" && update.taste.table !== "plain") {
      throw new Error('Table taste must be "color-coded" or "plain".');
    }
    state.taste.table = update.taste.table;
  }
  return getPreferences(userId);
}

export function getRecommendation(request: RecommendationRequest): Recommendation {
  const userId = required(request.userId, "userId");
  const intent = required(request.intent, "intent");
  const preferences = getPreferences(userId);
  const explicit = request.explicitFormat?.trim() ?? "";

  if (explicit.length > 0) {
    return {
      component: explicit,
      layout: layoutFor(explicit, preferences),
      reason: "explicit",
    };
  }

  const learned = learnedComponent(intent, preferences.outcomes);
  if (Math.random() < preferences.exploreRate) {
    const alternative = exploreComponent(intent, learned);
    if (alternative) {
      return {
        component: alternative,
        layout: layoutFor(alternative, preferences),
        reason: "exploring",
      };
    }
  }

  return {
    component: learned,
    layout: layoutFor(learned, preferences),
    reason: "learned",
  };
}

export function recordOutcome(record: OutcomeRecord): void {
  const userId = required(record.userId, "userId");
  const intent = required(record.intent, "intent");
  const component = required(record.component, "component");
  const state = ensure(userId);
  let row = state.outcomes.find((item) => item.intent === intent && item.component === component);
  if (!row) {
    row = { intent, component, worked: 0, failed: 0 };
    state.outcomes.push(row);
  }
  if (record.worked) row.worked += 1;
  else row.failed += 1;
}

function learnedComponent(intent: string, outcomes: OutcomeCount[]): string {
  const options = catalog(intent);
  const scores = options.map((component) => scoreFor(outcomes, intent, component));
  const worked = scores.filter((score) => score.worked > score.failed);
  if (worked.length > 0) return best(worked).component;

  const untried = scores.filter((score) => score.worked + score.failed === 0);
  const tried = scores.filter((score) => score.worked + score.failed > 0);
  if (tried.length === 0) return options[0] ?? "summary";
  if (untried.length > 0) return untried[0]?.component ?? options[0] ?? "summary";
  return best(tried).component;
}

function exploreComponent(intent: string, learned: string): string | null {
  const alternatives = catalog(intent).filter((component) => component !== learned);
  if (alternatives.length === 0) return null;
  const index = Math.floor(Math.random() * alternatives.length);
  return alternatives[index] ?? null;
}

function scoreFor(outcomes: OutcomeCount[], intent: string, component: string): OutcomeCount {
  const found = outcomes.find((row) => row.intent === intent && row.component === component);
  return found ?? { intent, component, worked: 0, failed: 0 };
}

function best(scores: OutcomeCount[]): OutcomeCount {
  const ranked = [...scores].sort((a, b) => {
    if (b.worked !== a.worked) return b.worked - a.worked;
    return rate(b) - rate(a);
  });
  const top = ranked[0];
  if (!top) throw new Error("No presentations to choose from.");
  return top;
}

function rate(score: OutcomeCount): number {
  const total = score.worked + score.failed;
  if (total === 0) return 0;
  return score.worked / total;
}

function catalog(intent: string): string[] {
  return [...(PRESENTATIONS[intent] ?? FALLBACK_PRESENTATIONS)];
}

function layoutFor(component: string, preferences: Preferences): string {
  if (component === "table" || component.endsWith("-table")) {
    return preferences.taste.table === "color-coded" ? "color-coded-table" : "plain-table";
  }
  return "default";
}

function ensure(userId: string): UserState {
  const existing = users.get(userId);
  if (existing) return existing;
  const created: UserState = {
    exploreRate: DEFAULT_EXPLORE_RATE,
    taste: { table: "plain" },
    outcomes: [],
  };
  users.set(userId, created);
  return created;
}

function required(value: string, label: string): string {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`${label} is required.`);
  }
  return value.trim();
}
