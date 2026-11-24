import type { Archetype, FearType, BecomingStage } from "@/types/identity";
import type { FutureType } from "@/types/experience";
import type { DialogueNode } from "@/types/dialogue";

export interface EchoDialogueInput {
  archetype: Archetype | null;
  fearType: FearType | null;
  becomingStage: BecomingStage | null;
  selectedFuture: FutureType | null;
  dream?: string | null;
  fear?: string | null;
}

const archetypeRecognition: Record<Archetype, string> = {
  dreamer:
    "You worried there was a version of yourself you might never become. I carried that fear too.",
  builder:
    "You spent a lot of energy trying not to fail. So did I.",
  creator:
    "You worried your best work might stay trapped inside you. I know that silence.",
  explorer:
    "You kept looking for the version of life that felt fully alive. I recognize that search.",
  seeker:
    "You wanted meaning before you allowed yourself to move. I understand that hesitation.",
  caregiver:
    "You learned to hold everyone else together. I know how heavy that becomes.",
  rebuilder:
    "You have already survived a collapse. That changes what courage means.",
};

const fearReflection: Record<FearType, string> = {
  failure:
    "You carry the fear of failing every day. Sometimes so quietly you forget it's there.",
  regret:
    "You carry the fear of regret every day. Sometimes so quietly you forget it's there.",
  rejection:
    "You carry the fear of rejection every day. Sometimes so quietly you forget it's there.",
  uncertainty:
    "You carry the fear of uncertainty every day. Sometimes so quietly you forget it's there.",
  mediocrity:
    "You carry the fear of being ordinary every day. Sometimes so quietly you forget it's there.",
  "wasted-potential":
    "You carry the fear of wasted potential every day. Sometimes so quietly you forget it's there.",
};

const futureWisdom: Record<FutureType, string> = {
  familiar: "Familiarity felt safe. It also kept you small.",
  brave: "Confidence did not create action. Action created confidence.",
  waiting: "Action did not require certainty. It required one step.",
};

const becomingReflection: Record<BecomingStage, string> = {
  awakening: "You are beginning to see what has been calling you.",
  exploration: "You are standing between possibility and commitment.",
  commitment: "You are learning to build what you once only imagined.",
  becoming: "You are becoming the person your future requires.",
  stewardship: "You are learning to carry what you have built.",
};

let counter = 0;
const id = (prefix: string) => `${prefix}-${++counter}`;

export function buildEchoDialogue(input: EchoDialogueInput): DialogueNode[] {
  const archetype = input.archetype ?? "dreamer";
  const fearType = input.fearType ?? "uncertainty";
  const becomingStage = input.becomingStage ?? "awakening";
  const future = input.selectedFuture ?? "waiting";
  const dream = input.dream?.trim();

  const nodes: DialogueNode[] = [
    {
      id: id("greeting"),
      stage: "memory",
      text: "I've been waiting for you.",
    },
    {
      id: id("greeting"),
      stage: "memory",
      text: "I remember this moment.",
    },
    {
      id: id("recognition"),
      stage: "recognition",
      text: archetypeRecognition[archetype],
    },
    {
      id: id("fear"),
      stage: "recognition",
      text: fearReflection[fearType],
    },
    {
      id: id("fear-truth"),
      stage: "truth",
      text: "The fear never disappeared. I simply stopped letting it make every decision.",
    },
    {
      id: id("future"),
      stage: "perspective",
      text: futureWisdom[future],
    },
    {
      id: id("becoming"),
      stage: "perspective",
      text: becomingReflection[becomingStage],
    },
    {
      id: id("potential"),
      stage: "perspective",
      text:
        archetype === "creator" || archetype === "dreamer"
          ? "Potential didn't disappear all at once. It simply asked to be practiced."
          : "The mistakes never slowed me down as much as hesitation did.",
    },
    {
      id: id("truth"),
      stage: "truth",
      text:
        dream && dream.length > 0
          ? `The life you imagined did not disappear. It asked to be practiced, one quiet day at a time.`
          : "The life you imagined did not disappear. It asked to be practiced, one quiet day at a time.",
    },
    {
      id: id("invitation"),
      stage: "invitation",
      text: "I wanted to leave you something.",
    },
    {
      id: id("invitation"),
      stage: "invitation",
      text: "Not advice. Not a plan. A small piece of the life that became mine.",
    },
  ];

  return nodes;
}