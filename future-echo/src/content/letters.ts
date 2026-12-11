import type { BecomingStage, Archetype, FearType } from "@/types/identity";
import type { FutureType } from "@/types/experience";

/**
 * Stage 1.3 — the letter library.
 *
 * Eight blocks, in the order the evaluator enforces. Every block is authored;
 * nothing is generated at request time. `{dream}` and `{fear}` are replaced
 * with quoted excerpts of the user's own words.
 */

export const LETTER_TITLE = "A Letter From Your Future";

export const LETTER_DREAM_TEMPLATE =
  "You wrote {dream} I have read that sentence more times than you have.";

export const LETTER_DREAM_FALLBACK =
  "You carried a future you had not said out loud yet. I remember it.";

export const LETTER_FEAR_QUOTE_TEMPLATE =
  "You called it {fear} That naming took courage.";

export const LETTER_RECOGNITION: Record<BecomingStage, string> = {
  awakening: `I remember exactly where you were.

Standing between possibilities, trying to move forward without knowing which direction mattered most.

You were not lost. You were listening.`,

  exploration: `I remember the restless middle.

You had enough awareness to see the gap, but not enough certainty to close it.

You were already becoming, even when it felt like waiting.`,

  commitment: `I remember when possibility started turning into practice.

You stopped asking whether you were ready and began building evidence through action.

That shift was quieter than you expected.`,

  becoming: `I remember the moment you stopped negotiating with your future.

You were no longer trying to become someone else. You were finally allowing yourself to arrive.`,

  stewardship: `I remember when the work became larger than your fear.

You were no longer only building a life for yourself. You were carrying something that could outlast you.`,
};

export const LETTER_ARCHETYPE: Record<Archetype, string> = {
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

export const LETTER_HABIT: Record<string, string> = {
  building:
    "You kept finishing small things on ordinary days. That is the only part of this that was ever load-bearing.",
  learning:
    "You kept learning past the point where it would have impressed anyone, which is when it started to matter.",
  reflecting:
    "You kept telling yourself the truth in private, which is where most of it actually happens.",
  connecting:
    "You let people see the middle of it, not only the finished part. That is rarer than talent.",
  avoiding:
    "For a while the waiting looked like strategy. Then it looked like a habit.",
};

export const LETTER_HABIT_FALLBACK =
  "You kept returning to the same quiet work, even when nobody asked you to.";

export const LETTER_FEAR: Record<FearType, string> = {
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

export const LETTER_TRUTH = `There is something I wish we had understood sooner.

The greatest danger was never failure. Failure was survivable. Rejection was survivable. Embarrassment was survivable. Each one left a mark and then, slowly, became information.

Waiting was not survivable in the same way. Waiting quietly reshaped a life, one postponed beginning at a time, until the person who might have started became a person who was still deciding.`;

export const LETTER_TURNING_POINT: Record<FutureType, string> = {
  familiar: `Everything changed when stability became a foundation rather than a destination.

I stopped confusing safety with purpose. The familiar life did not disappear; it stopped being the final answer.`,

  brave: `Everything changed when I acted before confidence arrived.

I stopped waiting to feel ready and started collecting proof through movement.

Confidence did not create action. Action created confidence.`,

  waiting: `The future returned the moment I stopped feeding delay.

I did not need certainty. I needed one honest step.

Action did not require a perfect plan. It required a beginning.`,
};

export const LETTER_BECOMING = `You spent a long time believing transformation would feel dramatic.

It did not.

Becoming happened quietly. A choice became a habit. A habit became a pattern. A pattern became a belief. A belief became an identity.

One day I looked back and realized I had become someone new. Not because of one decision, but because of hundreds. None of them looked important at the time.`;

export const LETTER_GRATITUDE: Record<FutureType, string> = {
  familiar: `Thank you for choosing steadiness when the world asked for noise.

The life you built was not small. It was durable.`,

  brave: `Thank you for choosing courage before certainty.

The risks you took became the architecture of a life that could hold more than fear.`,

  waiting: `Thank you for choosing movement over delay.

The future did not arrive all at once. It returned one decision at a time.`,
};

export const LETTER_GRATITUDE_ARCHETYPE: Record<Archetype, string> = {
  dreamer: "The dream you protected was never wasted. It was waiting for practice.",
  builder: "The effort you made compounded long before it became visible.",
  creator: "The work you hesitated to share mattered more than you knew.",
  explorer:
    "Some of the most important discoveries arrived while you were looking for something else.",
  seeker: "Meaning rarely arrived as an answer. It arrived as a direction.",
  caregiver: "The people you carried learned how to carry themselves because of you.",
  rebuilder: "The second beginning was the one that lasted.",
};

export const LETTER_GRATITUDE_UNIVERSAL = `There were mornings when none of this felt like progress.

You kept going anyway, and that is the part I am thanking you for.`;

export const LETTER_CLOSING = `You came here looking for the future.

That was never the point. The point was remembering that it is still being created, in small decisions, on ordinary days, with no audience.

Nothing you saw here is promised. Nothing you saw here is impossible.

The distance between those two truths is called choice. That choice still belongs to you.`;

export const LETTER_SIGNATURE = "Your Echo";
