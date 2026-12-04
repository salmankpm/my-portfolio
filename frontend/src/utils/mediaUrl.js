const ASSETS_BASE = import.meta.env.VITE_ASSETS_URL || '';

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
