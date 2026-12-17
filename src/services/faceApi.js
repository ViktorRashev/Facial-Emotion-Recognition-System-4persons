// Обвивка около face-api.js (глобалният обект `window.faceapi`).
// Всички останали файлове използват само функциите оттук.

const MODEL_PATH = `${import.meta.env.BASE_URL}models`;

const VIDEO_OPTIONS = { inputSize: 320, scoreThreshold: 0.45 };
const PHOTO_OPTIONS = { inputSize: 416, scoreThreshold: 0.4 };

let modelsPromise = null;

function getFaceApi() {
  if (!window.faceapi) {
    throw new Error(
      "Библиотеката face-api.js не е заредена. Проверете дали файлът public/vendor/face-api.min.js съществува."
    );
  }
  return window.faceapi;
}

/**
 * Зарежда моделите еднократно. Повторни и паралелни извиквания споделят един Promise.
 */
export function loadModels() {
  const faceapi = getFaceApi();

  if (!modelsPromise) {
    modelsPromise = Promise.all([
      faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_PATH),
      faceapi.nets.faceLandmark68TinyNet.loadFromUri(MODEL_PATH),
      faceapi.nets.faceExpressionNet.loadFromUri(MODEL_PATH)
    ]).catch((error) => {
      modelsPromise = null;
      console.error("Грешка при зареждане на face-api.js моделите:", error);
      throw new Error(
        "Неуспешно зареждане на моделите от папка public/models. Проверете дали всички JSON и shard файлове са налични и дали приложението е стартирано през localhost или HTTPS. Подробности има в конзолата на браузъра."
      );
    });
  }

  return modelsPromise;
}

async function detect(input, { inputSize, scoreThreshold }) {
  const faceapi = getFaceApi();
  return faceapi
    .detectSingleFace(input, new faceapi.TinyFaceDetectorOptions({ inputSize, scoreThreshold }))
    .withFaceLandmarks(true)
    .withFaceExpressions();
}

/** Анализира кадър от <video>. */
export function detectFromVideo(video) {
  return detect(video, VIDEO_OPTIONS);
}

/** Анализира качена снимка (<img> или друг поддържан елемент). */
export function detectFromImage(image) {
  return detect(image, PHOTO_OPTIONS);
}

/** Мащабира резултата до размерите на canvas. */
export function resizeResults(detection, dimensions) {
  return getFaceApi().resizeResults(detection, dimensions);
}
