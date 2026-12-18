import Icon from "./Icon.jsx";

/**
 * Съобщение за грешка. Не се показва, когато `message` е празно.
 */
export default function ErrorAlert({ message }) {
  if (!message) {
    return null;
  }

  return (
    <div
      className="mb-6 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800 flex items-start gap-3"
      role="alert"
    >
      <Icon name="alert" className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
      <div>
        <p className="font-semibold">Възникна грешка</p>
        <p className="mt-0.5">{message}</p>
      </div>
    </div>
  );
}
