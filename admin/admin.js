(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let lang = 'en';
  try { lang = localStorage.getItem('lang') === 'ro' ? 'ro' : 'en'; } catch { /* ignore */ }
  const loc = () => (lang === 'ro' ? 'ro-RO' : 'en-GB');
  const COL = ['#2a8a58', '#2f86c8', '#e0643a']; // green, blue, orange — checked for colour-blind separation

  const I = {
    en: {
      logout: 'Logout', login: 'Log in', password: 'Password', wrong: 'Wrong password.', locked: 'Too many attempts. Try again in a few minutes.',
      noaccess: 'Access required. Sign in through Cloudflare Access (reload this page).', nodb: 'The database is not connected yet.', nopw: 'ADMIN_PASSWORD is not set in Cloudflare.',
      site: 'Site', apps: 'Apps', settings: 'Settings', all: 'All', allApps: 'All apps', time: 'Time',
      day: 'Last day', week: 'Last week', month: 'Last month', year: 'Last year',
      views: 'Page views', visitors: 'Visitors', plays: 'Play clicks', players: 'Players', sessions: 'Sessions', avgSession: 'Avg session', minPlayer: 'Min / player',
      returning: 'Returning', maxScore: 'Top score', avgScore: 'Avg score', rating: 'Rating',
      sec_home: 'Home', sec_games: 'Games', sec_game: 'Game pages', sec_about: 'About', sec_feedback: 'Feedback',
      visits: 'Visits', visitsTime: 'Visits over time', appsVisits: 'Apps overview', ranking: 'Which game is most captivating?', rankingNote: 'Ranked by average play time per player.',
      countries: 'Countries', fbSite: 'Feedback · Site', fbApps: 'Feedback · Apps (general)', fbApp: 'Feedback · ', more: 'Show more', noFb: 'No feedback yet.',
      hide: 'Hide', repost: 'Repost', del: 'Delete', hidden: 'hidden', confirm: 'Delete this feedback permanently?',
      usersTime: 'Players and sessions', prefs: 'Preferences', scores: 'Scores', topScores: 'Top 10 scores', dist: 'Score distribution', modes: 'By mode', events: 'Other events',
      mode: 'Mode', player: 'Player', score: 'Score', max: 'Max', avg: 'Avg', count: 'Count', event: 'Event', when: 'When', game: 'Game',
      noData: 'No data in this period yet.', noGameData: 'No data from this game yet. Add the SDK (Settings) and play a session.',
      security: 'Security', accessOn: 'Cloudflare Access: ON', accessOff: 'Cloudflare Access: OFF', accessHelp: 'Turn it on so only your email can even reach this page (see SECURITY-ADMIN.md).',
      signedAs: 'Signed in as', tracking: 'Game tracking', trackHelp: 'Paste this in each game. The key only identifies the game; it is not a password.', copy: 'Copy', copied: 'Copied',
      data: 'Collected data', totalEvents: 'game events', totalViews: 'page views', export: 'Export feedback (CSV)', anon: 'All data is anonymous: no names, emails or IP addresses are stored.',
      rate: 'ratings', loading: 'Loading…', fail: 'Something went wrong. Try again.', visitorsNote: 'Visitors are counted per day.',
    },
    ro: {
      logout: 'Deconectare', login: 'Autentificare', password: 'Parolă', wrong: 'Parolă greșită.', locked: 'Prea multe încercări. Reîncearcă peste câteva minute.',
      noaccess: 'Acces necesar. Autentifică-te prin Cloudflare Access (reîncarcă pagina).', nodb: 'Baza de date nu este conectată încă.', nopw: 'ADMIN_PASSWORD nu este setată în Cloudflare.',
      site: 'Site', apps: 'Aplicații', settings: 'Setări', all: 'Toate', allApps: 'Toate aplicațiile', time: 'Perioadă',
      day: 'Ultima zi', week: 'Ultima săptămână', month: 'Ultima lună', year: 'Ultimul an',
      views: 'Vizualizări', visitors: 'Vizitatori', plays: 'Apăsări „Joacă”', players: 'Jucători', sessions: 'Sesiuni', avgSession: 'Sesiune medie', minPlayer: 'Min / jucător',
      returning: 'Revin', maxScore: 'Scor maxim', avgScore: 'Scor mediu', rating: 'Rating',
      sec_home: 'Acasă', sec_games: 'Jocuri', sec_game: 'Pagini de joc', sec_about: 'Despre', sec_feedback: 'Feedback',
      visits: 'Vizite', visitsTime: 'Vizite în timp', appsVisits: 'Prezentare aplicații', ranking: 'Care joc este cel mai captivant?', rankingNote: 'Clasat după timpul mediu de joc per jucător.',
      countries: 'Țări', fbSite: 'Feedback · Site', fbApps: 'Feedback · Aplicații (general)', fbApp: 'Feedback · ', more: 'Arată mai mult', noFb: 'Niciun feedback încă.',
      hide: 'Ascunde', repost: 'Repostează', del: 'Șterge', hidden: 'ascuns', confirm: 'Ștergi definitiv acest feedback?',
      usersTime: 'Jucători și sesiuni', prefs: 'Preferințe', scores: 'Scoruri', topScores: 'Top 10 scoruri', dist: 'Distribuția scorurilor', modes: 'Pe moduri', events: 'Alte evenimente',
      mode: 'Mod', player: 'Jucător', score: 'Scor', max: 'Max', avg: 'Medie', count: 'Nr.', event: 'Eveniment', when: 'Când', game: 'Joc',
      noData: 'Nu există date în această perioadă.', noGameData: 'Încă nu sunt date de la acest joc. Adaugă SDK-ul (Setări) și joacă o sesiune.',
      security: 'Securitate', accessOn: 'Cloudflare Access: ACTIV', accessOff: 'Cloudflare Access: INACTIV', accessHelp: 'Activează-l ca doar emailul tău să poată ajunge la această pagină (vezi SECURITY-ADMIN.md).',
      signedAs: 'Autentificat ca', tracking: 'Urmărire jocuri', trackHelp: 'Lipește asta în fiecare joc. Cheia doar identifică jocul; nu este o parolă.', copy: 'Copiază', copied: 'Copiat',
      data: 'Date colectate', totalEvents: 'evenimente din jocuri', totalViews: 'vizualizări de pagină', export: 'Exportă feedback (CSV)', anon: 'Toate datele sunt anonime: nu se salvează nume, emailuri sau adrese IP.',
      rate: 'evaluări', loading: 'Se încarcă…', fail: 'Ceva n-a mers. Încearcă din nou.', visitorsNote: 'Vizitatorii sunt numărați pe zi.',
    },
  };
  const t = (k) => I[lang][k] ?? I.en[k] ?? k;
  const num = (n) => (n == null ? '–' : Number(n).toLocaleString(loc()));
  const dur = (s) => (!s ? '–' : s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s`);
  const regionName = (c) => { try { return new Intl.DisplayNames([loc()], { type: 'region' }).of(c) || c; } catch { return c; } };
  const RANGES = ['day', 'week', 'month', 'year'];

  const S = { status: null, range: 'day', view: 'site', game: null, data: null, reviews: null, shown: 20 };
  let draws = [];

  /* ---------------------------------------------------------------- api */
  const tok = () => { try { return sessionStorage.getItem('adm') || ''; } catch { return ''; } };
  const setTok = (v) => { try { v ? sessionStorage.setItem('adm', v) : sessionStorage.removeItem('adm'); } catch { /* ignore */ } };
  async function api(path, o = {}) {
    const r = await fetch(path, { method: o.method || 'GET', headers: { 'content-type': 'application/json', Authorization: 'Bearer ' + tok() }, body: o.body ? JSON.stringify(o.body) : undefined });
    let d = null; try { d = await r.json(); } catch { /* empty */ }
    if (!r.ok) { const e = new Error((d && d.error) || 'error'); e.status = r.status; e.code = d && d.error; throw e; }
    return d;
  }

  /* ---------------------------------------------------------------- chart helpers */
  function scale(max) {
    if (max <= 4) return { top: 4, step: 1 };
    const p = 10 ** Math.floor(Math.log10(max / 5)); let step = p;
    for (const m of [1, 2, 5, 10]) { step = m * p; if (max / step <= 5) break; }
    return { top: Math.ceil(max / step) * step, step };
  }
  const short = (v) => (Math.abs(v) >= 1e6 ? (v / 1e6).toFixed(1) + 'M' : Math.abs(v) >= 1e4 ? Math.round(v / 1e3) + 'k' : String(Math.round(v * 10) / 10));
  function keyLabel(key) {
    if (S.range === 'day') return key.slice(11) + ':00';
    const [y, m, d] = key.split('-').map(Number);
    if (S.range === 'year') return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString(loc(), { month: 'short', timeZone: 'UTC' });
    const dt = new Date(Date.UTC(y, m - 1, d));
    return S.range === 'week' ? dt.toLocaleDateString(loc(), { weekday: 'short', timeZone: 'UTC' }) : dt.toLocaleDateString(loc(), { day: 'numeric', month: 'short', timeZone: 'UTC' });
  }
  function keyFull(key) {
    if (S.range === 'day') { const [d, h] = key.split(' '); return new Date(d + 'T00:00:00Z').toLocaleDateString(loc(), { day: 'numeric', month: 'short', timeZone: 'UTC' }) + ', ' + h + ':00'; }
    if (S.range === 'year') { const [y, m] = key.split('-').map(Number); return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString(loc(), { month: 'long', year: 'numeric', timeZone: 'UTC' }); }
    return new Date(key + 'T00:00:00Z').toLocaleDateString(loc(), { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
  }
  const trunc = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

  function grid(W, H, m, max, fmt = short) {
    const sc = scale(max); const y = (v) => m.t + (H - m.t - m.b) * (1 - v / sc.top);
    let g = '<g class="axis">';
    for (let v = 0; v <= sc.top + 1e-9; v += sc.step) g += `<line x1="${m.l}" x2="${W - m.r}" y1="${y(v)}" y2="${y(v)}" stroke="${v === 0 ? '#cdbfa6' : '#eadfca'}" stroke-width="1"/><text x="${m.l - 6}" y="${y(v) + 4}" text-anchor="end">${fmt(v)}</text>`;
    return { svg: g + '</g>', y };
  }
  function xLabels(W, H, m, labels, xc) {
    const step = Math.ceil(labels.length / Math.max(2, Math.floor((W - m.l - m.r) / 62)));
    return `<g class="axis">${labels.map((l, i) => (i % step === 0 || i === labels.length - 1) && (i % step === 0) ? `<text x="${xc(i)}" y="${H - 8}" text-anchor="middle">${esc(l)}</text>` : '').join('')}</g>`;
  }
  function lineChart(W, keys, series) {
    const H = 240, m = { l: 40, r: 14, t: 12, b: 28 };
    const max = Math.max(1, ...series.flatMap((s) => s.vals));
    const { svg: gsvg, y } = grid(W, H, m, max);
    const n = keys.length, w = W - m.l - m.r;
    const xc = (i) => (n === 1 ? m.l + w / 2 : m.l + (i * w) / (n - 1));
    let out = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(series.map((s) => s.name).join(', '))}">${gsvg}${xLabels(W, H, m, keys.map(keyLabel), xc)}`;
    series.forEach((s, si) => {
      const pts = s.vals.map((v, i) => `${xc(i).toFixed(1)},${y(v).toFixed(1)}`);
      if (si === 0 && n > 1) out += `<path d="M${xc(0)},${y(0)} L${pts.join(' L')} L${xc(n - 1)},${y(0)}Z" fill="${s.color}" opacity=".10"/>`;
      out += `<polyline points="${pts.join(' ')}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
      const li = s.vals.length - 1; out += `<circle cx="${xc(li)}" cy="${y(s.vals[li])}" r="3.5" fill="${s.color}" stroke="#fff" stroke-width="2"/>`;
    });
    const bw = n > 1 ? w / (n - 1) : w;
    keys.forEach((k, i) => {
      const tip = `<b>${esc(keyFull(k))}</b><br>` + series.map((s) => `${esc(s.name)}: <b>${num(s.vals[i])}</b>`).join('<br>');
      out += `<rect class="hit" x="${xc(i) - bw / 2}" y="${m.t}" width="${bw}" height="${H - m.t - m.b}" data-tip="${esc(tip)}"/>`;
    });
    return out + '</svg>';
  }
  function barChart(W, cats, series, o = {}) {
    const H = o.h || 250, m = { l: 40, r: 10, t: 16, b: 34 };
    const max = Math.max(1, ...series.flatMap((s) => s.vals));
    const { svg: gsvg, y } = grid(W, H, m, max);
    const n = cats.length, band = (W - m.l - m.r) / n, sn = series.length;
    const bw = Math.max(4, Math.min(28, (band * 0.72 - (sn - 1) * 2) / sn));
    const labelStep = Math.ceil(n / Math.max(2, Math.floor((W - m.l - m.r) / (n <= 6 ? 44 : 70))));
    let out = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(cats.join(', '))}">${gsvg}`;
    cats.forEach((c, i) => {
      const gw = bw * sn + (sn - 1) * 2, x0 = m.l + band * i + (band - gw) / 2;
      series.forEach((s, si) => {
        const v = s.vals[i] || 0; if (v <= 0) return;
        const x = x0 + si * (bw + 2), top = y(v), h = y(0) - top, r = Math.min(4, bw / 2, h);
        out += `<path class="bar" d="M${x},${y(0)} L${x},${top + r} Q${x},${top} ${x + r},${top} L${x + bw - r},${top} Q${x + bw},${top} ${x + bw},${top + r} L${x + bw},${y(0)}Z" fill="${s.color}"/>`;
        if (n * sn <= 12) out += `<text x="${x + bw / 2}" y="${top - 4}" text-anchor="middle" style="font:600 11px var(--font-body);fill:#1b2a21">${short(v)}</text>`;
      });
      if (i % labelStep === 0) out += `<g class="axis"><text x="${m.l + band * i + band / 2}" y="${H - 12}" text-anchor="middle">${esc(trunc(c, Math.max(6, Math.floor(band / 6.2))))}</text></g>`;
      const tip = `<b>${esc(c)}</b><br>` + series.map((s) => `${esc(s.name)}: <b>${num(s.vals[i] || 0)}</b>`).join('<br>');
      out += `<rect class="hit" x="${m.l + band * i}" y="${m.t}" width="${band}" height="${H - m.t - m.b}" data-tip="${esc(tip)}"/>`;
    });
    return out + '</svg>';
  }
  const legend = (series) => (series.length > 1 ? `<div class="legend">${series.map((s) => `<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join('')}</div>` : '');
  function chart(fn) { const id = 'c' + draws.length; draws.push({ id, fn }); return `<div class="chart" id="${id}"></div>`; }
  function paint() { draws.forEach((d) => { const el = document.getElementById(d.id); if (el) el.innerHTML = d.fn(Math.max(260, Math.floor(el.clientWidth))); }); }
  const hbars = (rows, color = COL[0]) => {
    const max = Math.max(1, ...rows.map((r) => r.value));
    return rows.map((r) => `<div class="hb" data-tip="${esc(r.label)}: <b>${num(r.value)}</b>"><span class="t">${esc(r.label)}</span><span class="tr"><i style="width:${Math.max(2, (r.value / max) * 100)}%;background:${color}"></i></span><span class="n">${num(r.value)}</span></div>`).join('');
  };
  const kpi = (v, l) => `<div class="kpi"><b>${v}</b><span>${esc(l)}</span></div>`;
  const card = (title, body, sub) => `<section class="card"><h2>${esc(title)}</h2>${sub ? `<p class="sub-t">${esc(sub)}</p>` : '<div style="height:8px"></div>'}${body}</section>`;
  const tableHTML = (head, rows, left = 1) => `<div class="tw"><table class="table"><thead><tr>${head.map((h, i) => `<th class="${i >= left ? 'r' : ''}">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td class="${i >= left ? 'r' : ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const countriesCard = (list) => card(t('countries'), list.length ? hbars(list.map((c) => ({ label: regionName(c.country), value: c.n })), COL[1]) : `<p class="empty">${t('noData')}</p>`);

  /* ---------------------------------------------------------------- views */
  const star = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.5l-5.8 3.1 1.1-6.4L2.6 9.6l6.5-.9z" fill="#f4d03a" stroke="#1b2a21" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  const gName = (slug) => (slug === 'general' ? t('site') : ((S.status.games.find((g) => g.slug === slug) || {}).name || slug));

  function feedbackBlock(title, items) {
    const list = items.slice(0, S.shown);
    return `<section class="card fb"><h2>${esc(title)} <span class="note">(${items.length})</span></h2>
      ${items.length ? list.map((r) => `<div class="fb-row ${r.hidden ? 'hid' : ''}" data-id="${r.id}">
        <div class="fb-who"><strong>${esc(r.author_name || '…')}</strong><span class="chip">${esc(r.category)}</span>${S.view !== 'game' ? `<span class="chip">${esc(gName(r.game_slug))}</span>` : ''}${r.hidden ? `<span class="chip">${t('hidden')}</span>` : ''}
          <p>${esc(r.message)}</p><div class="fb-meta">${esc(new Date(r.created_at).toLocaleString(loc()))}</div></div>
        <div class="stars">${r.rating} ${star}</div>
        <div class="acts"><button class="del" data-act="del" type="button">${t('del')}</button>|<button data-act="hide" data-h="${r.hidden ? 0 : 1}" type="button">${r.hidden ? t('repost') : t('hide')}</button></div></div>`).join('')
        : `<p class="empty">${t('noFb')}</p>`}
      ${items.length > S.shown ? `<button class="btn ghost more" id="moreFb" type="button">${t('more')}</button>` : ''}</section>`;
  }
  function reviewsForView() {
    const all = S.reviews || [];
    if (S.view === 'site') return all.filter((r) => r.game_slug === 'general');
    if (S.view === 'game') return all.filter((r) => r.game_slug === S.game);
    return all.filter((r) => r.game_slug !== 'general');
  }
  const fbTitle = () => (S.view === 'site' ? t('fbSite') : S.view === 'game' ? t('fbApp') + gName(S.game) : t('fbApps'));

  function siteView(d) {
    const sers = [{ name: t('views'), color: COL[0] }, { name: t('visitors'), color: COL[1] }];
    const secBars = chart((W) => barChart(W, d.sections.map((s) => t('sec_' + s.section)), [{ ...sers[0], vals: d.sections.map((s) => s.views) }, { ...sers[1], vals: d.sections.map((s) => s.visitors) }]));
    const line = chart((W) => lineChart(W, d.keys, [{ ...sers[0], vals: d.timeline.map((x) => x.views) }, { ...sers[1], vals: d.timeline.map((x) => x.visitors) }]));
    return `<div class="kpis">${kpi(num(d.totals.views), t('views'))}${kpi(num(d.totals.visitors), t('visitors'))}</div>
      <div class="grid">${card(t('visits'), legend(sers) + secBars, t('visitorsNote'))}</div>
      <div class="grid g2">${card(t('visitsTime'), legend(sers) + line)}${countriesCard(d.countries)}</div>`;
  }
  function appsView(d) {
    const sers = [{ name: t('views'), color: COL[0] }, { name: t('plays'), color: COL[1] }, { name: t('players'), color: COL[2] }];
    const bars = chart((W) => barChart(W, d.games.map((g) => g.name), [{ ...sers[0], vals: d.games.map((g) => g.views) }, { ...sers[1], vals: d.games.map((g) => g.plays) }, { ...sers[2], vals: d.games.map((g) => g.players) }]));
    const ranked = [...d.games].sort((a, b) => b.minutesPerPlayer - a.minutesPerPlayer || b.players - a.players);
    const table = tableHTML(['#', t('game'), t('players'), t('sessions'), t('avgSession'), t('minPlayer'), t('returning'), t('maxScore'), t('rating')],
      ranked.map((g, i) => [i + 1, `<strong>${esc(g.name)}</strong>`, num(g.players), num(g.sessions), dur(g.avgSessionSec), g.minutesPerPlayer || '–', g.players ? g.returning + '%' : '–', num(g.maxScore), g.reviews ? `${g.rating} (${g.reviews})` : '–']), 2);
    return `<div class="grid">${card(t('appsVisits'), legend(sers) + bars)}${card(t('ranking'), table, t('rankingNote'))}</div>`;
  }
  function gameView(d) {
    const s = d.stats;
    const sers = [{ name: t('players'), color: COL[0] }, { name: t('sessions'), color: COL[1] }];
    const line = chart((W) => lineChart(W, d.keys, [{ ...sers[0], vals: d.timeline.map((x) => x.players) }, { ...sers[1], vals: d.timeline.map((x) => x.sessions) }]));
    const groups = {};
    d.preferences.forEach((p) => (groups[p.label || '—'] ||= []).push(p));
    const prefCards = Object.entries(groups).map(([label, rows]) => card(`${t('prefs')} · ${label}`, hbars(rows.slice(0, 8).map((r) => ({ label: r.item || '—', value: r.n })), COL[2]))).join('');
    const hist = d.distribution.length ? chart((W) => barChart(W, d.distribution.map((b) => `${short(b.from)}–${short(b.to)}`), [{ name: t('count'), color: COL[0], vals: d.distribution.map((b) => b.n) }], { h: 200 })) : `<p class="empty">${t('noData')}</p>`;
    const top = d.topScores.length ? tableHTML(['#', t('player'), t('score'), t('mode')], d.topScores.map((r, i) => [i + 1, '…' + esc(r.player), `<strong>${num(r.value)}</strong>`, esc(r.mode || '–')]), 3) : `<p class="empty">${t('noData')}</p>`;
    const modes = d.modes.length > 1 || (d.modes[0] && d.modes[0].mode) ? tableHTML([t('mode'), t('max'), t('avg'), t('count')], d.modes.map((r) => [esc(r.mode || '–'), num(r.max), num(r.avg), num(r.n)])) : '';
    const ev = d.events.length ? tableHTML([t('event'), t('count'), t('players'), t('avg')], d.events.map((r) => [esc(r.name), num(r.n), num(r.players), r.avg == null ? '–' : num(r.avg)])) : '';
    const empty = !s.players && !s.views ? `<p class="note" style="margin:0 0 12px">${t('noGameData')}</p>` : '';
    return `${empty}<div class="kpis">${kpi(num(s.players), t('players'))}${kpi(num(s.sessions), t('sessions'))}${kpi(dur(s.avgSessionSec), t('avgSession'))}${kpi(s.minutesPerPlayer || '–', t('minPlayer'))}${kpi(s.players ? s.returning + '%' : '–', t('returning'))}${kpi(num(s.maxScore), t('maxScore'))}${kpi(s.reviews ? s.rating + ' ★' : '–', t('rating'))}${kpi(num(s.views), t('views'))}</div>
      <div class="grid g2">${card(t('usersTime'), legend(sers) + line)}${countriesCard(d.countries)}</div>
      ${prefCards ? `<div class="grid g2">${prefCards}</div>` : ''}
      <div class="grid g2">${card(t('dist'), hist)}${card(t('topScores'), top)}</div>
      ${modes || ev ? `<div class="grid g2">${modes ? card(t('modes'), modes) : ''}${ev ? card(t('events'), ev) : ''}</div>` : ''}`;
  }
  function settingsView() {
    const st = S.status;
    const snip = (g) => `<script src="${location.origin}/sdk/rootson.js"></script>\n<script>\n  RootsON.init({ game: '${g.slug}', key: '${g.trackKey}' });\n  // RootsON.score(1200, 'classic');    // ${lang === 'ro' ? 'scor + mod de joc' : 'score + game mode'}\n  // RootsON.choice('theme', 'ocean');  // ${lang === 'ro' ? 'preferință' : 'preference'}\n</script>`;
    return `<div class="grid g2">
      ${card(t('security'), `<p><span class="status ${st.access ? 'ok' : 'warn'}">${st.access ? t('accessOn') : t('accessOff')}</span></p>${st.access ? `<p class="note">${t('signedAs')}: <strong>${esc(st.accessEmail || '–')}</strong></p>` : `<p class="note">${t('accessHelp')}</p>`}`)}
      ${card(t('data'), `<p class="row"><span class="kpi"><b>${num(st.totals.events)}</b><span>${t('totalEvents')}</span></span><span class="kpi"><b>${num(st.totals.pageViews)}</b><span>${t('totalViews')}</span></span></p><p class="note">${t('anon')}</p><button class="btn ghost" id="exportCsv" type="button">${t('export')}</button>`)}
    </div>
    <div class="grid">${card(t('tracking'), st.games.map((g) => `<h3 style="margin:14px 0 4px">${esc(g.name)}</h3><pre class="code" id="snip-${esc(g.slug)}">${esc(snip(g))}</pre><button class="btn ghost" data-copy="${esc(g.slug)}" type="button">${t('copy')}</button>`).join(''), t('trackHelp'))}</div>`;
  }

  /* ---------------------------------------------------------------- shell */
  function nav() {
    const games = S.status.games;
    const on = (c) => (c ? ' class="on"' : '');
    return `<nav class="side" aria-label="Admin">
      <a href="#site"${on(S.view === 'site')}>${t('site')}</a>
      <div class="grp ${S.view === 'apps' || S.view === 'game' ? 'open-c' : ''}"><button class="navbtn${S.view === 'apps' || S.view === 'game' ? ' on' : ''}" id="appsBtn" type="button" aria-expanded="${S.view === 'apps' || S.view === 'game'}">${t('apps')} <span class="caret">›</span></button>
        <div class="sub ${S.view === 'apps' || S.view === 'game' ? 'open' : ''}"><a href="#apps"${on(S.view === 'apps')}>${t('all')}</a>${games.map((g) => `<a href="#game/${g.slug}"${on(S.view === 'game' && S.game === g.slug)}>${esc(g.name)}</a>`).join('')}</div></div>
      <a href="#settings"${on(S.view === 'settings')}>${t('settings')}</a></nav>`;
  }
  function tabs() {
    if (S.view !== 'apps' && S.view !== 'game') return '';
    return `<div class="tabs">${[['apps', t('allApps')], ...S.status.games.map((g) => ['game/' + g.slug, g.name])].map(([h, l]) => `<button type="button" data-go="${h}" aria-pressed="${(S.view === 'apps' && h === 'apps') || (S.view === 'game' && h === 'game/' + S.game)}">${esc(l)}</button>`).join('')}</div>`;
  }
  const timeBox = () => (S.view === 'settings' ? '<div></div>' : `<aside class="time"><h3>${t('time')}</h3>${RANGES.map((r) => `<button type="button" data-range="${r}" aria-pressed="${S.range === r}">${t(r)}</button>`).join('')}</aside>`);
  const title = () => (S.view === 'site' ? t('site') : S.view === 'apps' ? t('allApps') : S.view === 'game' ? gName(S.game) : t('settings'));

  function renderApp(loading) {
    draws = [];
    let body = '';
    if (loading) body = `<p class="empty">${t('loading')}</p>`;
    else if (S.view === 'settings') body = settingsView();
    else if (S.data) {
      body = (S.view === 'site' ? siteView : S.view === 'apps' ? appsView : gameView)(S.data);
      if (S.reviews) body += feedbackBlock(fbTitle(), reviewsForView());
    }
    $('#root').innerHTML = `<div class="layout">${nav()}<main class="main"><h1>${esc(title())}</h1>${tabs()}${body}</main>${timeBox()}</div>`;
    paint();
  }

  async function loadView() {
    if (!S.status) return;
    if (S.view === 'settings') { try { S.status = await api('/api/admin/status'); } catch (e) { return fail(e); } return renderApp(); }
    renderApp(!S.data);
    try {
      const q = new URLSearchParams({ scope: S.view === 'game' ? 'game' : S.view, range: S.range, tz: String(-new Date().getTimezoneOffset()) });
      if (S.view === 'game') q.set('game', S.game);
      const [data, rev] = await Promise.all([api('/api/admin/analytics?' + q), S.reviews ? S.reviews : api('/api/admin/reviews').then((r) => r.items)]);
      S.data = data; S.reviews = rev; renderApp();
    } catch (e) { fail(e); }
  }
  function fail(e) {
    if (e.status === 401) { setTok(''); return loginView(); }
    if (e.status === 403 && e.code === 'access_required') return notice(t('noaccess'));
    $('#root').innerHTML = `<div class="center"><div class="card"><p class="err">${esc(t('fail'))}</p><button class="btn block" id="retry" type="button">OK</button></div></div>`;
    $('#retry').onclick = loadView;
  }

  function route() {
    const h = location.hash.replace(/^#/, '');
    let m;
    if ((m = h.match(/^game\/([a-z0-9-]+)$/)) && S.status && S.status.games.some((g) => g.slug === m[1])) { S.view = 'game'; S.game = m[1]; }
    else if (h === 'apps') S.view = 'apps';
    else if (h === 'settings') S.view = 'settings';
    else S.view = 'site';
    S.data = null; S.shown = 20;
    loadView();
  }

  /* ---------------------------------------------------------------- login & boot */
  function notice(msg) {
    $('#logoutBtn').hidden = true;
    $('#root').innerHTML = `<div class="center"><div class="card"><p class="err" style="margin:0">${esc(msg)}</p></div></div>`;
  }
  function loginView(msg) {
    $('#logoutBtn').hidden = true;
    $('#root').innerHTML = `<div class="center"><form class="card" id="lf"><label for="pw">${t('password')}</label><input class="input" id="pw" type="password" autocomplete="current-password" required autofocus>
      <p class="err" ${msg ? '' : 'hidden'}>${esc(msg || '')}</p><button class="btn block" type="submit">${t('login')}</button></form></div>`;
    $('#lf').addEventListener('submit', async (e) => {
      e.preventDefault();
      try { const r = await api('/api/admin/login', { method: 'POST', body: { password: $('#pw').value } }); setTok(r.token); boot(); }
      catch (err) { loginView(err.status === 429 ? t('locked') : err.code === 'admin_not_configured' ? t('nopw') : err.code === 'database_not_configured' ? t('nodb') : err.status === 403 ? t('noaccess') : t('wrong')); }
    });
  }
  async function boot() {
    if (!tok()) { try { await api('/api/admin/status'); } catch (e) { if (e.status === 403 && e.code === 'access_required') return notice(t('noaccess')); if (e.code === 'database_not_configured') return notice(t('nodb')); return loginView(); } }
    try { S.status = await api('/api/admin/status'); } catch (e) { return fail(e); }
    $('#logoutBtn').hidden = false;
    route();
  }

  /* ---------------------------------------------------------------- events */
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.range) { S.range = b.dataset.range; S.data = null; loadView(); return; }
    if (b.dataset.go) { location.hash = '#' + b.dataset.go; return; }
    if (b.id === 'appsBtn') { location.hash = '#apps'; return; }
    if (b.id === 'moreFb') { S.shown += 20; renderApp(); return; }
    if (b.dataset.copy) {
      try { await navigator.clipboard.writeText($('#snip-' + b.dataset.copy).textContent); const o = b.textContent; b.textContent = t('copied'); setTimeout(() => { b.textContent = o; }, 1500); } catch { /* select manually */ }
      return;
    }
    if (b.id === 'exportCsv') {
      const q = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"';
      const rows = [['id', 'game', 'name', 'rating', 'category', 'message', 'hidden', 'created_at'], ...(S.reviews || []).map((r) => [r.id, r.game_slug, r.author_name, r.rating, r.category, r.message, r.hidden, r.created_at])];
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map((r) => r.map(q).join(',')).join('\n')], { type: 'text/csv' })); a.download = 'rootson-feedback.csv'; a.click(); return;
    }
    const act = b.dataset.act; if (!act) return;
    const id = b.closest('.fb-row').dataset.id;
    try {
      if (act === 'del') { if (!window.confirm(t('confirm'))) return; await api('/api/admin/reviews/' + id, { method: 'DELETE' }); S.reviews = S.reviews.filter((r) => String(r.id) !== id); }
      else { await api('/api/admin/reviews/' + id, { method: 'PATCH', body: { hidden: b.dataset.h === '1' } }); const r = S.reviews.find((x) => String(x.id) === id); if (r) r.hidden = b.dataset.h === '1' ? 1 : 0; }
      renderApp();
    } catch (err) { fail(err); }
  });
  $('#logoutBtn').addEventListener('click', () => { setTok(''); S.status = null; S.reviews = null; loginView(); });
  $('#langBtn').addEventListener('click', () => {
    lang = lang === 'en' ? 'ro' : 'en';
    try { localStorage.setItem('lang', lang); } catch { /* ignore */ }
    applyLang(); if (S.status) renderApp(); else if (!tok()) loginView();
  });
  function applyLang() { document.documentElement.lang = lang; $('#langBtn').textContent = lang === 'en' ? 'RO' : 'EN'; $('#logoutBtn span').textContent = t('logout'); }
  window.addEventListener('hashchange', () => { if (S.status) route(); });
  let rz; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(paint, 120); });
  setInterval(() => { if (!document.hidden && S.status && S.view !== 'settings') { S.reviews = null; loadView(); } }, 60000);

  /* tooltip */
  const tip = $('#tip');
  function showTip(e) {
    const el = e.target.closest && e.target.closest('[data-tip]');
    if (!el) { tip.hidden = true; return; }
    tip.innerHTML = el.dataset.tip; tip.hidden = false;
    const r = tip.getBoundingClientRect();
    tip.style.left = Math.max(8, Math.min(innerWidth - r.width - 8, e.clientX + 14)) + 'px';
    tip.style.top = Math.max(8, Math.min(innerHeight - r.height - 8, e.clientY + 14)) + 'px';
  }
  document.addEventListener('pointermove', showTip);
  document.addEventListener('pointerdown', showTip);
  document.addEventListener('pointerleave', () => { tip.hidden = true; });
  document.addEventListener('scroll', () => { tip.hidden = true; }, { passive: true });

  applyLang();
  boot();
})();
