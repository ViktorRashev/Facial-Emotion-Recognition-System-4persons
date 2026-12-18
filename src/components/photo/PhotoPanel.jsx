import usePhotoAnalysis from "../../hooks/usePhotoAnalysis.js";
import { ALLOWED_IMAGE_TYPES } from "../../utils/imageFile.js";
import Button from "../ui/Button.jsx";
import StatusBadge from "../ui/StatusBadge.jsx";
import PhotoDropzone from "./PhotoDropzone.jsx";

/**
 * Панел „Качване на снимка“. Остава монтиран и в режим „Уеб камера“ (само скрит),
 * така че избраната снимка не се губи при превключване.
 */
export default function PhotoPanel({ active, onResult, onError }) {
  const { inputRef, canvasRef, photoUrl, status, noFace, isBusy, selectFile, openFileDialog, clear } =
    usePhotoAnalysis({ onResult, onError });

  const handleInputChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      selectFile(file);
    }
  };

  return (
    <div className={active ? "" : "hidden"}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h2 className="text-lg font-semibold text-slate-900">Анализ на качена снимка</h2>
        <StatusBadge text={status.text} tone={status.tone} />
      </div>

      <PhotoDropzone
        photoUrl={photoUrl}
        canvasRef={canvasRef}
        onFileDropped={selectFile}
        onBrowse={openFileDialog}
      />

      <input
        ref={inputRef}
        type="file"
        accept={ALLOWED_IMAGE_TYPES.join(",")}
        className="hidden"
        onChange={handleInputChange}
      />

      {noFace && (
        <div className="mt-3 rounded-lg bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-sm text-amber-900">
          Не е открито лице на снимката. Моля, изберете друга снимка с ясно видимо лице.
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button icon="upload" onClick={openFileDialog} disabled={isBusy}>
          Избери снимка
        </Button>
        <Button variant="secondary" onClick={clear} disabled={!photoUrl}>
          Изчисти снимката
        </Button>
      </div>
    </div>
  );
}
