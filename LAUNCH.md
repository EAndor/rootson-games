# RootsON Games — ghid de lansare (gratuit)

Site-ul rulează pe **Cloudflare** (Pages + D1). Nu ai server de ținut pornit și nu adoarme.

## Cât costă

| Ce | Cost |
|---|---|
| Hosting site + funcții API + bază de date (Cloudflare) | **0 lei**, în limitele gratuite* |
| Adresă `rootson-games.pages.dev` | **gratis** |
| Domeniu propriu (ex. `rootsongames.com`), opțional | aprox. 10 USD/an, la preț de cost prin Cloudflare Registrar |
| Cont de dezvoltator Google Play, doar dacă nu-l ai deja | 25 USD, o singură dată |

\* Planul gratuit Cloudflare include aproximativ 100.000 de cereri API pe zi și 5 milioane de citiri din baza de date pe zi. Pentru o beta e mai mult decât suficient. Verifică cifrele actuale pe cloudflare.com/plans, pentru că se pot schimba.

## Pași (o singură dată, ~15 minute)

Ai nevoie de Node.js 18+ (nodejs.org) și de un cont gratuit pe dash.cloudflare.com.

**1. Instalează dependențele** (din folderul proiectului)
```
npm install
```

**2. Conectează-te la Cloudflare** (se deschide browserul)
```
npx wrangler login
```

**3. Creează baza de date**
```
npx wrangler d1 create rootson-db
```
Comanda afișează un `database_id`. Copiază-l în fișierul `wrangler.toml`, în locul textului `PUNE-AICI-ID-UL-DIN-PASUL-4`.

**4. Creează tabelele** în baza de date reală
```
npm run db:remote
```

**5. Creează proiectul de site**
```
npx wrangler pages project create rootson-games --production-branch main
```
Dacă numele e luat, alege altul (ex. `rootson-games-ro`) și schimbă-l și în `package.json`, în scriptul `deploy`, și în `wrangler.toml`, la `name`.

**6. Pune parola de admin** (alege una lungă; nu o scrie în niciun fișier)
```
npx wrangler pages secret put ADMIN_PASSWORD --project-name rootson-games
```

**7. Publică site-ul**
```
npm run deploy
```
La final primești adresa: `https://rootson-games.pages.dev`.

**8. Verifică**
- Deschide adresa, intră pe un joc, trimite un feedback de test.
- Intră pe `adresa-ta/admin` cu parola de la pasul 6 și șterge feedback-ul de test.
- Dacă pe site apare eroarea „Could not load the page” și `adresa-ta/api/games` răspunde `database_not_configured`, deschide dash.cloudflare.com → Workers & Pages → proiectul tău → Settings → Bindings → Add → D1 database. Numește-l `DB`, alege `rootson-db` și rulează iar `npm run deploy`.

## După lansare

**Actualizezi site-ul:** schimbi fișierele și rulezi din nou `npm run deploy`. Feedback-ul din baza de date rămâne.

**Adaugi un joc jucabil în browser:** pune build-ul web în `public/play/bounce-up/index.html` (cu tot ce îi trebuie alături). În `data/games.json`, la jocul respectiv, setezi:
```
"playUrl": "/play/bounce-up/index.html"
```
Butonul „Play now” îl deschide automat pe tot ecranul.

**Trimiți testerii pe Google Play:** în `data/games.json` pui linkul de testare în loc: `"playUrl": "https://play.google.com/apps/testing/..."`. Butonul se deschide într-o filă nouă.

**Trailer și capturi de ecran:** pune fișierele în `public/media/bounce-up/` și în `data/games.json` setezi:
```
"trailer": "/media/bounce-up/trailer.mp4",
"trailerPoster": "/media/bounce-up/poster.jpg",
"screenshots": ["/media/bounce-up/s1.png", "/media/bounce-up/s2.png"]
```
Un fișier poate avea cel mult 25 MB pe Cloudflare Pages, deci comprimă trailerul sub această limită.

**Textele jocurilor** (engleză și română) sunt tot în `data/games.json`. Textele lui Peace in Colors și cele 3 „features” sunt scrise de mine ca punct de plecare, așa că înlocuiește-le cu ale tale.

**Domeniu propriu:** în Cloudflare → Workers & Pages → proiectul → Custom domains → Set up a domain. Dacă domeniul e cumpărat tot de la Cloudflare, se configurează singur.

**Imagine la distribuire pe rețele sociale:** în `public/index.html` schimbă `content="/img/og.jpg"` în adresa completă, ex. `https://rootson-games.pages.dev/img/og.jpg`, apoi rulezi `npm run deploy`.

**Moderare:** feedback-ul rău intenționat îl ascunzi sau îl ștergi din `/admin`. Pe trimitere există protecție anti-spam (câmp ascuns și limită de 6 mesaje la 10 minute per persoană).

## Rulare pe calculatorul tău (pentru teste)
```
npm run db:local
npm run dev
```
Se deschide pe `http://localhost:8788`, cu parola de admin `parola-locala`.

## De avut în vedere
- **Politică de confidențialitate:** site-ul colectează mesaje și nume opționale, iar Google Play cere un link către politica de confidențialitate pentru aplicații. Merită adăugată o pagină `/privacy` înainte de promovare.
- **Fără recenzii false:** în versiunea de lansare baza de date pornește goală. Recenziile din previzualizare erau doar demo.

---

## Adăugat: admin securizat + statistici din jocuri

- Securitate admin (Cloudflare Access, gratis): vezi `SECURITY-ADMIN.md`.
- Conectarea jocurilor la statistici: vezi `GAME-ANALYTICS.md`.
- După actualizare rulezi din nou `schema.sql` în D1 Console (adaugă tabelele `page_views` și `events`; e sigur de rulat din nou, nu șterge nimic).
- Adminul este acum la `/admin/` (pagină separată), nu în site.
