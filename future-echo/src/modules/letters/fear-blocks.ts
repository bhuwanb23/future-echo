const fearBlocks: Record<string, string> = {
  "wasted-potential": `You sensed there was more inside you than you had expressed.

What frightened you was not failure. It was the possibility of never reaching what you carried.

That fear was not evidence of emptiness. It was evidence of depth.`,

  failure: `You believed mistakes would define your story.

You treated every risk as a verdict instead of a lesson.

They rarely defined you. They refined you.`,

  regret: `The thought that lingered was not failure.

It was never beginning.

You were afraid that one day you would look back and realize you had waited too long.`,

  rejection: `You learned to anticipate being misunderstood.

You protected yourself by staying one step away from full visibility.

Being seen felt riskier than being safe.`,

  uncertainty: `You wanted a guarantee before you moved.

You waited for the path to become clear, and the waiting quietly became a habit.

Certainty was never the requirement. Movement was.`,

  mediocrity: `You were afraid of becoming ordinary.

You compared your private struggle to other people's visible success.

Ordinary was never the real danger. Abandonment was.`,
};

function classifyFear(fear: string): string {
  const value = fear.toLowerCase();
  if (value.includes("regret")) return "regret";
  if (value.includes("fail")) return "failure";
  if (value.includes("reject")) return "rejection";
  if (value.includes("uncertain") || value.includes("unknown")) return "uncertainty";
  if (value.includes("ordinary") || value.includes("mediocr")) return "mediocrity";
  if (value.includes("potential") || value.includes("wasted")) return "wasted-potential";
  return "uncertainty";
}

export function getFearBlock(fear: string): string {
  const key = classifyFear(fear);
  const base = fearBlocks[key];
  const named = fear.trim();
  if (!named) return base;
  return `${base}\n\nYou named it as: "${named}".`;
}