export default function Footer({ pageWidth }) {
  return (
    <footer className="bg-white border-t border-slate-200">
      <div
        className={`${pageWidth} py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500`}
      >
        <p className="font-medium text-slate-700"></p>
        <p className="text-center sm:text-right">
        </p>
      </div>
    </footer>
  );
}
