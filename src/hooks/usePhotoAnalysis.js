import { useCallback, useEffect, useRef, useState } from "react";
import { loadModels, detectFromImage, resizeResults } from "../services/faceApi.js";
import { clearCanvas, drawFaceOverlay } from "../utils/drawOverlay.js";
import { isAllowedImage, loadImage } from "../utils/imageFile.js";

const IDLE_STATUS = { text: "Не е избрана снимка", tone: "idle" };
const IDLE_RESULT = { label: "Очаква се снимка", expressions: null };

/**
 * Управлява качена снимка: валидиране, показване и анализ на лицевото изражение.
 *
 * @param {object} options
 * @param {(result: {label: string, expressions: object|null}) => void} options.onResult
 * @param {(message: string) => void} options.onError
 */
export default function usePhotoAnalysis({ onResult, onError }) {
  const inputRef = useRef(null);
  const canvasRef = useRef(null);
  const urlRef = useRef(null);
  const jobRef = useRef(0); // номер на последния анализ, за да игнорираме остарели резултати

  const onResultRef = useRef(onResult);
  const onErrorRef = useRef(onError);
  onResultRef.current = onResult;
  onErrorRef.current = onError;

  const [photoUrl, setPhotoUrl] = useState(null);
  const [status, setStatus] = useState(IDLE_STATUS);
  const [noFace, setNoFace] = useState(false);
  const [isBusy, setIsBusy] = useState(false);

  const revokeUrl = useCallback(() => {
    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current);
      urlRef.current = null;
    }
  }, []);

  const clear = useCallback(() => {
    jobRef.current += 1;
    revokeUrl();

    if (inputRef.current) {
      inputRef.current.value = "";
    }
    clearCanvas(canvasRef.current);

    setPhotoUrl(null);
    setNoFace(false);
    setIsBusy(false);
    setStatus(IDLE_STATUS);
    onResultRef.current(IDLE_RESULT);
  }, [revokeUrl]);

  const selectFile = useCallback(
    async (file) => {
      onErrorRef.current("");
      setNoFace(false);

      if (!isAllowedImage(file)) {
        onErrorRef.current("Неподдържан формат на файла. Моля, изберете снимка във формат JPG, PNG или WebP.");
        return;
      }

      revokeUrl();
      jobRef.current += 1;
      const job = jobRef.current;

      const url = URL.createObjectURL(file);
      urlRef.current = url;

      setPhotoUrl(url);
      setIsBusy(true);
      setStatus({ text: "Зареждане на снимката...", tone: "loading" });
      onResultRef.current({ label: "Подготовка за анализ...", expressions: null });
      clearCanvas(canvasRef.current);

      try {
        const image = await loadImage(url);
        if (job !== jobRef.current) return;

        setStatus({ text: "Зареждане на моделите...", tone: "loading" });
        onResultRef.current({ label: "Анализиране на снимката...", expressions: null });
        await loadModels();
        if (job !== jobRef.current) return;

        const detection = await detectFromImage(image);
        if (job !== jobRef.current) return;

        const canvas = canvasRef.current;
        const dimensions = { width: image.naturalWidth, height: image.naturalHeight };
        canvas.width = dimensions.width;
        canvas.height = dimensions.height;
        clearCanvas(canvas);

        if (!detection) {
          setNoFace(true);
          setStatus({ text: "Не е открито лице", tone: "warning" });
          onResultRef.current({ label: "Не е открито лице", expressions: null });
          return;
        }

        drawFaceOverlay(canvas, resizeResults(detection, dimensions));
        setStatus({ text: "Анализът е завършен", tone: "active" });
        onResultRef.current({ label: "Открито лице", expressions: detection.expressions });
      } catch (error) {
        if (job !== jobRef.current) return;

        clear();
        onErrorRef.current(error.message || "Неуспешен анализ на избраната снимка.");
        setStatus({ text: "Грешка при анализа", tone: "error" });
        onResultRef.current({ label: "Грешка", expressions: null });
      } finally {
        if (job === jobRef.current) {
          setIsBusy(false);
        }
      }
    },
    [clear, revokeUrl]
  );

  const openFileDialog = useCallback(() => {
    inputRef.current?.click();
  }, []);

  // Освобождава обектния URL и прекратява текущия анализ при демонтиране.
  useEffect(() => {
    return () => {
      jobRef.current += 1;
      revokeUrl();
    };
  }, [revokeUrl]);

  return { inputRef, canvasRef, photoUrl, status, noFace, isBusy, selectFile, openFileDialog, clear };
}
