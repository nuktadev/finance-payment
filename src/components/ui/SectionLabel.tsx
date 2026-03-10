export interface SectionLabelProps {
  label: string;
  className?: string;
  light?: boolean;
}

export function SectionLabel({
  label,
  className = "",
  light = false,
}: SectionLabelProps) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden
    >
      <span
        className="h-px w-8 shrink-0 rounded"
        style={{
          background: light ? "rgba(255,255,255,0.5)" : "var(--primary-300)",
        }}
      />
      <span
        className={`text-xs font-semibold uppercase tracking-wider ${
          light ? "text-white/90" : "text-primary-500"
        }`}
      >
        {label}
      </span>
      <span
        className="h-px w-8 shrink-0 rounded"
        style={{
          background: light ? "rgba(255,255,255,0.5)" : "var(--primary-300)",
        }}
      />
    </div>
  );
}
