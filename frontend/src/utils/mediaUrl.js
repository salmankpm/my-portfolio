const PRODUCTION_ASSETS_URL = 'https://portfoliobackend-blond.vercel.app';

function resolveAssetsBaseUrl() {
  const configuredAssets = (import.meta.env.VITE_ASSETS_URL || '').trim().replace(/\/+$/, '');
  const configuredApi = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');
  const isLocalHost =
    typeof window !== 'undefined' &&
    ['localhost', '127.0.0.1'].includes(window.location.hostname);

  if (configuredAssets) {
    if (!isLocalHost && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i.test(configuredAssets)) {
      return PRODUCTION_ASSETS_URL;
    }
    return configuredAssets;
  }

  if (configuredApi && (isLocalHost || !/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i.test(configuredApi))) {
    return configuredApi.replace(/\/api$/i, '');
  }

  return import.meta.env.PROD || !isLocalHost ? PRODUCTION_ASSETS_URL : '';
}

const ASSETS_BASE = resolveAssetsBaseUrl();

export function resolveMediaUrl(url) {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url;
  }
  if (url.startsWith('/uploads')) {
    return `${ASSETS_BASE}${url}`;
  }
  return url;
}
