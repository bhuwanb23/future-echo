import type { Archetype, FearType, BecomingStage } from "@/types/identity";
import type { FutureType } from "@/types/experience";
import type { DialogueNode } from "@/types/dialogue";
import { quoteExcerpt } from "@/content";
import {
  ECHO_ARCHETYPE_RECOGNITION,
  ECHO_BECOMING,
  ECHO_CLOSING,
  ECHO_DREAM_FALLBACK,
  ECHO_DREAM_TEMPLATE,
  ECHO_FEAR_RECOGNITION,
  ECHO_FUTURE_WISDOM,
  ECHO_INVITATION,
  ECHO_OPENING,
  ECHO_TRUTH,
} from "@/content/echo";

export interface EchoDialogueInput {
  archetype: Archetype | null;
  fearType: FearType | null;
  becomingStage: BecomingStage | null;
  selectedFuture: FutureType | null;
  dream?: string | null;
  fear?: string | null;
}

/**
 * Nine turns, in the Character Bible order:
 * memory → recognition → perspective → truth → invitation.
 *
 * The second memory turn quotes the user's dream as they wrote it. Nothing
 * here is random, so the same inputs always produce the same conversation.
 */
export function buildEchoDialogue(input: EchoDialogueInput): DialogueNode[] {
  const archetype = input.archetype ?? "dreamer";
  const fearType = input.fearType ?? "uncertainty";
  const becomingStage = input.becomingStage ?? "awakening";
  const future = input.selectedFuture ?? "waiting";

  const dreamQuote = input.dream ? quoteExcerpt(input.dream, 24) : "";
  const dreamLine = dreamQuote
    ? ECHO_DREAM_TEMPLATE.replace("{dream}", dreamQuote)
    : ECHO_DREAM_FALLBACK;

  const turns: Array<[DialogueNode["stage"], string]> = [
    ["memory", ECHO_OPENING],
    ["memory", dreamLine],
    ["recognition", ECHO_ARCHETYPE_RECOGNITION[archetype]],
    ["recognition", ECHO_FEAR_RECOGNITION[fearType]],
    ["perspective", ECHO_FUTURE_WISDOM[future]],
    ["perspective", ECHO_BECOMING[becomingStage]],
    ["truth", ECHO_TRUTH],
    ["invitation", ECHO_INVITATION[future]],
    ["invitation", ECHO_CLOSING],
  ];

  return turns.map(([stage, text], index) => ({
    id: `${stage}-${index + 1}`,
    stage,
    text,
  }));
}
