// RootsON Games — API (Cloudflare Pages Function + D1). Same routes as before:
//   GET  /api/games, /api/games/:slug, /api/stats, /api/reviews, /api/health
//   POST /api/reviews
//   POST /api/admin/login · GET /api/admin/reviews · PATCH|DELETE /api/admin/reviews/:id
//   POST /api/track (jocuri) · POST /api/pageview (site) · GET /api/admin/analytics · GET /api/admin/status
import GAMES from '../../data/games.json';
import { accessEnabled, verifyAccess } from '../../lib/access.js';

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

async function authorizeAdmin(request, env) {
  if (accessEnabled(env)) {
    const access = await verifyAccess(request, env);
    return access ? { ok: true, mode: 'access', email: access.email || null } : { ok: false, status: 403, error: 'access_required' };
  }
  if (!env.ADMIN_PASSWORD) {
    return { ok: false, status: 503, error: 'admin_not_configured' };
  }
  return (await isAdmin(request, env))
    ? { ok: true, mode: 'password', email: null }
    : { ok: false, status: 401, error: 'unauthorized' };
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


/* ---- analytics helpers ---- */
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'POST, OPTIONS', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' };
const NAME_RE = /^[a-z][a-z0-9_]{0,23}$/;
const ID_RE = /^[A-Za-z0-9_-]{8,48}$/;
const BOT_RE = /bot|crawl|spider|headless|preview|facebookexternalhit|slurp/i;
const clip = (v, n) => (v == null || v === '' ? null : String(v).slice(0, n));
const num = (v) => { const n = Number(v); return Number.isFinite(n) ? Math.max(-1e12, Math.min(1e12, n)) : null; };
const country = (request) => clip(request.cf && request.cf.country, 2);

function sectionOf(path) {
  if (path === '/') return { section: 'home', game: null };
  if (path === '/games') return { section: 'games', game: null };
  let m = path.match(/^\/games\/([a-z0-9-]+)$/);
  if (m && GAMES.some((g) => g.slug === m[1])) return { section: 'game', game: m[1] };
  if (path === '/about') return { section: 'about', game: null };
  if (path === '/feedback') return { section: 'feedback', game: null };
  return { section: 'other', game: null };
}

const RANGES = { day: { n: 24, fmt: '%Y-%m-%d %H' }, week: { n: 7, fmt: '%Y-%m-%d' }, month: { n: 30, fmt: '%Y-%m-%d' }, year: { n: 12, fmt: '%Y-%m' } };
function rangeInfo(range, tzMin) {
  const cfg = RANGES[range] || RANGES.day;
  const tz = Math.max(-840, Math.min(840, Math.round(Number(tzMin) || 0))) * 60000;
  const now = Date.now() + tz;
  const pad = (x) => String(x).padStart(2, '0');
  const keys = [];
  let since;
  if (range === 'year') {
    const d = new Date(now);
    for (let i = cfg.n - 1; i >= 0; i--) { const x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - i, 1)); keys.push(`${x.getUTCFullYear()}-${pad(x.getUTCMonth() + 1)}`); if (i === cfg.n - 1) since = x.getTime() - tz; }
  } else {
    const step = range === 'day' || !RANGES[range] ? 3600e3 : 86400e3;
    const top = Math.floor(now / step) * step;
    for (let i = cfg.n - 1; i >= 0; i--) {
      const x = new Date(top - i * step);
      const day = `${x.getUTCFullYear()}-${pad(x.getUTCMonth() + 1)}-${pad(x.getUTCDate())}`;
      keys.push(step === 3600e3 ? `${day} ${pad(x.getUTCHours())}` : day);
      if (i === cfg.n - 1) since = x.getTime() - tz;
    }
  }
  return { fmt: cfg.fmt, tz, keys, since };
}
const fill = (keys, rows, cols) => keys.map((k) => { const r = rows.find((x) => x.b === k) || {}; const o = { key: k }; for (const c of cols) o[c] = r[c] || 0; return o; });
const countryRows = (rows) => rows.map((r) => ({ country: r.country || '??', n: r.n }));

const PUBLIC_COLS = 'id, game_slug, author_name, rating, category, message, created_at';

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '');
  const method = request.method;
  const db = env.DB;
  if (method === 'OPTIONS' && (path === '/api/track' || path === '/api/pageview')) return new Response(null, { status: 204, headers: CORS });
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

    /* ---------- analytics intake ---------- */
    if (method === 'POST' && path === '/api/pageview') {
      const origin = request.headers.get('origin');
      if (origin && new URL(origin).host !== url.host) return json({ error: 'forbidden' }, 403);
      if (BOT_RE.test(request.headers.get('user-agent') || '')) return json({ ok: true });
      let b;
      try { b = await request.json(); } catch { return json({ error: 'bad_json' }, 400); }
      const { section, game } = sectionOf(String((b && b.path) || ''));
      const kind = b && b.kind === 'play_click' ? 'play_click' : 'view';
      if (kind === 'play_click' && !game) return json({ error: 'bad_path' }, 400);
      const rl = await hit(db, 'pv:' + (await clientKey(request)), 10 * 60 * 1000, 150);
      if (!rl.ok) return json({ error: 'too_many_requests' }, 429);
      const day = new Date().toISOString().slice(0, 10);
      const visitor = (await sha256([request.headers.get('cf-connecting-ip') || 'local', request.headers.get('user-agent') || '', day, env.ADMIN_PASSWORD || 'rootson'].join('|'))).slice(0, 16);
      await db.prepare('INSERT INTO page_views (kind, section, game_slug, visitor, country, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6)')
        .bind(kind, section, game, visitor, country(request), Date.now()).run();
      return json({ ok: true }, 201);
    }
    if (method === 'POST' && path === '/api/track') {
      if (Number(request.headers.get('content-length') || 0) > 20000) return json({ error: 'too_large' }, 413, CORS);
      let b;
      try { b = JSON.parse(await request.text()); } catch { return json({ error: 'bad_json' }, 400, CORS); }
      b = b && typeof b === 'object' ? b : {};
      const game = GAMES.find((g) => g.slug === b.game);
      if (!game || !game.trackKey) return json({ error: 'unknown_game' }, 404, CORS);
      if (!(await safeEqual(String(b.key || ''), game.trackKey))) return json({ error: 'bad_key' }, 403, CORS);
      if (!ID_RE.test(String(b.player || '')) || !ID_RE.test(String(b.session || ''))) return json({ error: 'bad_ids' }, 400, CORS);
      const list = Array.isArray(b.events) ? b.events.slice(0, 25) : [];
      const rows = list.filter((e) => e && NAME_RE.test(String(e.n || '')));
      if (!rows.length) return json({ error: 'no_events' }, 400, CORS);
      const rl = await hit(db, 'tr:' + (await clientKey(request)), 60 * 1000, 40);
      if (!rl.ok) return json({ error: 'too_many_requests' }, 429, { ...CORS, 'retry-after': String(rl.retry) });
      const now = Date.now(), c = country(request);
      const stmt = db.prepare('INSERT INTO events (game_slug, player_id, session_id, name, label, item, value, country, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)');
      await db.batch(rows.map((e) => stmt.bind(game.slug, b.player, b.session, String(e.n), clip(e.l, 40), clip(e.i, 60), num(e.v), c, now)));
      return json({ ok: true, n: rows.length }, 201, CORS);
    }

    /* ---------- admin ---------- */
    /*let access = null;
    if (path.startsWith('/api/admin/') && accessEnabled(env)) {
      access = await verifyAccess(request, env);
      if (!access) return json({ error: 'access_required' }, 403);
    }
    if (method === 'POST' && path === '/api/admin/login') {
      if (!env.ADMIN_PASSWORD) return json({ error: 'admin_not_configured' }, 503);
      const rl = await hit(db, 'login:' + (await clientKey(request)), 15 * 60 * 1000, 10);
      if (!rl.ok) return json({ error: 'too_many_requests' }, 429, { 'retry-after': String(rl.retry) });
      let b = {};
      try { b = await request.json(); } catch { /* empty * / }
      if (!(await safeEqual(String((b && b.password) || ''), env.ADMIN_PASSWORD))) return json({ error: 'wrong_password' }, 401);
      return json({ token: await makeToken(env) });
    }
    if (path.startsWith('/api/admin/')) {
      if (!(await isAdmin(request, env))) return json({ error: 'unauthorized' }, 401);*/

        /* ---------- admin ---------- */
    let adminAuth = null;
    if (path.startsWith('/api/admin/') && path !== '/api/admin/login') {
      adminAuth = await authorizeAdmin(request, env);
      if (!adminAuth.ok) return json({ error: adminAuth.error }, adminAuth.status);
    }
    if (method === 'POST' && path === '/api/admin/login') {
      if (accessEnabled(env)) return json({ error: 'use_cloudflare_access' }, 400);
      if (!env.ADMIN_PASSWORD) return json({ error: 'admin_not_configured' }, 503);
      const rl = await hit(db, 'login:' + (await clientKey(request)), 15 * 60 * 1000, 10);
      if (!rl.ok) return json({ error: 'too_many_requests' }, 429, { 'retry-after': String(rl.retry) });
      let b = {};
      try { b = await request.json(); } catch { /* empty */ }
      if (!(await safeEqual(String((b && b.password) || ''), env.ADMIN_PASSWORD))) return json({ error: 'wrong_password' }, 401);
      return json({ token: await makeToken(env) });
    }
    if (path.startsWith('/api/admin/')) {

    

    

      if (method === 'GET' && path === '/api/admin/status') {
        const [ev, pv] = await Promise.all([db.prepare('SELECT COUNT(*) AS n FROM events').first(), db.prepare('SELECT COUNT(*) AS n FROM page_views').first()]);
        return json({
          access: accessEnabled(env), accessEmail: adminAuth && adminAuth.email || null,
          games: GAMES.map((g) => ({ slug: g.slug, name: g.name, trackKey: g.trackKey || null, playUrl: g.playUrl || null })),
          totals: { events: ev.n, pageViews: pv.n },
        });
      }
      if (method === 'GET' && path === '/api/admin/analytics') {
        const q = url.searchParams;
        const scope = q.get('scope') || 'site';
        const range = RANGES[q.get('range')] ? q.get('range') : 'day';
        const r = rangeInfo(range, q.get('tz'));
        const B = `strftime('${r.fmt}', (created_at + ${r.tz}) / 1000, 'unixepoch')`;
        const since = r.since;
        const out = { scope, range, keys: r.keys };

        if (scope === 'site') {
          const [secs, line, ctry] = await Promise.all([
            db.prepare("SELECT section, COUNT(*) AS views, COUNT(DISTINCT visitor) AS visitors FROM page_views WHERE kind = 'view' AND created_at >= ?1 GROUP BY section").bind(since).all(),
            db.prepare(`SELECT ${B} AS b, COUNT(*) AS views, COUNT(DISTINCT visitor) AS visitors FROM page_views WHERE kind = 'view' AND created_at >= ?1 GROUP BY b`).bind(since).all(),
            db.prepare("SELECT country, COUNT(DISTINCT visitor) AS n FROM page_views WHERE kind = 'view' AND created_at >= ?1 GROUP BY country ORDER BY n DESC LIMIT 8").bind(since).all(),
          ]);
          const by = Object.fromEntries(secs.results.map((x) => [x.section, x]));
          out.sections = ['home', 'games', 'game', 'about', 'feedback'].map((k) => ({ section: k, views: (by[k] || {}).views || 0, visitors: (by[k] || {}).visitors || 0 }));
          out.timeline = fill(r.keys, line.results, ['views', 'visitors']);
          out.countries = countryRows(ctry.results);
          out.totals = { views: out.sections.reduce((a, x) => a + x.views, 0), visitors: line.results.reduce((a, x) => a + x.visitors, 0) };
          return json(out);
        }

        const gameStats = async (slug) => {
          const [v, p, pl, dur, ret, sc, rv] = await Promise.all([
            db.prepare("SELECT COUNT(*) AS n FROM page_views WHERE kind = 'view' AND game_slug = ?1 AND created_at >= ?2").bind(slug, since).first(),
            db.prepare("SELECT COUNT(*) AS n FROM page_views WHERE kind = 'play_click' AND game_slug = ?1 AND created_at >= ?2").bind(slug, since).first(),
            db.prepare('SELECT COUNT(DISTINCT player_id) AS players, COUNT(DISTINCT session_id) AS sessions FROM events WHERE game_slug = ?1 AND created_at >= ?2').bind(slug, since).first(),
            db.prepare('SELECT COALESCE(SUM(d), 0) AS total, COUNT(*) AS n FROM (SELECT MAX(created_at) - MIN(created_at) AS d FROM events WHERE game_slug = ?1 AND created_at >= ?2 GROUP BY session_id HAVING COUNT(*) > 1)').bind(slug, since).first(),
            db.prepare(`SELECT COUNT(*) AS n FROM (SELECT player_id FROM events WHERE game_slug = ?1 AND created_at >= ?2 GROUP BY player_id HAVING COUNT(DISTINCT strftime('%Y-%m-%d', (created_at + ${r.tz}) / 1000, 'unixepoch')) > 1)`).bind(slug, since).first(),
            db.prepare("SELECT MAX(value) AS max, AVG(value) AS avg FROM events WHERE game_slug = ?1 AND name = 'score' AND created_at >= ?2").bind(slug, since).first(),
            db.prepare('SELECT COUNT(*) AS n, AVG(rating) AS a FROM reviews WHERE game_slug = ?1 AND hidden = 0').bind(slug).first(),
          ]);
          const players = pl.players || 0;
          return {
            slug, views: v.n, plays: p.n, players, sessions: pl.sessions || 0,
            avgSessionSec: dur.n ? Math.round(dur.total / dur.n / 1000) : 0,
            minutesPerPlayer: players ? Math.round((dur.total / 60000 / players) * 10) / 10 : 0,
            returning: players ? Math.round((ret.n / players) * 100) : 0,
            maxScore: sc.max, avgScore: sc.avg == null ? null : Math.round(sc.avg),
            reviews: rv.n, rating: rv.a == null ? 0 : Math.round(rv.a * 10) / 10,
          };
        };

        if (scope === 'apps') {
          out.games = await Promise.all(GAMES.map(async (g) => ({ name: g.name, ...(await gameStats(g.slug)) })));
          const line = await db.prepare(`SELECT ${B} AS b, COUNT(*) AS views FROM page_views WHERE kind = 'view' AND section = 'game' AND created_at >= ?1 GROUP BY b`).bind(since).all();
          out.timeline = fill(r.keys, line.results, ['views']);
          return json(out);
        }

        if (scope === 'game') {
          const slug = q.get('game');
          const g = GAMES.find((x) => x.slug === slug);
          if (!g) return json({ error: 'bad_game' }, 400);
          const [stats, line, prefs, modes, top, scores, other, ctry] = await Promise.all([
            gameStats(slug),
            db.prepare(`SELECT ${B} AS b, COUNT(DISTINCT player_id) AS players, COUNT(DISTINCT session_id) AS sessions FROM events WHERE game_slug = ?1 AND created_at >= ?2 GROUP BY b`).bind(slug, since).all(),
            db.prepare("SELECT label, item, COUNT(*) AS n, COUNT(DISTINCT player_id) AS players FROM events WHERE game_slug = ?1 AND name = 'choice' AND created_at >= ?2 GROUP BY label, item ORDER BY n DESC LIMIT 80").bind(slug, since).all(),
            db.prepare("SELECT COALESCE(label, '') AS mode, MAX(value) AS max, AVG(value) AS avg, COUNT(*) AS n FROM events WHERE game_slug = ?1 AND name = 'score' AND created_at >= ?2 GROUP BY mode ORDER BY n DESC").bind(slug, since).all(),
            db.prepare("SELECT player_id, value, label, created_at FROM events WHERE game_slug = ?1 AND name = 'score' AND created_at >= ?2 ORDER BY value DESC LIMIT 10").bind(slug, since).all(),
            db.prepare("SELECT value FROM events WHERE game_slug = ?1 AND name = 'score' AND created_at >= ?2 LIMIT 5000").bind(slug, since).all(),
            db.prepare("SELECT name, COUNT(*) AS n, COUNT(DISTINCT player_id) AS players, AVG(value) AS avg FROM events WHERE game_slug = ?1 AND created_at >= ?2 AND name NOT IN ('session_start','ping','session_end','score','choice') GROUP BY name ORDER BY n DESC LIMIT 20").bind(slug, since).all(),
            db.prepare('SELECT country, COUNT(DISTINCT player_id) AS n FROM events WHERE game_slug = ?1 AND created_at >= ?2 GROUP BY country ORDER BY n DESC LIMIT 8').bind(slug, since).all(),
          ]);
          out.game = { slug, name: g.name };
          out.stats = stats;
          out.timeline = fill(r.keys, line.results, ['players', 'sessions']);
          out.preferences = prefs.results;
          out.modes = modes.results.map((x) => ({ mode: x.mode, max: x.max, avg: Math.round(x.avg), n: x.n }));
          out.topScores = top.results.map((x) => ({ player: x.player_id.slice(0, 6), value: x.value, mode: x.label, at: x.created_at }));
          const vals = scores.results.map((x) => x.value).filter((v) => v != null);
          if (vals.length) {
            const lo = Math.min(...vals), hi = Math.max(...vals), bins = 8, w = (hi - lo) / bins || 1;
            const hist = Array.from({ length: bins }, (_, i) => ({ from: Math.round(lo + i * w), to: Math.round(lo + (i + 1) * w), n: 0 }));
            for (const v of vals) hist[Math.min(bins - 1, Math.floor((v - lo) / w))].n++;
            out.distribution = hist;
          } else out.distribution = [];
          out.events = other.results.map((x) => ({ name: x.name, n: x.n, players: x.players, avg: x.avg == null ? null : Math.round(x.avg * 10) / 10 }));
          out.countries = countryRows(ctry.results);
          return json(out);
        }
        return json({ error: 'bad_scope' }, 400);
      }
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
