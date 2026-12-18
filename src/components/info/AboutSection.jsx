export default function AboutSection() {
  return (
    <article id="za-proekta" className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 scroll-mt-20">
      <h2 className="text-xl font-semibold text-slate-900 mb-3">За проекта</h2>
      <p className="text-sm text-slate-600 leading-relaxed mb-3">
        „Система за разпознаване на човешки емоции“ е учебно уеб приложение, което демонстрира практическото
        приложение на компютърното зрение и машинното обучение директно в браузъра.
      </p>
      <p className="text-sm text-slate-600 leading-relaxed mb-3">
        Проектът е изграден с <strong>React</strong>, <strong>Vite</strong>, <strong>Tailwind CSS</strong> и
        библиотеката <strong>face-api.js</strong>, базирана на TensorFlow.js.
      </p>
      <p className="text-sm text-slate-600 leading-relaxed">
        <strong>Поверителност:</strong> Видеопотокът от камерата и качените снимки се обработват единствено локално
        на вашето устройство и не се изпращат към външни сървъри.
      </p>
    </article>
  );
}
