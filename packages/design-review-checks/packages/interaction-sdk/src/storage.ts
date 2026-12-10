import type { InteractionEvent, KeyValueStore, StorageAdapter } from "./types.js";

const LOCAL_KEY = "interaction-sdk:events";

export function createMemoryStorage(): StorageAdapter {
  const events: InteractionEvent[] = [];
  return {
    async append(event) {
      events.push({ ...event });
    },
    async list(userId) {
      return events.filter((event) => event.userId === userId).map((event) => ({ ...event }));
    },
    async deleteUser(userId) {
      for (let index = events.length - 1; index >= 0; index -= 1) {
        if (events[index]?.userId === userId) events.splice(index, 1);
      }
    },
    async purgeOlderThan(cutoffIso) {
      const cutoff = Date.parse(cutoffIso);
      for (let index = events.length - 1; index >= 0; index -= 1) {
        const event = events[index];
        if (event && Date.parse(event.timestamp) < cutoff) events.splice(index, 1);
      }
    },
  };
}

export function createLocalStorageAdapter(store?: KeyValueStore): StorageAdapter {
  const kv = store ?? readBrowserStore();
  if (!kv) {
    throw new Error("localStorage is not available. Pass a store, or use createMemoryStorage().");
  }

  const readAll = (): InteractionEvent[] => {
    const raw = kv.getItem(LOCAL_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as InteractionEvent[];
  };
  const writeAll = (events: InteractionEvent[]): void => {
    kv.setItem(LOCAL_KEY, JSON.stringify(events));
  };

  return {
    async append(event) {
      const events = readAll();
      events.push({ ...event });
      writeAll(events);
    },
    async list(userId) {
      return readAll()
        .filter((event) => event.userId === userId)
        .map((event) => ({ ...event }));
    },
    async deleteUser(userId) {
      writeAll(readAll().filter((event) => event.userId !== userId));
    },
    async purgeOlderThan(cutoffIso) {
      const cutoff = Date.parse(cutoffIso);
      writeAll(readAll().filter((event) => Date.parse(event.timestamp) >= cutoff));
    },
  };
}

function readBrowserStore(): KeyValueStore | null {
  const candidate = (globalThis as { localStorage?: KeyValueStore }).localStorage;
  if (!candidate || typeof candidate.getItem !== "function" || typeof candidate.setItem !== "function") {
    return null;
  }
  return candidate;
}
