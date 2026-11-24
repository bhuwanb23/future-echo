export const archetypeBlocks: Record<string, string> = {
  dreamer: `You carried entire worlds inside your imagination.

Ideas arrived faster than confidence, and showing them to others felt harder than creating them.

You were never lacking vision. You were learning courage.`,

  builder: `You measured progress constantly.

You looked for evidence that your effort mattered long before the results appeared.

Looking back, progress was happening quietly the entire time.`,

  creator: `You sensed that your best work might stay trapped inside you.

Creating felt natural. Sharing it felt dangerous.

The silence around your work was never proof that it did not matter.`,

  explorer: `You trusted curiosity more than certainty.

You kept searching for the version of life that felt fully alive, even when the path was unclear.

The search itself was already shaping who you were becoming.`,

  seeker: `You wanted meaning before you allowed yourself to move.

You waited for clarity, then discovered that clarity usually arrived after the first step.

Meaning was not something you found. It was something you built.`,

  caregiver: `You learned to hold everyone else together.

You became strong by carrying what others could not.

That strength was real, but it was never meant to be your entire identity.`,

  rebuilder: `You have already survived a collapse.

You know what it means to start again with fewer illusions and more honesty.

That kind of beginning is not weakness. It is a deeper form of courage.`,
};

export function getArchetypeBlock(archetype: string): string {
  const key = archetype.toLowerCase().trim();
  return archetypeBlocks[key] ?? archetypeBlocks.dreamer;
}