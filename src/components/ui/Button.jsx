import Icon from "./Icon.jsx";

const VARIANTS = {
  primary:
    "bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed text-white border border-transparent",
  secondary:
    "bg-white border border-slate-300 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed text-slate-700"
};

/**
 * Общ бутон. `icon` е име от Icon.jsx (по желание).
 */
export default function Button({ variant = "primary", icon, children, className = "", ...props }) {
  return (
    <button
      type="button"
      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {icon && <Icon name={icon} className="w-4 h-4" strokeWidth={2} />}
      <span>{children}</span>
    </button>
  );
}
