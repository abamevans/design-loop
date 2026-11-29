import { aggregate } from "./aggregate.js";
import { createMemoryStorage } from "./storage.js";
import type {
  InteractionEvent,
  InteractionEventInput,
  PreferenceProfile,
  TrackerOptions,
} from "./types.js";
import { validateEvent } from "./validate.js";

const DEFAULT_RETENTION_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;

export interface Tracker {
  setConsent(userId: string, consent: boolean): void;
  track(event: InteractionEventInput): Promise<void>;
  getPreferences(userId: string): Promise<PreferenceProfile>;
  deleteUserData(userId: string): Promise<void>;
}

export function createTracker(options: TrackerOptions): Tracker {
  const storage = options.storage ?? createMemoryStorage();
  const retentionDays = options.retentionDays ?? DEFAULT_RETENTION_DAYS;
  if (!Number.isFinite(retentionDays) || retentionDays <= 0) {
    throw new Error("retentionDays must be a positive number.");
  }
  const now = options.now ?? (() => new Date());
  const consent = new Map<string, boolean>();

  const purge = async (): Promise<void> => {
    const cutoff = new Date(now().getTime() - retentionDays * DAY_MS).toISOString();
    await storage.purgeOlderThan(cutoff);
  };

  return {
    setConsent(userId, allowed) {
      consent.set(userId, allowed);
    },

    async track(input) {
      if (input.consent === false || consent.get(input.userId) !== true) return;

      const event: InteractionEvent = {
        userId: input.userId,
        surface: input.surface,
        component: input.component,
        signal: input.signal,
        timestamp: input.timestamp ?? now().toISOString(),
        consent: true,
      };
      if (input.layout !== undefined) event.layout = input.layout;
      if (input.density !== undefined) event.density = input.density;
      if (input.dwellMs !== undefined) event.dwellMs = input.dwellMs;
      if (input.thumb !== undefined) event.thumb = input.thumb;
      if (input.feedback !== undefined) event.feedback = input.feedback;

      const problem = validateEvent(event);
      if (problem) throw new Error(problem);

      await purge();
      await storage.append(event);
    },

    async getPreferences(userId) {
      await purge();
      const events = await storage.list(userId);
      return aggregate(userId, events, options.approvedComponents, options.approvedLayouts);
    },

    async deleteUserData(userId) {
      consent.delete(userId);
      await storage.deleteUser(userId);
    },
  };
}
