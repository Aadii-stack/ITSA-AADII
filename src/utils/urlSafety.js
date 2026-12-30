const ALLOWED_PROTOCOLS = new Set(['https:', 'http:', 'mailto:']);

const GENERIC_PROFILE_ROOTS = new Set([
  'https://linkedin.com',
  'https://www.linkedin.com',
  'http://linkedin.com',
  'http://www.linkedin.com',
  'https://github.com',
  'https://www.github.com',
  'http://github.com',
  'http://www.github.com',
  'https://github.com/unknown-here-now',
]);

function hasControlChars(value) {
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code <= 0x1f || code === 0x7f) return true;
  }
  return false;
}

/**
 * Returns a safe href string for anchors, or null when the input uses a
 * dangerous or malformed scheme (e.g. javascript:, data:, vbscript:, //evil).
 */
export function safeExternalHref(rawUrl) {
  if (typeof rawUrl !== 'string') return null;

  const trimmed = rawUrl.trim();
  if (!trimmed || hasControlChars(trimmed)) return null;

  // Allow single-slash internal paths, reject protocol-relative (//host) or /\host
  if (trimmed.startsWith('/')) {
    if (trimmed.startsWith('//') || trimmed.startsWith('/\\')) return null;
    return trimmed;
  }

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) return null;

  return parsed.href;
}

/**
 * Validates that a social profile URL is safe (http/https) and points to an
 * actual profile rather than a bare domain or placeholder handle.
 */
export function isMeaningfulProfileUrl(rawUrl) {
  const safeHref = safeExternalHref(rawUrl);
  if (!safeHref) return null;

  let parsed;
  try {
    parsed = new URL(safeHref);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;

  const normalized = safeHref.replace(/\/+$/, '').toLowerCase();
  if (GENERIC_PROFILE_ROOTS.has(normalized)) return null;

  return safeHref;
}
