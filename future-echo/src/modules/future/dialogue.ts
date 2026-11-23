export interface DialogueBlock {
  id: string;
  lines: string[];
}

export const forgottenFutureDialogue: DialogueBlock[] = [
  {
    id: "more-time",
    lines: ["I remember when I thought there would be more time."],
  },
  {
    id: "stopped-choosing",
    lines: [
      "I never chose to abandon my future.",
      "I simply stopped choosing it.",
    ],
  },
  {
    id: "slowly-stopped",
    lines: [
      "The life I imagined didn't disappear because it was impossible.",
      "It disappeared because I slowly stopped becoming the person capable of reaching it.",
    ],
  },
];

export const lightDialogue = {
  go: "Go.",
  reason: "They know something I never learned.",
} as const;
