export const normalizeUrl = (url: string): string => {
  let normalized = url.trim().toLowerCase();
  if (!normalized.startsWith('http://') && !normalized.startsWith('https://')) {
    normalized = `https://${normalized}`;
  }
  return normalized;
};

export const extractDomain = (url: string): string => {
  try {
    const parsed = new URL(normalizeUrl(url));
    return parsed.hostname.replace('www.', '');
  } catch {
    return url;
  }
};
