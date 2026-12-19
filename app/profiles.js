const profiles = ["fast", "balanced", "accurate", "local"];
function normalizeProfile(name) {
  return profiles.includes(name) ? name : "balanced";
}
function complexRequest(text) {
  return (
    text?.length > 160 ||
    /\b(then|afterwards|compare|analyze|analyse|investigate|carry on|retry|again|recover|failed)\b/i.test(
      text,
    )
  );
}
function executionProfile(
  name,
  { text, complex = false, recovery = false } = {},
) {
  const profile = normalizeProfile(name);
  const harder = complex || recovery || complexRequest(text);
  return {
    profile,
    effort:
      profile === "accurate"
        ? "high"
        : profile === "balanced" && harder
          ? "medium"
          : "low",
    priority: profile === "fast",
    verify: profile === "accurate" || profile === "local",
    maxSteps: profile === "local" ? 1 : 5,
  };
}
module.exports = { normalizeProfile, executionProfile, complexRequest };
