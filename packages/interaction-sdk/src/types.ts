export const SURFACES = ["site", "chat"] as const;
export const DENSITIES = ["compact", "comfortable", "spacious"] as const;
export const SIGNALS = [
  "visible",
  "dwell",
  "click",
  "edit",
  "undo",
  "dismiss",
  "thumb",
  "feedback",
] as const;
export const THUMBS = ["up", "down"] as const;

export type Surface = (typeof SURFACES)[number];
export type Density = (typeof DENSITIES)[number];
export type Signal = (typeof SIGNALS)[number];
export type Thumb = (typeof THUMBS)[number];

/** A stored interaction. `consent` is always true: events are not written without opt-in. */
export interface InteractionEvent {
  userId: string;
  surface: Surface;
  component: string;
  layout?: string;
  density?: Density;
  signal: Signal;
  dwellMs?: number;
  thumb?: Thumb;
  feedback?: string;
  timestamp: string;
  consent: true;
}

/** What a caller passes to `track`. Timestamp is filled in when omitted. */
export interface InteractionEventInput {
  userId: string;
  surface: Surface;
  component: string;
  layout?: string;
  density?: Density;
  signal: Signal;
  dwellMs?: number;
  thumb?: Thumb;
  feedback?: string;
  timestamp?: string;
  consent?: boolean;
}

export interface RankedChoice {
  id: string;
  score: number;
}

/** What a UI generator reads. Components and layouts are ranked highest first. */
export interface PreferenceProfile {
  userId: string;
  components: RankedChoice[];
  layouts: RankedChoice[];
  density: Density | null;
  surface: Surface | null;
}

export interface TrackerOptions {
  storage?: StorageAdapter;
  /** Drop events older than this many days. Default 30. */
  retentionDays?: number;
  /** Personalization may rank these ids and no others. */
  approvedComponents: readonly string[];
  approvedLayouts: readonly string[];
  now?: () => Date;
}

export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface StorageAdapter {
  append(event: InteractionEvent): Promise<void>;
  list(userId: string): Promise<InteractionEvent[]>;
  deleteUser(userId: string): Promise<void>;
  /** `cutoffIso` is exclusive: events at or after it are kept. */
  purgeOlderThan(cutoffIso: string): Promise<void>;
}

/**
 * Server-side store. Implement these four methods against your database.
 * The tracker does not care where the rows live.
 */
export interface ServerStorageAdapter extends StorageAdapter {
  readonly kind: "server";
}
