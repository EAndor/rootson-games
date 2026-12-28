/* RootsON Games — single-page frontend (no build step) */
(() => {
  'use strict';

  /* ---------------------------------------------------------------- i18n */
  const I18N = {
    en: {
      'nav.home': 'Home', 'nav.games': 'Games', 'nav.about': 'About', 'nav.feedback': 'Feedback',
      'footer.tag': 'Crafting wholesome, educational and pure-fun indie mobile games — rooted in creativity, grown with our players.',
      'footer.games': 'Games', 'footer.studio': 'Studio', 'footer.about': 'About us', 'footer.feedback': 'Beta feedback',
      'footer.copy': 'Beta builds for Google Play',
      'hero.pill': 'Now in beta for Google Play',
      'hero.h1': 'Games with deep <span class="roots">roots</span>, made to make you <span class="smile">smile</span>.',
      'hero.lead': 'RootsON Games is an independent studio creating clean, educational and genuinely fun mobile games. Play our upcoming titles early and help us grow them with your feedback.',
      'hero.explore': 'Explore the games', 'hero.feedback': 'Leave feedback',
      'stat.games': 'Games in beta', 'stat.reviews': 'Tester reviews', 'stat.rating': 'Avg. rating',
      'mission.eyebrow': 'Our mission', 'mission.title': 'Like a tree: strong roots, colorful branches.',
      'mission.lead': 'We believe games can be a safe place to grow. Our roots are values — honesty, kindness, curiosity. Our branches are colorful worlds where kids and adults learn, relax and play together.',
      'mission.more': 'More about the studio',
      'val.clean': 'Clean', 'val.clean.p': 'No violence, no dark patterns. Games you can hand to anyone in the family.',
      'val.edu': 'Educational', 'val.edu.p': 'Every game plants a seed — stories, colors, timing and focus.',
      'val.fun': 'Fun', 'val.fun.p': 'Bright, playful and joyful. Learning should always feel like play.',
      'games.eyebrow': 'Beta lineup', 'games.title': 'Our games', 'games.lead': 'Tap a game to see screenshots, the trailer, and join its beta test.',
      'games.beta': 'Beta · Google Play', 'games.view': 'View game',
      'reviews.title': 'What testers are saying', 'reviews.live': 'LIVE', 'reviews.all': 'See all feedback & add yours',
      'reviews.empty': 'No feedback yet — be the first to share your thoughts!', 'reviews.more': 'Load more',
      'cat.like': 'I like it', 'cat.bug': 'Bug', 'cat.suggestion': 'Suggestion',
      'cat.like.long': 'General opinion / I like it', 'cat.bug.long': 'Problem / Bug', 'cat.suggestion.long': 'Suggestion / What I\'d like to see',
      'target.general': 'General / Studio',
      'time.now': 'just now', 'time.min': '{n} min ago', 'time.hour': '{n} h ago', 'time.day1': '1 day ago', 'time.days': '{n} days ago', 'time.month': '{n} mo ago',
      'game.back': 'All games', 'game.verified': 'Verified studio',
      'game.reviews': 'reviews', 'game.review1': 'review', 'game.beta': 'Beta', 'game.open': 'Open testing', 'game.rated': 'Rated for',
      'game.play': 'Play now (Beta test)', 'game.share': 'Share',
      'game.shots': 'Screenshots', 'game.trailer': 'Trailer', 'game.about': 'About this game', 'game.ratings': 'Ratings and reviews',
      'game.trailer.soon': 'Trailer coming soon', 'game.copied': 'Link copied!',
      'play.title': 'Coming soon!', 'play.msg': 'The game is being prepared for testing. Check back soon!', 'play.ok': 'Got it',
      'play.close': 'Close', 'play.newtab': 'Open in new tab',
      'form.title': 'Leave your feedback', 'form.sub': 'Tell us what you think — every message helps us grow the game.',
      'form.game': 'Game', 'form.rating': 'Your rating', 'form.type': 'Type of feedback', 'form.name': 'Name', 'form.optional': '(optional)',
      'form.message': 'Your message', 'form.msg.ph': 'What did you like? What went wrong? What would you love to see next?',
      'form.name.ph': 'How should we call you?', 'form.send': 'Send feedback', 'form.sending': 'Sending…',
      'form.err.rating': 'Please choose a rating from 1 to 5 stars.', 'form.err.message': 'Please write at least a few words.',
      'form.err.type': 'Please choose the type of feedback.',
      'form.thanks': 'Thank you! Your feedback was sent.', 'form.fail': 'Could not send feedback. Please try again.', 'form.limit': 'Too many messages in a short time. Please try again later.',
      'fb.eyebrow': 'Beta feedback', 'fb.title': 'Help us grow the roots', 'fb.lead': 'Found a bug? Love something? Have an idea? Tell us — every tester message is read.',
      'fb.recent': 'Recent feedback',
      'about.eyebrow': 'The studio', 'about.title': 'About RootsON Games',
      'about.lead': 'An independent studio making clean, educational and genuinely fun mobile games.',
      'about.p1': 'RootsON Games was born from a simple idea: games can be a safe place to grow. Like a tree, we start from strong roots — honesty, kindness and curiosity — and let colorful branches grow from them.',
      'about.p2': 'We build games you can hand to anyone in the family: no violence, no dark patterns, no pressure. Every title plants a small seed — stories, colors, timing or focus — wrapped in play.',
      'about.p3': 'Our games are in beta on Google Play. Testers shape what we build, so please play early, break things and tell us what you think.',
      'about.cta': 'Leave feedback',
      'admin.title': 'Admin', 'admin.lead': 'Moderate tester feedback.', 'admin.pw': 'Password', 'admin.login': 'Log in', 'admin.wrong': 'Wrong password.',
      'admin.logout': 'Log out', 'admin.hide': 'Hide', 'admin.show': 'Show', 'admin.delete': 'Delete', 'admin.confirm': 'Delete this review permanently?',
      'admin.hidden': 'hidden', 'admin.total': 'reviews',
      'nf.title': 'Page not found', 'nf.text': 'This branch of the tree does not exist (yet).', 'nf.home': 'Back home',
      'err.load': 'Could not load the page. Check your connection and try again.', 'err.retry': 'Try again',
    },
    ro: {
      'nav.home': 'Acasă', 'nav.games': 'Jocuri', 'nav.about': 'Despre', 'nav.feedback': 'Feedback',
      'footer.tag': 'Creăm jocuri mobile indie curate, educative și pur și simplu distractive — înrădăcinate în creativitate, crescute împreună cu jucătorii noștri.',
      'footer.games': 'Jocuri', 'footer.studio': 'Studio', 'footer.about': 'Despre noi', 'footer.feedback': 'Feedback beta',
      'footer.copy': 'Versiuni beta pentru Google Play',
      'hero.pill': 'Acum în beta pe Google Play',
      'hero.h1': 'Jocuri cu <span class="roots">rădăcini</span> adânci, făcute să te facă să <span class="smile">zâmbești</span>.',
      'hero.lead': 'RootsON Games este un studio independent care creează jocuri mobile curate, educative și cu adevărat distractive. Joacă din timp titlurile noastre viitoare și ajută-ne să le facem să crească prin feedback-ul tău.',
      'hero.explore': 'Descoperă jocurile', 'hero.feedback': 'Lasă feedback',
      'stat.games': 'Jocuri în beta', 'stat.reviews': 'Recenzii testeri', 'stat.rating': 'Rating mediu',
      'mission.eyebrow': 'Misiunea noastră', 'mission.title': 'Ca un copac: rădăcini puternice, ramuri colorate.',
      'mission.lead': 'Credem că jocurile pot fi un loc sigur în care să crești. Rădăcinile noastre sunt valorile — onestitatea, bunătatea, curiozitatea. Ramurile noastre sunt lumi colorate în care copiii și adulții învață, se relaxează și se joacă împreună.',
      'mission.more': 'Mai multe despre studio',
      'val.clean': 'Curat', 'val.clean.p': 'Fără violență, fără dark patterns. Jocuri pe care le poți da oricui din familie.',
      'val.edu': 'Educativ', 'val.edu.p': 'Fiecare joc sădește o sămânță — povești, culori, timing și concentrare.',
      'val.fun': 'Distractiv', 'val.fun.p': 'Luminos, jucăuș și vesel. Învățatul ar trebui să se simtă mereu ca un joc.',
      'games.eyebrow': 'Echipa beta', 'games.title': 'Jocurile noastre', 'games.lead': 'Atinge un joc ca să vezi capturi de ecran, trailerul și să intri în testarea beta.',
      'games.beta': 'Beta · Google Play', 'games.view': 'Vezi jocul',
      'reviews.title': 'Ce spun testerii', 'reviews.live': 'LIVE', 'reviews.all': 'Vezi tot feedback-ul și adaugă-l pe al tău',
      'reviews.empty': 'Încă nu există feedback — fii primul care își spune părerea!', 'reviews.more': 'Încarcă mai multe',
      'cat.like': 'Îmi place', 'cat.bug': 'Bug', 'cat.suggestion': 'Sugestie',
      'cat.like.long': 'Părere generală / Îmi place', 'cat.bug.long': 'Problemă / Bug', 'cat.suggestion.long': 'Sugestie / Ce mi-ar plăcea să văd nou',
      'target.general': 'General / Studio',
      'time.now': 'chiar acum', 'time.min': 'acum {n} min', 'time.hour': 'acum {n} h', 'time.day1': 'acum 1 zi', 'time.days': 'acum {n} zile', 'time.month': 'acum {n} luni',
      'game.back': 'Toate jocurile', 'game.verified': 'Studio verificat',
      'game.reviews': 'recenzii', 'game.review1': 'recenzie', 'game.beta': 'Beta', 'game.open': 'Testare deschisă', 'game.rated': 'Potrivit pentru',
      'game.play': 'Joacă-te acum (Test Beta)', 'game.share': 'Distribuie',
      'game.shots': 'Capturi de ecran', 'game.trailer': 'Trailer', 'game.about': 'Despre acest joc', 'game.ratings': 'Evaluări și recenzii',
      'game.trailer.soon': 'Trailerul va fi disponibil în curând', 'game.copied': 'Link copiat!',
      'play.title': 'În curând!', 'play.msg': 'Jocul este în pregătire pentru testare. Reveniți în curând!', 'play.ok': 'Am înțeles',
      'play.close': 'Închide', 'play.newtab': 'Deschide într-o filă nouă',
      'form.title': 'Lasă-ne feedback-ul tău', 'form.sub': 'Spune-ne ce crezi — fiecare mesaj ne ajută să facem jocul mai bun.',
      'form.game': 'Joc', 'form.rating': 'Ratingul tău', 'form.type': 'Tipul feedback-ului', 'form.name': 'Nume', 'form.optional': '(opțional)',
      'form.message': 'Mesajul tău', 'form.msg.ph': 'Ce ți-a plăcut? Ce n-a mers? Ce ți-ar plăcea să vezi în continuare?',
      'form.name.ph': 'Cum să te strigăm?', 'form.send': 'Trimite feedback', 'form.sending': 'Se trimite…',
      'form.err.rating': 'Alege un rating de la 1 la 5 stele.', 'form.err.message': 'Te rugăm să scrii măcar câteva cuvinte.',
      'form.err.type': 'Alege tipul feedback-ului.',
      'form.thanks': 'Mulțumim! Feedback-ul tău a fost trimis.', 'form.fail': 'Nu am putut trimite feedback-ul. Încearcă din nou.', 'form.limit': 'Prea multe mesaje într-un timp scurt. Încearcă mai târziu.',
      'fb.eyebrow': 'Feedback beta', 'fb.title': 'Ajută-ne să creștem rădăcinile', 'fb.lead': 'Ai găsit un bug? Îți place ceva? Ai o idee? Spune-ne — fiecare mesaj de la testeri este citit.',
      'fb.recent': 'Feedback recent',
      'about.eyebrow': 'Studioul', 'about.title': 'Despre RootsON Games',
      'about.lead': 'Un studio independent care face jocuri mobile curate, educative și cu adevărat distractive.',
      'about.p1': 'RootsON Games s-a născut dintr-o idee simplă: jocurile pot fi un loc sigur în care să crești. Ca un copac, pornim de la rădăcini puternice — onestitate, bunătate și curiozitate — și lăsăm ramuri colorate să crească din ele.',
      'about.p2': 'Construim jocuri pe care le poți da oricui din familie: fără violență, fără dark patterns, fără presiune. Fiecare titlu sădește o sămânță mică — povești, culori, timing sau concentrare — îmbrăcată în joacă.',
      'about.p3': 'Jocurile noastre sunt în beta pe Google Play. Testerii dau forma a ceea ce construim, așa că joacă din timp, strică lucruri și spune-ne ce crezi.',
      'about.cta': 'Lasă feedback',
      'admin.title': 'Admin', 'admin.lead': 'Moderează feedback-ul testerilor.', 'admin.pw': 'Parolă', 'admin.login': 'Autentificare', 'admin.wrong': 'Parolă greșită.',
      'admin.logout': 'Deconectare', 'admin.hide': 'Ascunde', 'admin.show': 'Arată', 'admin.delete': 'Șterge', 'admin.confirm': 'Ștergi definitiv această recenzie?',
      'admin.hidden': 'ascunsă', 'admin.total': 'recenzii',
      'nf.title': 'Pagina nu există', 'nf.text': 'Această ramură a copacului nu există (încă).', 'nf.home': 'Înapoi acasă',
      'err.load': 'Nu am putut încărca pagina. Verifică conexiunea și încearcă din nou.', 'err.retry': 'Încearcă din nou',
    },
  };

  // English by default (matches the design); the RO/EN toggle remembers the choice.
  let lang = 'en';
  try { const saved = localStorage.getItem('lang'); if (saved === 'en' || saved === 'ro') lang = saved; } catch { /* ignore */ }

  const t = (k, vars) => {
    let s = (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
    if (vars) for (const [a, b] of Object.entries(vars)) s = s.replace(`{${a}}`, b);
    return s;
  };

  /* ---------------------------------------------------------------- helpers */
  // Preview mode (artifact build): hash routing + mocked API. Never true on the real site.
  const PREVIEW = !!window.__PREVIEW__;
  let pendingScroll = null;
  const wantGames = () => (PREVIEW ? pendingScroll === 'games' : location.hash === '#games');
  function curPath() {
    if (!PREVIEW) return location.pathname.replace(/\/+$/, '') || '/';
    const h = location.hash.slice(1);
    if (!h || h === 'home') return '/';
    if (h.startsWith('game-')) return '/games/' + h.slice(5);
    return '/' + h;
  }
  function pathToHash(p) {
    if (p === '/') return '#home';
    const m = p.match(/^\/games\/(.+)$/);
    return m ? '#game-' + m[1] : '#' + p.slice(1);
  }

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const app = $('#app');

  const ICONS = {
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.95 6.1 6.7.9-4.9 4.65 1.2 6.65L12 17.5l-5.95 3.3 1.2-6.65L2.35 9.5l6.7-.9z"/></svg>',
    starO: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2.5l2.95 6.1 6.7.9-4.9 4.65 1.2 6.65L12 17.5l-5.95 3.3 1.2-6.65L2.35 9.5l6.7-.9z"/></svg>',
    pad: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 11h4M8 9v4"/><path d="M15 12h.01M18 10h.01"/><path d="M17.3 5H6.7a4 4 0 00-3.9 3.2L1.7 16a3 3 0 005.2 2.3L9 16h6l2.1 2.3a3 3 0 005.2-2.3l-1.1-7.8A4 4 0 0017.3 5z"/></svg>',
    msg: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 01-8 8H4l1.8-3.6A8 8 0 1121 12z"/><path d="M12 14.2s-2.6-1.6-2.6-3.3a1.5 1.5 0 012.6-.9 1.5 1.5 0 012.6.9c0 1.7-2.6 3.3-2.6 3.3z"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 019.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.6 5-7"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4h6a4 4 0 014 4v13a3 3 0 00-3-3H2z"/><path d="M22 4h-6a4 4 0 00-4 4v13a3 3 0 013-3h7z"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.9 4.6L11 8.9a2 2 0 001.4 1.4l4.3 1.1a.5.5 0 010 1l-4.3 1.1a2 2 0 00-1.4 1.4l-1.1 4.3a.5.5 0 01-1 0l-1.1-4.3a2 2 0 00-1.4-1.4L3 12.4a.5.5 0 010-1l4.4-1.1A2 2 0 008.8 8.9l1.1-4.3a.5.5 0 011 0z"/><path d="M20 3v4M22 5h-4"/></svg>',
    arrow: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    out: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M8 7h9v9"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 5.6a5.2 5.2 0 00-7.4 0L12 7l-1.4-1.4a5.2 5.2 0 00-7.4 7.4L12 21.7l8.8-8.7a5.2 5.2 0 000-7.4z"/></svg>',
    bug: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2l1.9 1.9M16 2l-1.9 1.9"/><path d="M9 7.1V6a3 3 0 016 0v1.1"/><path d="M12 20a6 6 0 01-6-6v-3a4 4 0 014-4h4a4 4 0 014 4v3a6 6 0 01-6 6z"/><path d="M12 20v-9M6.5 13H2M22 13h-4.5M6 17.5l-3 1.5M18 17.5l3 1.5M6.5 9L3 7M17.5 9L21 7"/></svg>',
    idea: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 00-4 12.7c.6.5 1 1.2 1 2V18h6v-1.3c0-.8.4-1.5 1-2A7 7 0 0012 2z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 001.5.86l12.5-7.5a1 1 0 000-1.72L8.5 3.64A1 1 0 007 4.5z"/></svg>',
    share: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',
    verified: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5l2.3 1.7 2.8-.2 1 2.7 2.4 1.5-.8 2.7.8 2.7-2.4 1.5-1 2.7-2.8-.2L12 21.5l-2.3-1.7-2.8.2-1-2.7-2.4-1.5.8-2.7-.8-2.7 2.4-1.5 1-2.7 2.8.2z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14.2a6.5 6.5 0 013.5 5.8"/></svg>',
  };
  const starsHTML = (value, n = 5) => {
    const r = Math.round(value);
    let s = '';
    for (let i = 1; i <= n; i++) s += i <= r ? ICONS.star : ICONS.starO;
    return `<span class="stars" role="img" aria-label="${value} / 5">${s}</span>`;
  };
  const fmtAvg = (v) => (v ? Number(v).toFixed(1) : '–');

  function timeAgo(iso) {
    const diff = Math.max(0, Date.now() - new Date(iso).getTime());
    const m = Math.floor(diff / 60000);
    if (m < 1) return t('time.now');
    if (m < 60) return t('time.min', { n: m });
    const h = Math.floor(m / 60);
    if (h < 24) return t('time.hour', { n: h });
    const d = Math.floor(h / 24);
    if (d < 2) return t('time.day1');
    if (d < 30) return t('time.days', { n: d });
    return t('time.month', { n: Math.floor(d / 30) });
  }

  const AVATAR_COLORS = ['#2d6a4f', '#3a8fd0', '#c98a10', '#7a4a2a', '#e0643a', '#6b5ca5', '#2f8f8a'];
  const avatarColor = (name) => {
    let h = 0;
    for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return AVATAR_COLORS[h % AVATAR_COLORS.length];
  };

  const CAT_ICON = { like: ICONS.heart, bug: ICONS.bug, suggestion: ICONS.idea };

  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  async function api(path, opts = {}) {
    if (window.__MOCK_API__) return window.__MOCK_API__(path, opts);
    const res = await fetch(path, {
      ...opts,
      headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) },
      body: opts.body ? JSON.stringify(opts.body) : undefined,
    });
    let data = null;
    try { data = await res.json(); } catch { /* empty */ }
    if (!res.ok) { const e = new Error(data?.error || res.statusText); e.status = res.status; e.data = data; throw e; }
    return data;
  }

  let gamesCache = null;
  async function getGames(force) {
    if (!gamesCache || force) gamesCache = await api('/api/games');
    return gamesCache;
  }
  const gameName = (slug, games) => (slug === 'general' ? t('target.general') : (games.find((g) => g.slug === slug) || {}).name || slug);
  const loc = (g) => g[lang] || g.en;

  /* ---------------------------------------------------------------- shared templates */
  const reviewHTML = (r, games) => {
    const name = r.author_name || (lang === 'ro' ? 'Anonim' : 'Anonymous');
    return `
      <article class="review">
        <div class="avatar" style="background:${avatarColor(name)}" aria-hidden="true">${esc(name[0].toUpperCase())}</div>
        <div class="r-body">
          <div class="review-who"><strong>${esc(name)}</strong><time datetime="${esc(r.created_at)}">${esc(timeAgo(r.created_at))}</time></div>
          <div class="review-tags">
            ${starsHTML(r.rating)}
            <span class="chip chip-${esc(r.category)}">${CAT_ICON[r.category] ? `<span class="ci">${CAT_ICON[r.category]}</span>` : ''}${esc(t('cat.' + r.category))}</span>
            <span class="chip chip-game">${esc(gameName(r.game_slug, games))}</span>
          </div>
          <p class="msg">${esc(r.message)}</p>
        </div>
      </article>`;
  };

  function feedbackFormHTML({ game, games, showGameSelect, id }) {
    const opts = [['general', t('target.general')], ...games.map((g) => [g.slug, g.name])];
    return `
    <form class="form-card" id="${id}" novalidate>
      <h3>${esc(t('form.title'))}</h3>
      <p class="sub">${esc(t('form.sub'))}</p>
      ${showGameSelect ? `
      <div class="field">
        <label for="${id}-game">${esc(t('form.game'))}</label>
        <select class="select" id="${id}-game" name="game">
          ${opts.map(([v, l]) => `<option value="${esc(v)}" ${v === game ? 'selected' : ''}>${esc(l)}</option>`).join('')}
        </select>
      </div>` : `<input type="hidden" name="game" value="${esc(game)}">`}
      <div class="field" data-field="rating">
        <span class="lbl">${esc(t('form.rating'))}</span>
        <div class="star-input" role="radiogroup" aria-label="${esc(t('form.rating'))}">
          ${[1, 2, 3, 4, 5].map((n) => `<button type="button" role="radio" aria-checked="false" aria-label="${n}" data-star="${n}">${ICONS.star}</button>`).join('')}
        </div>
        <input type="hidden" name="rating" value="">
        <p class="field-error">${esc(t('form.err.rating'))}</p>
      </div>
      <div class="field" data-field="category">
        <span class="lbl">${esc(t('form.type'))}</span>
        <div class="pill-radios">
          ${['like', 'bug', 'suggestion'].map((c, i) => `
            <input type="radio" name="category" id="${id}-c${i}" value="${c}" ${c === 'like' ? 'checked' : ''}>
            <label for="${id}-c${i}">${CAT_ICON[c]}${esc(t('cat.' + c + '.long'))}</label>`).join('')}
        </div>
        <p class="field-error">${esc(t('form.err.type'))}</p>
      </div>
      <div class="field">
        <label for="${id}-name">${esc(t('form.name'))} <span class="opt">${esc(t('form.optional'))}</span></label>
        <input class="input" id="${id}-name" name="name" maxlength="40" autocomplete="nickname" placeholder="${esc(t('form.name.ph'))}">
      </div>
      <div class="field" data-field="message">
        <label for="${id}-msg">${esc(t('form.message'))}</label>
        <textarea class="textarea" id="${id}-msg" name="message" maxlength="1000" placeholder="${esc(t('form.msg.ph'))}"></textarea>
        <div class="counter"><span data-count>0</span>/1000</div>
        <p class="field-error">${esc(t('form.err.message'))}</p>
      </div>
      <div class="hp" aria-hidden="true"><label>Website <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
      <button class="btn btn-primary btn-block" type="submit">${esc(t('form.send'))}</button>
    </form>`;
  }

  /** Wires star input, validation, submit. onSent(review) is called after success. */
  function bindFeedbackForm(form, onSent) {
    const ratingInput = $('input[name=rating]', form);
    const stars = $$('[data-star]', form);
    const paint = (n) => stars.forEach((s) => { s.classList.toggle('on', +s.dataset.star <= n); s.setAttribute('aria-checked', String(+s.dataset.star === n)); });
    stars.forEach((s) => s.addEventListener('click', () => { ratingInput.value = s.dataset.star; paint(+s.dataset.star); $('[data-field=rating]', form).classList.remove('invalid'); }));
    const ta = $('textarea', form);
    ta.addEventListener('input', () => { $('[data-count]', form).textContent = ta.value.length; $('[data-field=message]', form).classList.remove('invalid'); });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = Object.fromEntries(new FormData(form));
      let ok = true;
      const mark = (name, bad) => { $(`[data-field=${name}]`, form).classList.toggle('invalid', bad); if (bad) ok = false; };
      mark('rating', !(+fd.rating >= 1 && +fd.rating <= 5));
      mark('message', String(fd.message || '').trim().length < 3);
      if (!ok) { const bad = $('.invalid', form); bad && bad.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }

      const btn = $('button[type=submit]', form);
      btn.disabled = true; btn.textContent = t('form.sending');
      try {
        const res = await api('/api/reviews', { method: 'POST', body: fd });
        toast(t('form.thanks'));
        form.reset(); paint(0); ratingInput.value = ''; $('[data-count]', form).textContent = '0';
        if (res.review) onSent && onSent(res.review);
      } catch (err) {
        toast(err.status === 429 ? t('form.limit') : t('form.fail'));
      } finally {
        btn.disabled = false; btn.textContent = t('form.send');
      }
    });
  }

  /* ---------------------------------------------------------------- pages */
  const loading = () => { app.innerHTML = '<div class="loader"><div class="spinner" aria-label="Loading"></div></div>'; };
  const failed = () => {
    app.innerHTML = `<div class="notfound wrap"><h1>:(</h1><p>${esc(t('err.load'))}</p><button class="btn btn-primary" id="retryBtn" type="button">${esc(t('err.retry'))}</button></div>`;
    const b = $('#retryBtn'); if (b) b.addEventListener('click', () => route());
  };

  let livePoll = null;
  const stopPolling = () => { clearInterval(livePoll); livePoll = null; };

  /* ---- Home */
  async function homePage() {
    loading();
    let games, stats, reviews;
    try {
      [games, stats, reviews] = await Promise.all([getGames(true), api('/api/stats'), api('/api/reviews?limit=4')]);
    } catch { return failed(); }
    const [pic, bounce] = [games.find((g) => g.slug === 'peace-in-colors'), games.find((g) => g.slug === 'bounce-up')];

    app.innerHTML = `
    <section class="hero">
      <div class="wrap hero-grid">
        <div>
          <span class="pill"><span class="dot"></span>${esc(t('hero.pill'))}</span>
          <h1>${t('hero.h1')}</h1>
          <p class="lead">${esc(t('hero.lead'))}</p>
          <div class="hero-actions">
            <a href="#games" class="btn btn-primary" data-scroll>${ICONS.pad}${esc(t('hero.explore'))}</a>
            <a href="/feedback" class="btn btn-ghost" data-link>${ICONS.msg}${esc(t('hero.feedback'))}</a>
          </div>
          <div class="hero-stats">
            <div><div class="stat-label">${esc(t('stat.games'))}</div><div class="stat-value" id="stGames">${stats.games}</div></div>
            <div><div class="stat-label">${esc(t('stat.reviews'))}</div><div class="stat-value" id="stReviews">${stats.reviews}</div></div>
            <div><div class="stat-label">${esc(t('stat.rating'))}</div><div class="stat-value" id="stAvg">${fmtAvg(stats.avg)}${ICONS.star}</div></div>
          </div>
        </div>
        <div class="hero-card" aria-hidden="false">
          <div class="wood"><img src="/img/logo-wood.webp" alt="RootsON Games logo" width="900" height="900" fetchpriority="high"></div>
          ${pic ? `<a class="game-chip one float-a" href="/games/${pic.slug}" data-link><img src="${esc(pic.icon)}" alt="" width="84" height="84">${esc(pic.name)}</a>` : ''}
          ${bounce ? `<a class="game-chip two float-b" href="/games/${bounce.slug}" data-link><img src="${esc(bounce.icon)}" alt="" width="84" height="84">${esc(bounce.name)}</a>` : ''}
        </div>
      </div>
    </section>

    <section class="section mission" id="about-mission">
      <div class="wrap">
        <span class="eyebrow">${esc(t('mission.eyebrow'))}</span>
        <h2 class="section-title">${esc(t('mission.title'))}</h2>
        <p class="section-lead">${esc(t('mission.lead'))}</p>
        <a href="/about" class="text-link" data-link>${esc(t('mission.more'))} ${ICONS.arrow}</a>
        <div class="mission-grid">
          <div class="value-card"><div class="value-icon green">${ICONS.leaf}</div><h3>${esc(t('val.clean'))}</h3><p>${esc(t('val.clean.p'))}</p></div>
          <div class="value-card"><div class="value-icon blue">${ICONS.book}</div><h3>${esc(t('val.edu'))}</h3><p>${esc(t('val.edu.p'))}</p></div>
          <div class="value-card"><div class="value-icon yellow">${ICONS.sparkle}</div><h3>${esc(t('val.fun'))}</h3><p>${esc(t('val.fun.p'))}</p></div>
        </div>
      </div>
    </section>

    <section class="section games-section" id="games">
      <div class="wrap">
        <span class="eyebrow green">${esc(t('games.eyebrow'))}</span>
        <h2 class="section-title">${esc(t('games.title'))}</h2>
        <p class="section-lead">${esc(t('games.lead'))}</p>
        <div class="games-grid">${games.map(gameCardHTML).join('')}</div>
      </div>
    </section>

    <section class="section reviews-section">
      <div class="wrap">
        <div class="live-head"><h2>${esc(t('reviews.title'))}</h2><span class="live-badge"><i></i>${esc(t('reviews.live'))}</span></div>
        <div class="review-list" id="homeReviews">${reviews.items.length ? reviews.items.map((r) => reviewHTML(r, games)).join('') : `<div class="empty">${esc(t('reviews.empty'))}</div>`}</div>
        <div class="after-list"><a href="/feedback" class="btn btn-dark" data-link>${esc(t('reviews.all'))} ${ICONS.arrow}</a></div>
      </div>
    </section>`;

    // live refresh
    livePoll = setInterval(async () => {
      if (document.hidden) return;
      try {
        const [s, r, gs] = await Promise.all([api('/api/stats'), api('/api/reviews?limit=4'), getGames(true)]);
        const set = (id, v) => { const el = $(id); if (el) el.innerHTML = v; };
        set('#stGames', s.games); set('#stReviews', s.reviews); set('#stAvg', fmtAvg(s.avg) + ICONS.star);
        const box = $('#homeReviews');
        if (box && r.items.length) box.innerHTML = r.items.map((x) => reviewHTML(x, gs)).join('');
      } catch { /* ignore transient errors */ }
    }, 45000);

    if (wantGames()) scrollToId('games');
  }

  function gameCardHTML(g) {
    const l = loc(g);
    return `
    <article class="game-card">
      <a class="banner" href="/games/${esc(g.slug)}" data-link tabindex="-1" aria-hidden="true">
        <img src="${esc(g.banner)}" alt="" loading="lazy" decoding="async" width="1024" height="500">
        <span class="badge-float">${esc(t('games.beta'))}</span>
      </a>
      <div class="icon-badge"><img src="${esc(g.icon)}" alt="${esc(g.name)}" width="96" height="96" loading="lazy"></div>
      <div class="body">
        <div class="meta-row">
          <span class="chip chip-genre ${g.theme === 'warm' ? 'warm' : ''}">${esc(g.genres.join(' · '))}</span>
          <span class="rate"><span class="stars">${ICONS.star}</span>${fmtAvg(g.stats.avg)} <span class="count">(${g.stats.count})</span></span>
        </div>
        <h3>${esc(g.name)}</h3>
        <p class="short">${esc(l.short)}</p>
        <a class="btn btn-dark" href="/games/${esc(g.slug)}" data-link>${esc(t('games.view'))} ${ICONS.out}</a>
      </div>
    </article>`;
  }

  /* ---- Game detail */
  async function gamePage(slug) {
    loading();
    let g, reviews, games;
    try {
      [g, reviews, games] = await Promise.all([api('/api/games/' + encodeURIComponent(slug)), api(`/api/reviews?game=${encodeURIComponent(slug)}&limit=6`), getGames()]);
    } catch (e) { return e.status === 404 ? notFoundPage() : failed(); }
    document.title = `${g.name} — RootsON Games`;
    const l = loc(g);
    const s = g.stats;
    const warm = g.theme === 'warm';
    const reviewsLabel = s.count === 1 ? t('game.review1') : t('game.reviews');
    const maxN = Math.max(1, ...Object.values(s.distribution));

    const trailerInner = g.trailer
      ? `<video controls playsinline preload="metadata" ${g.trailerPoster ? `poster="${esc(g.trailerPoster)}"` : ''} src="${esc(g.trailer)}"></video>`
      : `<button class="poster" type="button" id="trailerSoon" aria-label="${esc(t('game.trailer'))}" style="background-image:linear-gradient(180deg,rgba(0,0,0,0) 55%,rgba(0,0,0,.45)),url('${esc(g.icon)}')">
           <span class="play-circle">${ICONS.play}</span>
           <span class="soon-note">${esc(t('game.trailer.soon'))}</span>
         </button>`;

    app.innerHTML = `
    <section class="game-hero ${warm ? 'warm' : ''}">
      <div class="wrap">
        <a href="/#games" class="back" data-link>${ICONS.back}${esc(t('game.back'))}</a>
        <div class="game-head">
          <div class="big-icon"><img src="${esc(g.icon)}" alt="${esc(g.name)}" width="176" height="176"></div>
          <h1>${esc(g.name)}</h1>
          <span class="dev">RootsON Games ${ICONS.verified}</span>
          <p class="tagline">${esc(l.tagline)}</p>
          <div class="chip-row"><span class="chip chip-beta">${esc(t('game.beta').toUpperCase())}</span><span class="chip chip-genre ${warm ? 'warm' : ''}">${esc(g.genres.join(' · '))}</span></div>
        </div>
        <div class="facts">
          <div class="fact"><b>${fmtAvg(s.avg)} <span class="st">${ICONS.star}</span></b><span id="factCount">${s.count} ${esc(reviewsLabel)}</span></div>
          <div class="fact"><b>${ICONS.users}${esc(t('game.beta'))}</b><span>${esc(t('game.open'))}</span></div>
          <div class="fact"><b>${esc(g.ageRating === 'Everyone' ? (lang === 'ro' ? 'Toți' : 'Everyone') : g.ageRating)}</b><span>${esc(t('game.rated'))}</span></div>
        </div>
        <div class="cta">
          <button class="btn btn-primary btn-block" id="playBtn" type="button"><span class="play">${ICONS.play}</span>${esc(t('game.play'))}</button>
          <button class="btn btn-ghost btn-block" id="shareBtn" type="button">${ICONS.share}${esc(t('game.share'))}</button>
        </div>
      </div>
    </section>

    <div class="wrap">
      <section class="block">
        <h2>${esc(t('game.shots'))}</h2>
        <div class="shots">${g.screenshots.map((u, i) => `<img src="${esc(u)}" alt="${esc(g.name)} ${i + 1}" loading="lazy" decoding="async">`).join('')}</div>
      </section>

      <section class="block">
        <h2>${esc(t('game.trailer'))}</h2>
        <div class="trailer-box ${warm ? 'warm' : ''}"><div class="phone">${trailerInner}</div></div>
      </section>

      <section class="block about">
        <h2>${esc(t('game.about'))}</h2>
        ${l.about.map((p) => `<p>${esc(p)}</p>`).join('')}
        <div class="tag-row">${l.tags.map((x) => `<span class="chip chip-outline">${esc(x)}</span>`).join('')}</div>
        <div class="feature-list">
          ${l.features.map(([h, p], i) => `<div class="feature"><div class="num n${i + 1}">${i + 1}</div><div><h3>${esc(h)}</h3><p>${esc(p)}</p></div></div>`).join('')}
        </div>
      </section>

      <section class="block" id="ratings">
        <h2>${esc(t('game.ratings'))}</h2>
        <div class="rating-card">
          <div class="rating-big"><div class="num" id="avgNum">${fmtAvg(s.avg)}</div>${starsHTML(s.avg)}<small id="avgCount">${s.count} ${esc(reviewsLabel)}</small></div>
          <div class="bars" id="bars">${barsHTML(s.distribution, maxN)}</div>
        </div>
      </section>

      <section class="block" id="leave-feedback">
        ${feedbackFormHTML({ game: slug, games, showGameSelect: false, id: 'gameForm' })}
      </section>

      <section class="block page-body">
        <div class="live-head"><h2>${esc(t('reviews.title'))}</h2><span class="live-badge"><i></i>${esc(t('reviews.live'))}</span></div>
        <div class="review-list" id="gameReviews"></div>
        <div class="more" id="moreWrap" hidden><button class="btn btn-ghost" id="moreBtn" type="button">${esc(t('reviews.more'))}</button></div>
      </section>
    </div>`;

    /* reviews list with pagination */
    const list = $('#gameReviews');
    let shown = 0, total = reviews.total;
    const renderItems = (items, append) => {
      if (!append) list.innerHTML = '';
      if (!items.length && !append) { list.innerHTML = `<div class="empty">${esc(t('reviews.empty'))}</div>`; }
      list.insertAdjacentHTML('beforeend', items.map((r) => reviewHTML(r, games)).join(''));
      $('#moreWrap').hidden = shown >= total;
    };
    shown = reviews.items.length; renderItems(reviews.items, false);
    $('#moreBtn').addEventListener('click', async () => {
      const r = await api(`/api/reviews?game=${encodeURIComponent(slug)}&limit=6&offset=${shown}`);
      shown += r.items.length; total = r.total; renderItems(r.items, true);
    });

    const refreshStats = async () => {
      const fresh = await api('/api/games/' + encodeURIComponent(slug));
      const st = fresh.stats; const lab = st.count === 1 ? t('game.review1') : t('game.reviews');
      $('#factCount').textContent = `${st.count} ${lab}`;
      $('#avgNum').textContent = fmtAvg(st.avg);
      $('#avgCount').textContent = `${st.count} ${lab}`;
      $('#bars').innerHTML = barsHTML(st.distribution, Math.max(1, ...Object.values(st.distribution)));
      const fb = $('.fact b'); if (fb) fb.innerHTML = `${fmtAvg(st.avg)} <span class="st">${ICONS.star}</span>`;
    };

    bindFeedbackForm($('#gameForm'), async () => {
      const r = await api(`/api/reviews?game=${encodeURIComponent(slug)}&limit=${Math.max(6, shown + 1)}`);
      shown = r.items.length; total = r.total; renderItems(r.items, false);
      refreshStats().catch(() => {});
      $('#ratings').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    livePoll = setInterval(async () => {
      if (document.hidden) return;
      try {
        const r = await api(`/api/reviews?game=${encodeURIComponent(slug)}&limit=${Math.max(6, shown)}`);
        if (r.total !== total) { shown = r.items.length; total = r.total; renderItems(r.items, false); refreshStats(); }
      } catch { /* ignore */ }
    }, 45000);

    /* actions */
    $('#playBtn').addEventListener('click', () => playGame(g));
    $('#shareBtn').addEventListener('click', async () => {
      const url = location.href;
      try {
        if (navigator.share) { await navigator.share({ title: g.name + ' — RootsON Games', text: l.tagline, url }); return; }
        await navigator.clipboard.writeText(url); toast(t('game.copied'));
      } catch { /* user cancelled */ }
    });
    const soon = $('#trailerSoon'); if (soon) soon.addEventListener('click', () => toast(t('game.trailer.soon')));
  }

  const barsHTML = (dist, max) => [5, 4, 3, 2, 1].map((n) => `<div class="bar-row"><span>${n}</span><div class="bar"><i style="width:${Math.round((dist[n] / max) * 100)}%"></i></div></div>`).join('');

  function playGame(g) {
    const ov = $('#overlay');
    if (g.playUrl && g.playKind === 'external') { window.open(g.playUrl, '_blank', 'noopener'); return; }
    if (g.playUrl && g.playKind === 'embedded') {
      const el = document.createElement('div');
      el.className = 'player';
      el.innerHTML = `<div class="player-bar"><strong>${esc(g.name)}</strong><span><a href="${esc(g.playUrl)}" target="_blank" rel="noopener">${esc(t('play.newtab'))}</a> <button type="button" id="closePlayer">${esc(t('play.close'))}</button></span></div><iframe src="${esc(g.playUrl)}" allow="fullscreen; autoplay; gamepad" title="${esc(g.name)}"></iframe>`;
      document.body.appendChild(el);
      document.body.style.overflow = 'hidden';
      $('#closePlayer', el).addEventListener('click', () => { el.remove(); document.body.style.overflow = ''; });
      return;
    }
    ov.hidden = false;
    ov.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mTitle"><img src="${esc(g.icon)}" alt=""><h3 id="mTitle">${esc(t('play.title'))}</h3><p>${esc(t('play.msg'))}</p><button class="btn btn-primary" type="button" id="closeModal">${esc(t('play.ok'))}</button></div>`;
    const close = () => { ov.hidden = true; ov.innerHTML = ''; };
    $('#closeModal').addEventListener('click', close);
    ov.addEventListener('click', (e) => { if (e.target === ov) close(); }, { once: true });
    $('#closeModal').focus();
  }
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const ov = $('#overlay'); if (!ov.hidden) { ov.hidden = true; ov.innerHTML = ''; }
    const pl = $('.player'); if (pl) { pl.remove(); document.body.style.overflow = ''; }
  });

  /* ---- Global feedback page */
  async function feedbackPage() {
    loading();
    let games, reviews;
    try { [games, reviews] = await Promise.all([getGames(), api('/api/reviews?limit=8')]); } catch { return failed(); }
    app.innerHTML = `
    <section class="page-head"><div class="wrap"><span class="eyebrow green">${esc(t('fb.eyebrow'))}</span><h1>${esc(t('fb.title'))}</h1><p>${esc(t('fb.lead'))}</p></div></section>
    <div class="wrap page-body">
      <div class="two-col">
        <div>${feedbackFormHTML({ game: 'general', games, showGameSelect: true, id: 'globalForm' })}</div>
        <div>
          <div class="live-head"><h2>${esc(t('fb.recent'))}</h2><span class="live-badge"><i></i>${esc(t('reviews.live'))}</span></div>
          <div class="review-list" id="fbList"></div>
          <div class="more" id="fbMoreWrap" hidden><button class="btn btn-ghost" id="fbMore" type="button">${esc(t('reviews.more'))}</button></div>
        </div>
      </div>
    </div>`;
    const list = $('#fbList');
    let shown = reviews.items.length, total = reviews.total;
    const render = (items, append) => {
      if (!append) list.innerHTML = items.length ? '' : `<div class="empty">${esc(t('reviews.empty'))}</div>`;
      list.insertAdjacentHTML('beforeend', items.map((r) => reviewHTML(r, games)).join(''));
      $('#fbMoreWrap').hidden = shown >= total;
    };
    render(reviews.items, false);
    $('#fbMore').addEventListener('click', async () => {
      const r = await api(`/api/reviews?limit=8&offset=${shown}`); shown += r.items.length; total = r.total; render(r.items, true);
    });
    bindFeedbackForm($('#globalForm'), async () => {
      const r = await api(`/api/reviews?limit=${Math.max(8, shown + 1)}`); shown = r.items.length; total = r.total; render(r.items, false);
    });
    livePoll = setInterval(async () => {
      if (document.hidden) return;
      try { const r = await api(`/api/reviews?limit=${Math.max(8, shown)}`); if (r.total !== total) { shown = r.items.length; total = r.total; render(r.items, false); } } catch { /* ignore */ }
    }, 45000);
  }

  /* ---- About */
  function aboutPage() {
    app.innerHTML = `
    <section class="page-head"><div class="wrap"><span class="eyebrow">${esc(t('about.eyebrow'))}</span><h1>${esc(t('about.title'))}</h1><p>${esc(t('about.lead'))}</p></div></section>
    <div class="wrap page-body">
      <div class="two-col">
        <div class="prose"><p>${esc(t('about.p1'))}</p><p>${esc(t('about.p2'))}</p><p>${esc(t('about.p3'))}</p>
          <a href="/feedback" class="btn btn-primary" data-link>${ICONS.msg}${esc(t('about.cta'))}</a></div>
        <div class="mission-grid stack-cards">
          <div class="value-card"><div class="value-icon green">${ICONS.leaf}</div><h3>${esc(t('val.clean'))}</h3><p>${esc(t('val.clean.p'))}</p></div>
          <div class="value-card"><div class="value-icon blue">${ICONS.book}</div><h3>${esc(t('val.edu'))}</h3><p>${esc(t('val.edu.p'))}</p></div>
          <div class="value-card"><div class="value-icon yellow">${ICONS.sparkle}</div><h3>${esc(t('val.fun'))}</h3><p>${esc(t('val.fun.p'))}</p></div>
        </div>
      </div>
    </div>`;
  }

  /* ---- Admin */
  function adminPage() {
    const token = () => { try { return sessionStorage.getItem('adm') || ''; } catch { return ''; } };
    const setToken = (v) => { try { v ? sessionStorage.setItem('adm', v) : sessionStorage.removeItem('adm'); } catch { /* ignore */ } };
    const auth = () => ({ Authorization: 'Bearer ' + token() });

    const loginView = (msg) => {
      app.innerHTML = `
      <section class="page-head"><div class="wrap"><span class="eyebrow">${esc(t('admin.title'))}</span><h1>${esc(t('admin.title'))}</h1><p>${esc(t('admin.lead'))}</p></div></section>
      <div class="wrap page-body"><form class="form-card login-box" id="loginForm">
        <div class="field" style="margin-top:0"><label for="pw">${esc(t('admin.pw'))}</label><input class="input" id="pw" type="password" autocomplete="current-password" required></div>
        <p class="field-error" style="display:${msg ? 'block' : 'none'}">${esc(msg || '')}</p>
        <button class="btn btn-primary btn-block" type="submit">${esc(t('admin.login'))}</button></form></div>`;
      $('#loginForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        try { const r = await api('/api/admin/login', { method: 'POST', body: { password: $('#pw').value } }); setToken(r.token); listView(); }
        catch { loginView(t('admin.wrong')); }
      });
    };

    const listView = async () => {
      let data, games;
      try { [data, games] = await Promise.all([api('/api/admin/reviews', { headers: auth() }), getGames()]); }
      catch (e) { if (e.status === 401) { setToken(''); return loginView(); } return failed(); }
      app.innerHTML = `
      <section class="page-head"><div class="wrap"><span class="eyebrow">${esc(t('admin.title'))}</span><h1>${esc(t('admin.title'))}</h1><p>${data.items.length} ${esc(t('admin.total'))}</p>
        <p class="after-list"><button class="btn-sm" id="logout" type="button">${esc(t('admin.logout'))}</button></p></div></section>
      <div class="wrap page-body"><div class="admin-table">
        ${data.items.map((r) => `
          <div class="admin-row ${r.hidden ? 'hidden-row' : ''}" data-id="${r.id}">
            <div class="top"><strong>${esc(r.author_name || '—')}</strong>${starsHTML(r.rating)}
              <span class="chip chip-${esc(r.category)}">${esc(t('cat.' + r.category))}</span>
              <span class="chip chip-game">${esc(gameName(r.game_slug, games))}</span>
              <time>${esc(new Date(r.created_at).toLocaleString(lang === 'ro' ? 'ro-RO' : 'en-GB'))}</time>
              ${r.hidden ? `<em>(${esc(t('admin.hidden'))})</em>` : ''}</div>
            <p style="white-space:pre-line;overflow-wrap:anywhere">${esc(r.message)}</p>
            <div class="actions"><button class="btn-sm" data-act="toggle" data-hidden="${r.hidden ? 0 : 1}" type="button">${esc(r.hidden ? t('admin.show') : t('admin.hide'))}</button>
              <button class="btn-sm danger" data-act="delete" type="button">${esc(t('admin.delete'))}</button></div>
          </div>`).join('')}
      </div></div>`;
      $('#logout').addEventListener('click', () => { setToken(''); gamesCache = null; loginView(); });
      $('.admin-table').addEventListener('click', async (e) => {
        const b = e.target.closest('button[data-act]'); if (!b) return;
        const id = b.closest('.admin-row').dataset.id;
        try {
          if (b.dataset.act === 'delete') { if (!confirm(t('admin.confirm'))) return; await api('/api/admin/reviews/' + id, { method: 'DELETE', headers: auth() }); }
          else await api('/api/admin/reviews/' + id, { method: 'PATCH', headers: auth(), body: { hidden: b.dataset.hidden === '1' } });
          gamesCache = null; listView();
        } catch (err) { if (err.status === 401) { setToken(''); loginView(); } else toast(t('form.fail')); }
      });
    };

    token() ? listView() : loginView();
  }

  function notFoundPage() {
    app.innerHTML = `<div class="notfound wrap"><h1>404</h1><h2>${esc(t('nf.title'))}</h2><p>${esc(t('nf.text'))}</p><a href="/" class="btn btn-primary" data-link>${esc(t('nf.home'))}</a></div>`;
  }

  /* ---------------------------------------------------------------- router */
  function scrollToId(id) {
    const el = document.getElementById(id);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }

  function setActiveNav(name) {
    $$('#mainNav [data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === name));
  }

  async function route() {
    stopPolling();
    const path = curPath();
    document.title = 'RootsON Games — Games with deep roots, made to make you smile';
    closeMenu();
    let m;
    if (path === '/') { setActiveNav(wantGames() || (!PREVIEW && location.hash === '#games') ? 'games' : 'home'); await homePage(); if (!(PREVIEW ? pendingScroll : location.hash)) window.scrollTo(0, 0); }
    else if ((m = path.match(/^\/games\/([a-z0-9-]+)$/))) { setActiveNav('games'); window.scrollTo(0, 0); await gamePage(m[1]); }
    else if (path === '/feedback') { setActiveNav('feedback'); window.scrollTo(0, 0); await feedbackPage(); }
    else if (path === '/about') { setActiveNav('about'); window.scrollTo(0, 0); aboutPage(); }
    else if (path === '/admin') { setActiveNav(''); window.scrollTo(0, 0); adminPage(); }
    else { setActiveNav(''); notFoundPage(); }
    pendingScroll = null;
    applyStaticI18n();
  }

  function navigate(url) {
    const u = new URL(url, location.origin);
    if (PREVIEW) {
      const target = u.pathname.replace(/\/+$/, '') || '/';
      if (u.hash === '#games') {
        if (curPath() === '/') { setActiveNav('games'); scrollToId('games'); closeMenu(); return; }
        pendingScroll = 'games';
      }
      const h = pathToHash(target);
      if (location.hash === h || (h === '#home' && !location.hash)) route(); else location.hash = h;
      return;
    }
    if (u.pathname === location.pathname && u.hash && (location.pathname === '/')) {
      history.pushState({}, '', u.pathname + u.hash);
      setActiveNav('games'); scrollToId(u.hash.slice(1)); closeMenu(); return;
    }
    history.pushState({}, '', u.pathname + u.hash);
    route();
  }

  document.addEventListener('click', (e) => {
    const sc = e.target.closest('a[data-scroll]');
    if (sc) { e.preventDefault(); scrollToId(sc.getAttribute('href').slice(1)); return; }
    const a = e.target.closest('a[data-link]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigate(a.getAttribute('href'));
  });
  window.addEventListener(PREVIEW ? 'hashchange' : 'popstate', route);

  /* ---------------------------------------------------------------- chrome: menu, language */
  const menuBtn = $('#menuBtn'), nav = $('#mainNav');
  function closeMenu() { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', () => { const o = nav.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', String(o)); });

  function applyStaticI18n() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $('#langToggle').textContent = lang === 'en' ? 'RO' : 'EN';
    $('#year').textContent = new Date().getFullYear();
  }
  $('#langToggle').addEventListener('click', () => {
    lang = lang === 'en' ? 'ro' : 'en';
    try { localStorage.setItem('lang', lang); } catch { /* ignore */ }
    gamesCache = null;
    route();
  });

  route();
})();
