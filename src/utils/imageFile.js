export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

/**
 * Проверява дали файлът е снимка в поддържан формат.
 * @param {{ type?: string } | null | undefined} file
 */
export function isAllowedImage(file) {
  return Boolean(file) && ALLOWED_IMAGE_TYPES.includes(file.type);
}

/**
 * Зарежда изображение от URL и връща готов <img> елемент.
 * @param {string} url
 * @returns {Promise<HTMLImageElement>}
 */
export function loadImage(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Файлът не може да бъде зареден като изображение."));
    image.src = url;
  });
}
