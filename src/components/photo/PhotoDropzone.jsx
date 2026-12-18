import { useState } from "react";
import Icon from "../ui/Icon.jsx";

/**
 * Зона за снимка: клик за избор, влачене на файл и показване на снимката с наслагване.
 */
export default function PhotoDropzone({ photoUrl, canvasRef, onFileDropped, onBrowse }) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer?.files?.[0];
    if (file) {
      onFileDropped(file);
    }
  };

  const borderClass = isDragging
    ? "border-blue-500 bg-blue-50/40"
    : "border-slate-300 hover:border-blue-400";

  return (
    <div
      className={`relative w-full aspect-video bg-slate-100 rounded-lg border-2 border-dashed ${borderClass} transition-colors overflow-hidden flex items-center justify-center cursor-pointer`}
      onClick={() => {
        if (!photoUrl) onBrowse();
      }}
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      {photoUrl && (
        <img
          src={photoUrl}
          alt="Качена снимка за анализ на лицево изражение"
          className="w-full h-full object-contain"
        />
      )}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 w-full h-full object-contain pointer-events-none ${photoUrl ? "" : "hidden"}`}
      />

      {!photoUrl && (
        <div className="text-center px-6 py-8">
          <div className="mx-auto w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 mb-3">
            <Icon name="upload" className="w-6 h-6" />
          </div>
          <p className="text-sm font-medium text-slate-700">Натиснете тук или плъзнете снимка</p>
          <p className="text-xs text-slate-500 mt-1">
            Поддържани формати: JPG, PNG, WebP. Препоръчително е лицето да бъде ясно осветено и обърнато напред.
          </p>
        </div>
      )}
    </div>
  );
}
