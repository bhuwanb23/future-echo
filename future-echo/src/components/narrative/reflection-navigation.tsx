interface ReflectionNavigationProps {
  onBack?: () => void;
  onContinue: () => void;
  canContinue: boolean;
  continueLabel?: string;
  backLabel?: string;
}

export function ReflectionNavigation({
  onBack,
  onContinue,
  canContinue,
  continueLabel = "Continue",
  backLabel = "Go Back",
}: ReflectionNavigationProps) {
  return (
    <div className="flex w-full max-w-2xl items-center justify-between gap-4">
      <button
        type="button"
        onClick={onBack}
        disabled={!onBack}
        className="rounded-full border border-white/20 px-6 py-3 text-sm tracking-[0.2em] uppercase transition hover:border-cyan-200 hover:text-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE7FF] disabled:cursor-not-allowed disabled:opacity-30"
      >
        {backLabel}
      </button>

      <button
        type="button"
        onClick={onContinue}
        disabled={!canContinue}
        className="rounded-full border border-cyan-200/40 px-6 py-3 text-sm tracking-[0.2em] uppercase transition hover:bg-cyan-200/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE7FF] disabled:cursor-not-allowed disabled:opacity-30"
      >
        {continueLabel}
      </button>
    </div>
  );
}
