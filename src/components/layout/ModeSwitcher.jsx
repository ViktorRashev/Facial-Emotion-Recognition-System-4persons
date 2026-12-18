import Icon from "../ui/Icon.jsx";

const MODES = [
  { id: "webcam", label: "Уеб камера", icon: "camera" },
  { id: "photo", label: "Качване на снимка", icon: "photo" }
];

const BASE = "inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors";
const SELECTED = "bg-blue-600 text-white";
const IDLE = "text-slate-700 hover:text-slate-900 hover:bg-slate-50";

/**
 * Превключвател между режимите „Уеб камера“ и „Качване на снимка“.
 * @param {{ mode: "webcam"|"photo", onChange: (mode: string) => void }} props
 */
export default function ModeSwitcher({ mode, onChange }) {
  return (
    <div
      className="mb-6 inline-flex rounded-xl bg-white border border-slate-200 p-1 shadow-sm"
      role="tablist"
      aria-label="Режим на работа"
    >
      {MODES.map(({ id, label, icon }) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={mode === id}
          onClick={() => onChange(id)}
          className={`${BASE} ${mode === id ? SELECTED : IDLE}`}
        >
          <Icon name={icon} className="w-4 h-4" />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}
