/**
 * Преобразува системните грешки при достъп до камера и модели в ясни съобщения на български.
 * @param {Error} error
 * @returns {string}
 */
export function mapCameraOrModelError(error) {
  const name = error?.name || "";

  if (name === "NotAllowedError" || name === "PermissionDeniedError") {
    return "Достъпът до камерата беше отказан. Моля, разрешете достъп до камерата в настройките на браузъра и опитайте отново.";
  }
  if (name === "NotFoundError" || name === "DevicesNotFoundError") {
    return "Не е открита уеб камера на това устройство. Можете да използвате режима „Качване на снимка“.";
  }
  if (name === "NotReadableError" || name === "TrackStartError") {
    return "Камерата в момента се използва от друго приложение или не може да бъде достъпена.";
  }
  if (name === "OverconstrainedError") {
    return "Свързаната камера не поддържа избраните видео параметри.";
  }

  return error?.message || "Възникна неочаквана грешка при работа с камерата или моделите.";
}
