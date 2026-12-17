import { useState } from "react";
import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import Hero from "./components/layout/Hero.jsx";
import ModeSwitcher from "./components/layout/ModeSwitcher.jsx";
import ErrorAlert from "./components/ui/ErrorAlert.jsx";
import WebcamPanel from "./components/webcam/WebcamPanel.jsx";
import PhotoPanel from "./components/photo/PhotoPanel.jsx";
import ResultsPanel from "./components/results/ResultsPanel.jsx";
import SupportedEmotions from "./components/info/SupportedEmotions.jsx";
import AboutSection from "./components/info/AboutSection.jsx";
import HowItWorksSection from "./components/info/HowItWorksSection.jsx";

const PAGE_WIDTH = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8";

// Резултатът на всеки режим е { label, expressions }.
const WEBCAM_IDLE = { label: "В готовност", expressions: null };
const PHOTO_IDLE = { label: "Очаква се снимка", expressions: null };

export default function App() {
  const [mode, setMode] = useState("webcam"); // "webcam" | "photo"
  const [error, setError] = useState("");
  const [webcamResult, setWebcamResult] = useState(WEBCAM_IDLE);
  const [photoResult, setPhotoResult] = useState(PHOTO_IDLE);

  const handleModeChange = (nextMode) => {
    setError("");
    setMode(nextMode);
  };

  const result = mode === "webcam" ? webcamResult : photoResult;

  return (
    <>
      <Header pageWidth={PAGE_WIDTH} />

      <main className="flex-1">
        <section id="nachalo" className={`${PAGE_WIDTH} py-8 sm:py-10`}>
          <Hero />
          <ModeSwitcher mode={mode} onChange={handleModeChange} />
          <ErrorAlert message={error} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-sm p-5">
              <WebcamPanel active={mode === "webcam"} onResult={setWebcamResult} onError={setError} />
              <PhotoPanel active={mode === "photo"} onResult={setPhotoResult} onError={setError} />
            </div>

            <ResultsPanel result={result} />
          </div>
        </section>

        <section className={`${PAGE_WIDTH} py-6`}>
          <SupportedEmotions />
        </section>

        <section className={`${PAGE_WIDTH} py-6 pb-12`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AboutSection />
            <HowItWorksSection />
          </div>
        </section>
      </main>

      <Footer pageWidth={PAGE_WIDTH} />
    </>
  );
}
