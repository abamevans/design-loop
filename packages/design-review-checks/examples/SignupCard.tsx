// Fails the sample review on purpose.
export function SignupCard() {
  return (
    <div
      onClick={() => join()}
      style={{
        background: "#ffffff",
        color: "#8a8a8a",
        padding: "13px",
        fontSize: "13px",
      }}
    >
      <img src="/mark.png" />
      <input placeholder="lorem ipsum email" />
      <FancyBanner>Click here to unleash your potential.</FancyBanner>
      <p>This is a placeholder. Please log in to continue.</p>
    </div>
  );
}

function join() {
  return null;
}
