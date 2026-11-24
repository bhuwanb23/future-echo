interface PathCardProps {
  label: string;
  selected: boolean;
  onSelect: () => void;
}

export function PathCard({ label, selected, onSelect }: PathCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={
        "rounded-2xl border px-6 py-5 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE7FF] " +
        (selected
          ? "border-cyan-200 bg-cyan-200/10 text-cyan-100 shadow-[0_0_0_1px_rgba(110,231,255,0.25)]"
          : "border-white/15 bg-white/5 hover:border-white/35 hover:bg-white/[0.07]")
      }
    >
      <span className="text-lg">{label}</span>
    </button>
  );
}
