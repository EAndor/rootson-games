// RootsON Games — API (Cloudflare Pages Function + D1). Same routes as before:
//   GET  /api/games, /api/games/:slug, /api/stats, /api/reviews, /api/health
//   POST /api/reviews
//   POST /api/admin/login · GET /api/admin/reviews · PATCH|DELETE /api/admin/reviews/:id
import GAMES from '../../data/games.json';

const TARGETS = new Set(['general', ...GAMES.map((g) => g.slug)]);
const CATEGORIES = new Set(['bug', 'like', 'suggestion']);
const enc = new TextEncoder();

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  });

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const sha256 = async (s) => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));

async function safeEqual(a, b) {
  const [x, y] = await Promise.all([sha256(String(a)), sha256(String(b))]);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return diff === 0;
}

/* ---- stateless admin token: "<expiry>.<hmac>" ---- */
async function hmac(env, text) {
  const key = await crypto.subtle.importKey('raw', enc.encode('rootson-admin:' + env.ADMIN_PASSWORD), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, enc.encode(text)));
}
async function makeToken(env) {
  const exp = String(Date.now() + 12 * 3600 * 1000);
  return `${exp}.${await hmac(env, exp)}`;
}
async function isAdmin(request, env) {
  if (!env.ADMIN_PASSWORD) return false;
  const token = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  const [exp, sig] = token.split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEqual(sig, await hmac(env, exp));
}

/* ---- tiny rate limiter stored in D1 ---- */
async function hit(db, key, windowMs, max) {
  const now = Date.now();
  const row = await db.prepare('SELECT count, reset_at FROM rate_limits WHERE key = ?1').bind(key).first();
  if (!row || row.reset_at < now) {
    if (Math.random() < 0.05) await db.prepare('DELETE FROM rate_limits WHERE reset_at < ?1').bind(now).run();
    await db.prepare('INSERT OR REPLACE INTO rate_limits (key, count, reset_at) VALUES (?1, 1, ?2)').bind(key, now + windowMs).run();
    return { ok: true };
  }
  if (row.count >= max) return { ok: false, retry: Math.ceil((row.reset_at - now) / 1000) };
  await db.prepare('UPDATE rate_limits SET count = count + 1 WHERE key = ?1').bind(key).run();
  return { ok: true };
}
const clientKey = async (request) => (await sha256(request.headers.get('cf-connecting-ip') || 'local')).slice(0, 24);

/* ---- games ---- */
function statsFrom(rows) {
  const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let count = 0, sum = 0;
  for (const r of rows) { distribution[r.rating] += r.n; count += r.n; sum += r.rating * r.n; }
  return { count, avg: count ? Math.round((sum / count) * 100) / 100 : 0, distribution };
}
async function allStats(db) {
  const { results } = await db.prepare('SELECT game_slug, rating, COUNT(*) AS n FROM reviews WHERE hidden = 0 GROUP BY game_slug, rating').all();
  const by = {};
  for (const r of results) (by[r.game_slug] ||= []).push(r);
  return by;
}
function shapeGame(g, statRows) {
  const playUrl = g.playUrl || null;
  return {
    slug: g.slug, name: g.name, icon: g.icon, banner: g.banner, theme: g.theme, genres: g.genres, ageRating: g.ageRating,
    playUrl,
    playKind: playUrl ? (playUrl.startsWith('/') ? 'embedded' : 'external') : null,
    trailer: g.trailer || null,
    trailerPoster: g.trailerPoster || null,
    screenshots: g.screenshots,
    en: g.en, ro: g.ro,
    stats: statsFrom(statRows || []),
  };
}

const PUBLIC_COLS = 'id, game_slug, author_name, rating, category, message, created_at';

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '');
  const method = request.method;
  const db = env.DB;
  if (!db) return json({ error: 'database_not_configured' }, 500);
  let m;

  try {
    if (path === '/api/health') return json({ ok: true });

    /* ---------- public ---------- */
    if (method === 'GET' && path === '/api/games') {
      const by = await allStats(db);
      return json(GAMES.map((g) => shapeGame(g, by[g.slug])));
    }
    if (method === 'GET' && (m = path.match(/^\/api\/games\/([a-z0-9-]+)$/))) {
      const g = GAMES.find((x) => x.slug === m[1]);
      if (!g) return json({ error: 'not_found' }, 404);
      const by = await allStats(db);
      return json(shapeGame(g, by[g.slug]));
    }
    if (method === 'GET' && path === '/api/stats') {
      const t = await db.prepare('SELECT COUNT(*) AS c, ROUND(AVG(rating), 2) AS a FROM reviews WHERE hidden = 0').first();
      return json({ games: GAMES.length, reviews: t.c, avg: t.a || 0 });
    }
    if (method === 'GET' && path === '/api/reviews') {
      const game = url.searchParams.get('game') || null;
      if (game && !TARGETS.has(game)) return json({ error: 'bad_game' }, 400);
      const limit = Math.min(Math.max(parseInt(url.searchParams.get('limit'), 10) || 10, 1), 50);
      const offset = Math.max(parseInt(url.searchParams.get('offset'), 10) || 0, 0);
      const [list, total] = await Promise.all([
        db.prepare(`SELECT ${PUBLIC_COLS} FROM reviews WHERE hidden = 0 AND (?1 IS NULL OR game_slug = ?1) ORDER BY created_at DESC, id DESC LIMIT ?2 OFFSET ?3`).bind(game, limit, offset).all(),
        db.prepare('SELECT COUNT(*) AS n FROM reviews WHERE hidden = 0 AND (?1 IS NULL OR game_slug = ?1)').bind(game).first(),
      ]);
      return json({ items: list.results, total: total.n });
    }
    if (method === 'POST' && path === '/api/reviews') {
      if (Number(request.headers.get('content-length') || 0) > 20000) return json({ error: 'too_large' }, 413);
      let b;
      try { b = await request.json(); } catch { return json({ error: 'bad_json' }, 400); }
      b = b && typeof b === 'object' ? b : {};
      if (b.website) return json({ ok: true }, 201); // honeypot

      const game_slug = String(b.game || '');
      const rating = Number(b.rating);
      const category = String(b.category || '');
      const message = String(b.message || '').trim();
      const author_name = String(b.name || '').trim().slice(0, 40) || null;
      const fields = {};
      if (!TARGETS.has(game_slug)) fields.game = 'invalid';
      if (!Number.isInteger(rating) || rating < 1 || rating > 5) fields.rating = 'invalid';
      if (!CATEGORIES.has(category)) fields.category = 'invalid';
      if (message.length < 3) fields.message = 'too_short';
      if (message.length > 1000) fields.message = 'too_long';
      if (Object.keys(fields).length) return json({ error: 'validation', fields }, 400);

      const rl = await hit(db, 'post:' + (await clientKey(request)), 10 * 60 * 1000, 6);
      if (!rl.ok) return json({ error: 'too_many_requests' }, 429, { 'retry-after': String(rl.retry) });

      const created_at = new Date().toISOString();
      const res = await db.prepare('INSERT INTO reviews (game_slug, author_name, rating, category, message, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6)')
        .bind(game_slug, author_name, rating, category, message, created_at).run();
      return json({ ok: true, review: { id: res.meta.last_row_id, game_slug, author_name, rating, category, message, created_at } }, 201);
    }

    /* ---------- admin ---------- */
    if (method === 'POST' && path === '/api/admin/login') {
      if (!env.ADMIN_PASSWORD) return json({ error: 'admin_not_configured' }, 503);
      const rl = await hit(db, 'login:' + (await clientKey(request)), 15 * 60 * 1000, 10);
      if (!rl.ok) return json({ error: 'too_many_requests' }, 429, { 'retry-after': String(rl.retry) });
      let b = {};
      try { b = await request.json(); } catch { /* empty */ }
      if (!(await safeEqual(String((b && b.password) || ''), env.ADMIN_PASSWORD))) return json({ error: 'wrong_password' }, 401);
      return json({ token: await makeToken(env) });
    }
    if (path.startsWith('/api/admin/')) {
      if (!(await isAdmin(request, env))) return json({ error: 'unauthorized' }, 401);
      if (method === 'GET' && path === '/api/admin/reviews') {
        const { results } = await db.prepare('SELECT * FROM reviews ORDER BY created_at DESC, id DESC LIMIT 500').all();
        return json({ items: results });
      }
      if ((m = path.match(/^\/api\/admin\/reviews\/(\d+)$/))) {
        const id = Number(m[1]);
        if (method === 'PATCH') {
          let b = {};
          try { b = await request.json(); } catch { /* empty */ }
          const r = await db.prepare('UPDATE reviews SET hidden = ?1 WHERE id = ?2').bind(b && b.hidden ? 1 : 0, id).run();
          return r.meta.changes ? json({ ok: true }) : json({ error: 'not_found' }, 404);
        }
        if (method === 'DELETE') {
          await db.prepare('DELETE FROM reviews WHERE id = ?1').bind(id).run();
          return json({ ok: true });
        }
      }
    }
    return json({ error: 'not_found' }, 404);
  } catch (err) {
    console.error('api error', err && err.stack || err);
    return json({ error: 'server_error' }, 500);
  }
}
