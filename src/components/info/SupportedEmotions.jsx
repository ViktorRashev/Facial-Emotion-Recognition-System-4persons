import { EMOTIONS, EMOTION_KEYS } from "../../constants/emotions.js";
import EmotionCard from "./EmotionCard.jsx";

export default function SupportedEmotions() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
      <h2 className="text-xl font-semibold text-slate-900 mb-1">Разпознаваеми лицеви изражения</h2>
      <p className="text-sm text-slate-600 mb-5">
        Използваният модел класифицира всяко открито лице в седем основни категории изражения:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {EMOTION_KEYS.map((key) => (
          <EmotionCard key={key} {...EMOTIONS[key]} />
        ))}
      </div>
    </div>
  );
}
