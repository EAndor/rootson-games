// Verifică tokenul JWT pus de Cloudflare Access (header Cf-Access-Jwt-Assertion).
// Se activează doar dacă ACCESS_TEAM_DOMAIN și ACCESS_AUD sunt setate ca variabile.
const b64 = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(s.length / 4) * 4, '=')), (c) => c.charCodeAt(0));
const dec = new TextDecoder();
let jwksCache = { at: 0, team: '', keys: null };

async function getKeys(team, fetchImpl) {
  if (jwksCache.keys && jwksCache.team === team && Date.now() - jwksCache.at < 3600e3) return jwksCache.keys;
  const res = await fetchImpl(`https://${team}/cdn-cgi/access/certs`);
  if (!res.ok) throw new Error('jwks_fetch_failed');
  const { keys } = await res.json();
  jwksCache = { at: Date.now(), team, keys };
  return keys;
}

export const accessEnabled = (env) => Boolean(env.ACCESS_TEAM_DOMAIN && env.ACCESS_AUD);

export async function verifyAccess(request, env, fetchImpl = fetch) {
  const jwt = request.headers.get('cf-access-jwt-assertion');
  if (!jwt) return false;
  const parts = jwt.split('.');
  if (parts.length !== 3) return false;
  try {
    const team = String(env.ACCESS_TEAM_DOMAIN).replace(/^https?:\/\//, '').replace(/\/+$/, '');
    const header = JSON.parse(dec.decode(b64(parts[0])));
    const payload = JSON.parse(dec.decode(b64(parts[1])));
    if (header.alg !== 'RS256') return false;
    if (payload.iss !== `https://${team}`) return false;
    const aud = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
    if (!aud.includes(env.ACCESS_AUD)) return false;
    if (!payload.exp || payload.exp * 1000 < Date.now()) return false;
    if (payload.nbf && payload.nbf * 1000 > Date.now() + 60e3) return false;
    const jwk = (await getKeys(team, fetchImpl)).find((k) => k.kid === header.kid);
    if (!jwk) return false;
    const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64(parts[2]), new TextEncoder().encode(parts[0] + '.' + parts[1]));
    return ok ? { email: payload.email || null } : false;
  } catch {
    return false;
  }
}
