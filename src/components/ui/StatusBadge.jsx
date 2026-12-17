const DOT_COLORS = {
  idle: "bg-slate-400",
  loading: "bg-amber-500",
  active: "bg-emerald-500",
  warning: "bg-amber-500",
  error: "bg-red-500"
};

/**
 * Малък индикатор за състояние.
 * tone: "idle" | "loading" | "active" | "warning" | "error"
 */
export default function StatusBadge({ text, tone = "idle" }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
      <span className={`w-2 h-2 rounded-full ${DOT_COLORS[tone] || DOT_COLORS.idle}`}></span>
      <span>{text}</span>
    </div>
  );
}
