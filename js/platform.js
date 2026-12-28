export const BLUEFY_URL = 'https://apps.apple.com/app/bluefy-web-ble-browser/id1492822055';

export function isIOS() {
  const ua = navigator.userAgent || '';
  // iPadOS se identifica como Mac de escritorio; solo lo delata la pantalla táctil.
  return (
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

export function detectPlatform() {
  if (isIOS()) return 'ios';
  if (/Android/i.test(navigator.userAgent || '')) return 'android';
  return 'other';
}

/** En PC se muestran todos los pasos: ahí el QR se escanea con cualquier teléfono. */
export function showPlatformSteps(root = document) {
  const platform = detectPlatform();
  root.querySelectorAll('[data-platform]').forEach((el) => {
    el.hidden = platform !== 'other' && el.dataset.platform !== platform;
  });
}
