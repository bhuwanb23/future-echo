import type { BecomingStage, Archetype, FearType } from "@/types/identity";
import type { FutureType } from "@/types/experience";

/**
 * Stage 1.2 — the Echo's authored dialogue library.
 *
 * Nine turns, in the Character Bible order:
 * memory, memory, recognition, recognition, perspective, perspective,
 * truth, invitation, invitation.
 *
 * The second memory turn quotes the user's own dream; `{dream}` is replaced
 * with an already-quoted excerpt by the dialogue engine.
 */

export const ECHO_OPENING = "I've been waiting for you.";

export const ECHO_DREAM_TEMPLATE = "You wrote {dream} I kept that sentence.";

export const ECHO_DREAM_FALLBACK =
  "You came here with something you could not name yet. I kept that too.";

export const ECHO_ARCHETYPE_RECOGNITION: Record<Archetype, string> = {
  dreamer:
    "You worried there was a version of yourself you might never become. I carried that fear too.",
  builder:
    "You measured yourself against a finish line nobody drew for you. I did the same for years.",
  creator:
    "You worried your best work might stay trapped inside you. I know that silence.",
  explorer:
    "You kept looking for the life that felt fully alive. I recognized that search.",
  seeker:
    "You wanted meaning before you allowed yourself to move. I understand that hesitation.",
  caregiver:
    "You learned to hold everyone else together. I know how heavy that becomes.",
  rebuilder:
    "You have already survived a collapse. That changes what courage means.",
};

export const ECHO_FEAR_RECOGNITION: Record<FearType, string> = {
  failure:
    "You treat every risk as a verdict. I did too, until the verdicts stopped arriving.",
  regret:
    "You are afraid of looking back and finding a life you postponed. I know that fear by name.",
  rejection:
    "You are afraid that being seen clearly would cost you the people you love. It did not cost me mine.",
  uncertainty:
    "You want a guarantee before you move. I spent years waiting for the same one.",
  mediocrity:
    "You are afraid of becoming ordinary. The fear was louder than the evidence.",
  "wasted-potential":
    "You are afraid of carrying something you never use. I felt that weight every day.",
};

export const ECHO_FUTURE_WISDOM: Record<FutureType, string> = {
  familiar:
    "Stability is valuable. The risk is that it begins to replace the life it was meant to protect.",
  brave: "Confidence did not create action. Action created confidence.",
  waiting: "Potential survives uncertainty. It rarely survives neglect.",
};

export const ECHO_BECOMING: Record<BecomingStage, string> = {
  awakening: "You are beginning to see what has been calling you.",
  exploration: "You are standing between possibility and commitment.",
  commitment: "You are learning to build what you once only imagined.",
  becoming: "You are becoming the person your future requires.",
  stewardship: "You are learning to carry what you have built.",
};

export const ECHO_TRUTH =
  "The fear never disappeared. I simply stopped letting it make every decision.";

export const ECHO_INVITATION: Record<FutureType, string> = {
  familiar: "Which part of the life that works are you holding out of habit?",
  brave: "What would you do this week if you stopped waiting to feel ready?",
  waiting: "What is the smallest version of this you could begin before the month ends?",
};

export const ECHO_CLOSING =
  "I am not asking you to be certain. I am asking you to be specific.";
