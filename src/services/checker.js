import Check from '../models/Check.js';

const TIMEOUT_MS = 10000;

export async function checkSite(site) {
  const started = Date.now();
  let result;

  try {
    const response = await fetch(site.url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    result = { ok: response.ok, statusCode: response.status, error: null };
  } catch (err) {
    result = {
      ok: false,
      statusCode: null,
      error: err.name === 'TimeoutError' ? 'Timed out after 10 seconds' : err.message,
    };
  }

  return Check.create({
    site: site._id,
    ...result,
    responseTimeMs: Date.now() - started,
  });
}