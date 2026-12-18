import { EMOTIONS } from "../../constants/emotions.js";
import Icon from "../ui/Icon.jsx";

/**
 * Водеща емоция и увереност на модела.
 * @param {{ top: { key: string, percent: number } | null }} props
 */
export default function PrimaryEmotion({ top }) {
  const emotion = EMOTIONS[top?.key ?? "neutral"];
  const percent = top?.percent ?? 0;

  return (
    <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 mb-5">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-blue-600 shrink-0">
            <Icon path={emotion.iconPath} className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Разпознато изражение</p>
            <p className="text-xl font-bold text-slate-900 mt-0.5">{top ? emotion.label : "—"}</p>
          </div>
        </div>

        <div className="text-right">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Увереност</p>
          <p className="text-2xl font-bold text-blue-600 mt-0.5">{percent}%</p>
        </div>
      </div>

      <div className="mt-4">
        <div
          className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
        >
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-200"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
