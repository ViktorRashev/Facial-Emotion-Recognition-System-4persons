const STEPS = [
  {
    title: "Зареждане на моделите:",
    text: (
      <>
        При стартиране на камерата или качване на снимка се зареждат предварително обучените модели на{" "}
        <code>face-api.js</code> (Tiny Face Detector, 68 лицеви точки и класификатор на изражения).
      </>
    )
  },
  {
    title: "Откриване на лице и ориентири:",
    text: "Системата намира координатите на лицето в кадъра и определя 68 ключови точки около очите, веждите, носа и устата."
  },
  {
    title: "Оценка на изражението:",
    text: "Моделът изчислява вероятности за седемте изражения и извежда най-вероятния резултат заедно с процент на увереност."
  }
];

export default function HowItWorksSection() {
  return (
    <article id="kak-raboti" className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 scroll-mt-20">
      <h2 className="text-xl font-semibold text-slate-900 mb-3">Как работи системата</h2>
      <ol className="space-y-3 text-sm text-slate-600 list-decimal list-inside">
        {STEPS.map(({ title, text }) => (
          <li key={title}>
            <strong className="text-slate-800">{title}</strong> {text}
          </li>
        ))}
      </ol>
    </article>
  );
}
