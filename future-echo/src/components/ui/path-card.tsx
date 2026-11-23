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
        "rounded-2xl border px-6 py-5 text-left transition " +
        (selected
          ? "border-cyan-200 bg-cyan-200/10 text-cyan-100"
          : "border-white/15 bg-white/5 hover:border-white/35")
      }
    >
      <span className="text-lg">{label}</span>
    </button>
  );
}
