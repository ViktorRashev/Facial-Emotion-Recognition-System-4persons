import { useCallback, useEffect, useRef, useState } from "react";
import { loadModels, detectFromVideo, resizeResults } from "../services/faceApi.js";
import { clearCanvas, drawFaceOverlay } from "../utils/drawOverlay.js";
import { mapCameraOrModelError } from "../utils/errors.js";
import { waitForVideoMetadata } from "../utils/waitForVideoMetadata.js";

const DETECTION_INTERVAL_MS = 180;

const CAMERA_CONSTRAINTS = {
  video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
  audio: false
};

const IDLE_STATUS = { text: "Камерата е изключена", tone: "idle" };
const IDLE_RESULT = { label: "В готовност", expressions: null };

/**
 * Управлява уеб камерата: стартиране, спиране и цикъл за разпознаване.
 *
 * @param {object} options
 * @param {boolean} options.active  дали режимът „Уеб камера“ е избран (при false камерата се спира)
 * @param {(result: {label: string, expressions: object|null}) => void} options.onResult
 * @param {(message: string) => void} options.onError
 */
export default function useWebcam({ active, onResult, onError }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const timerRef = useRef(null);
  const runningRef = useRef(false);
  const startingRef = useRef(false);
  const mountedRef = useRef(true);

  // Винаги най-новите стойности, без да пресъздаваме функциите по-долу.
  const activeRef = useRef(active);
  const onResultRef = useRef(onResult);
  const onErrorRef = useRef(onError);
  activeRef.current = active;
  onResultRef.current = onResult;
  onErrorRef.current = onError;

  const [status, setStatus] = useState(IDLE_STATUS);
  const [isActive, setIsActive] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [noFace, setNoFace] = useState(false);

  // Освобождава хардуера и таймера (без да променя интерфейса).
  const release = useCallback(() => {
    runningRef.current = false;

    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    const video = videoRef.current;
    if (video) {
      video.pause();
      video.srcObject = null;
    }
  }, []);

  const stop = useCallback(() => {
    release();
    clearCanvas(canvasRef.current);

    if (mountedRef.current) {
      setIsActive(false);
      setNoFace(false);
      setStatus(IDLE_STATUS);
      onResultRef.current(IDLE_RESULT);
    }
  }, [release]);

  const detectFrame = useCallback(async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas || video.readyState < 2 || video.videoWidth === 0 || video.videoHeight === 0) {
      return;
    }

    const detection = await detectFromVideo(video);

    // Камерата може да е спряна, докато е чакан резултатът.
    if (!runningRef.current) {
      return;
    }

    const dimensions = { width: video.videoWidth, height: video.videoHeight };
    canvas.width = dimensions.width;
    canvas.height = dimensions.height;
    clearCanvas(canvas);

    if (!detection) {
      setNoFace(true);
      onResultRef.current({ label: "Не е открито лице", expressions: null });
      return;
    }

    setNoFace(false);
    drawFaceOverlay(canvas, resizeResults(detection, dimensions));
    onResultRef.current({ label: "Открито лице", expressions: detection.expressions });
  }, []);

  // Цикъл без наслагване на заявки: следващият кадър се планира след края на предишния.
  const startLoop = useCallback(() => {
    const tick = async () => {
      if (!runningRef.current) {
        return;
      }

      try {
        await detectFrame();
      } catch {
        stop();
        onErrorRef.current("Възникна грешка по време на анализа на видеопотока.");
        return;
      }

      if (runningRef.current) {
        timerRef.current = setTimeout(tick, DETECTION_INTERVAL_MS);
      }
    };

    tick();
  }, [detectFrame, stop]);

  const start = useCallback(async () => {
    if (runningRef.current || startingRef.current) {
      return;
    }

    startingRef.current = true;
    setIsStarting(true);
    setNoFace(false);
    onErrorRef.current("");

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error(
          "Браузърът не поддържа достъп до уеб камера или страницата не се отваря през защитен адрес (localhost или HTTPS)."
        );
      }

      setStatus({ text: "Зареждане на моделите...", tone: "loading" });
      onResultRef.current({ label: "Зареждане на моделите...", expressions: null });
      await loadModels();

      // Ако режимът е сменен, докато моделите се зареждат, не искаме достъп до камерата.
      if (!activeRef.current || !mountedRef.current) {
        return;
      }

      setStatus({ text: "Свързване с камерата...", tone: "loading" });
      const stream = await navigator.mediaDevices.getUserMedia(CAMERA_CONSTRAINTS);

      // Ако потребителят е сменил режима по време на заявката, освобождаваме потока.
      if (!activeRef.current || !mountedRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      streamRef.current = stream;
      const video = videoRef.current;
      video.srcObject = stream;

      await waitForVideoMetadata(video);
      await video.play();

      runningRef.current = true;
      setIsActive(true);
      setStatus({ text: "Камерата е активна", tone: "active" });
      onResultRef.current({ label: "Търсене на лице...", expressions: null });

      startLoop();
    } catch (error) {
      stop();
      onErrorRef.current(mapCameraOrModelError(error));
      if (mountedRef.current) {
        setStatus({ text: "Грешка при стартиране", tone: "error" });
        onResultRef.current({ label: "Грешка", expressions: null });
      }
    } finally {
      startingRef.current = false;
      if (mountedRef.current) {
        setIsStarting(false);
      }
    }
  }, [startLoop, stop]);

  // Спира камерата, когато потребителят премине в друг режим.
  useEffect(() => {
    if (!active) {
      stop();
    }
  }, [active, stop]);

  // Освобождава камерата при затваряне на страницата и при демонтиране на компонента.
  useEffect(() => {
    mountedRef.current = true;
    window.addEventListener("beforeunload", release);

    return () => {
      mountedRef.current = false;
      window.removeEventListener("beforeunload", release);
      release();
    };
  }, [release]);

  return { videoRef, canvasRef, status, isActive, isStarting, noFace, start, stop };
}
