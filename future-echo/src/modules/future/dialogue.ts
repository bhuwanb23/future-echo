import {
  FORGOTTEN_FUTURE_DIALOGUE,
  LIGHT_DIALOGUE,
} from "@/content/fragments";

export interface DialogueBlock {
  id: string;
  lines: string[];
}

export const forgottenFutureDialogue: DialogueBlock[] =
  FORGOTTEN_FUTURE_DIALOGUE.map((block) => ({
    id: block.id,
    lines: [...block.lines],
  }));

export const lightDialogue = LIGHT_DIALOGUE;
