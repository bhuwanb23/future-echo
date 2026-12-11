import { quoteExcerpt } from "@/content";
import { LETTER_FEAR, LETTER_FEAR_QUOTE_TEMPLATE } from "@/content/letters";
import type { FearType } from "@/types/identity";

export function classifyFear(fear: string): FearType {
  const value = fear.toLowerCase();
  if (value.includes("regret")) return "regret";
  if (value.includes("fail")) return "failure";
  if (value.includes("reject")) return "rejection";
  if (value.includes("uncertain") || value.includes("unknown")) return "uncertainty";
  if (value.includes("ordinary") || value.includes("mediocr")) return "mediocrity";
  if (value.includes("potential") || value.includes("wasted")) return "wasted-potential";
  return "uncertainty";
}

export function getFearBlock(fear: string, fearType?: FearType | null): string {
  const key = fearType ?? classifyFear(fear);
  const base = LETTER_FEAR[key];
  const named = fear.trim();
  if (!named) return base;

  const quoted = quoteExcerpt(named, 18);
  if (!quoted) return base;

  return `${base}\n\n${LETTER_FEAR_QUOTE_TEMPLATE.replace("{fear}", quoted)}`;
}
