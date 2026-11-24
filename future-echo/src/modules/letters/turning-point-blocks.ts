import type { LetterContext } from "@/types/letter";

const turningPoints: Record<string, string> = {
  familiar: `Everything changed when stability became a foundation rather than a destination.

I stopped confusing safety with purpose.

The familiar life did not disappear. It simply stopped being the final answer.`,

  brave: `Everything changed when I acted before confidence arrived.

I stopped waiting to feel ready and started collecting proof through movement.

Confidence did not create action. Action created confidence.`,

  waiting: `The future returned the moment I stopped feeding delay.

I did not need certainty. I needed one honest step.

Action did not require a perfect plan. It required a beginning.`,
};

export function getTurningPointBlock(context: LetterContext): string {
  const future = context.selectedFuture.toLowerCase().trim();
  const base = turningPoints[future] ?? turningPoints.waiting;
  return `${base}\n\nThis is the ${future} path.`;
}