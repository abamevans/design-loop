// Sample chat integration. Not part of the package build. The host app supplies React.
import type { Tracker } from "interaction-sdk";

interface ChatMessageProps {
  tracker: Tracker;
  userId: string;
  component: string;
  layout?: string;
  text: string;
}

// Call tracker.setConsent(userId, true) only after the person opts in.
// component and layout must already be on the approved toolkit lists.
export function ChatMessage({ tracker, userId, component, layout, text }: ChatMessageProps) {
  const base = { userId, surface: "chat" as const, component, layout };

  return (
    <article>
      <p>{text}</p>
      <button type="button" onClick={() => void tracker.track({ ...base, signal: "edit" })}>
        Edit
      </button>
      <button type="button" onClick={() => void tracker.track({ ...base, signal: "undo" })}>
        Undo
      </button>
      <button type="button" onClick={() => void tracker.track({ ...base, signal: "dismiss" })}>
        Dismiss
      </button>
      <button type="button" onClick={() => void tracker.track({ ...base, signal: "thumb", thumb: "up" })}>
        Helpful
      </button>
      <button type="button" onClick={() => void tracker.track({ ...base, signal: "thumb", thumb: "down" })}>
        Not helpful
      </button>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const feedback = String(data.get("feedback") ?? "");
          void tracker.track({ ...base, signal: "feedback", feedback });
        }}
      >
        <input name="feedback" maxLength={280} aria-label="What should change" />
      </form>
    </article>
  );
}
