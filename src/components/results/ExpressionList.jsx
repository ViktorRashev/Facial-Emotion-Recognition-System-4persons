import { EMOTIONS, EMOTION_KEYS } from "../../constants/emotions.js";
import { toPercent } from "../../utils/getTopEmotion.js";
import ExpressionRow from "./ExpressionRow.jsx";

/**
 * Вероятности за всички седем изражения.
 * @param {{ expressions: Record<string, number> | null, topKey: string | null }} props
 */
export default function ExpressionList({ expressions, topKey }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-slate-800 mb-3">Вероятности по изражения</h3>
      <div className="space-y-2.5 text-sm">
        {EMOTION_KEYS.map((key) => (
          <ExpressionRow
            key={key}
            label={EMOTIONS[key].label}
            percent={toPercent(expressions?.[key])}
            highlighted={key === topKey}
          />
        ))}
      </div>
    </div>
  );
}
