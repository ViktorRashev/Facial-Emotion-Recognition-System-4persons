import Icon from "../ui/Icon.jsx";

export default function EmotionCard({ label, description, iconPath }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 flex items-start gap-3">
      <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-blue-600 shrink-0">
        <Icon path={iconPath} className="w-6 h-6" />
      </div>
      <div>
        <h3 className="text-sm font-semibold text-slate-900">{label}</h3>
        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
