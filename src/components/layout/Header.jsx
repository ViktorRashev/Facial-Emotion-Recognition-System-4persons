import Icon from "../ui/Icon.jsx";

const NAV_LINKS = [
  { href: "#nachalo", label: "Начало" },
  { href: "#za-proekta", label: "За проекта" },
  { href: "#kak-raboti", label: "Как работи" }
];

export default function Header({ pageWidth }) {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
      <div className={pageWidth}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-3.5 gap-3">
          <a
            href="#nachalo"
            className="flex items-center gap-2.5 text-slate-900 font-semibold text-base sm:text-lg tracking-tight"
          >
            <span
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-blue-50 text-blue-600 border border-blue-100"
              aria-hidden="true"
            >
              <Icon name="face" />
            </span>
            <span>Система за разпознаване на човешки емоции</span>
          </a>

          <nav aria-label="Основна навигация" className="flex items-center gap-1 sm:gap-2 text-sm font-medium">
            {NAV_LINKS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="px-3 py-1.5 rounded-lg text-slate-700 hover:text-blue-600 hover:bg-blue-50 transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
