// Passes the sample config: tokens, a known component, a label, alt, and approved copy.
export function SignInButton() {
  return (
    <Button
      type="button"
      style={{
        background: "var(--color-accent)",
        color: "var(--color-surface)",
        padding: "var(--space-3)",
        fontSize: "var(--font-size-body)",
      }}
    >
      <img src="/mark.png" alt="" />
      <label>
        Email address
        <input type="email" />
      </label>
      Sign in
    </Button>
  );
}
