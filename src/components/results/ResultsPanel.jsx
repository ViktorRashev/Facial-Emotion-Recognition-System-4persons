import { getTopEmotion } from "../../utils/getTopEmotion.js";
import PrimaryEmotion from "./PrimaryEmotion.jsx";
import ExpressionList from "./ExpressionList.jsx";

const BADGE_FOUND = "bg-blue-50 text-blue-700 border-blue-200";
const BADGE_IDLE = "bg-slate-100 text-slate-600 border-slate-200";

/**
 * Десен панел с резултата от анализа.
 * @param {{ result: { label: string, expressions: Record<string, number> | null } }} props
 */
export default function ResultsPanel({ result }) {
  const top = getTopEmotion(result.expressions);

  return (
    <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 shadow-sm p-5">
      <div className="flex items-center justify-between gap-2 mb-4">
        <h2 className="text-lg font-semibold text-slate-900">Резултат от анализа</h2>
        <span
          className={`text-xs font-medium px-2.5 py-1 rounded-full border ${top ? BADGE_FOUND : BADGE_IDLE}`}
        >
          {result.label}
        </span>
      </div>

      <PrimaryEmotion top={top} />
      <ExpressionList expressions={result.expressions} topKey={top?.key ?? null} />
    </div>
  );
}
