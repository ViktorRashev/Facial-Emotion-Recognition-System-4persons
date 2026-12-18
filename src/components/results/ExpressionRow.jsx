/**
 * Ред с лента за вероятността на едно изражение.
 */
export default function ExpressionRow({ label, percent, highlighted }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className={highlighted ? "font-semibold text-blue-700" : "font-medium text-slate-700"}>{label}</span>
        <span className={highlighted ? "font-semibold text-blue-700" : "text-slate-500"}>{percent}%</span>
      </div>
      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-150 ${highlighted ? "bg-blue-600" : "bg-slate-400"}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
