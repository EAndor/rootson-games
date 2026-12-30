# Securizarea adminului (Cloudflare Access) — gratis

Adminul are acum **două straturi**:

1. **Cloudflare Access** (poarta): fără să te autentifici cu emailul tău, nimeni nu poate nici măcar deschide `/admin` sau `/api/admin/*`. Un atacator nu ajunge la formularul de parolă.
2. **Parola de admin** (`ADMIN_PASSWORD`), ca al doilea strat, plus blocare după 10 încercări greșite în 15 minute.

Cost: **0 €**. Planul Free de Zero Trust acoperă până la 50 de utilizatori. La înscriere Cloudflare cere o metodă de plată, dar pe planul Free nu ești taxat.

## Ce trebuie să ai

Metoda sigură (recomandată): un **domeniu propriu** adăugat în Cloudflare (aprox. 10 €/an, de ex. `rootsongames.com`) și legat la proiectul Pages.
Pe adresa gratuită `rootson-games.pages.dev` se poate încerca la fel (vezi „Fără domeniu" mai jos), dar nu am putut verifica pe cont real că Access acceptă calea `/admin` pe `pages.dev`. De aceea există un test simplu la final.

## Pașii (cam 10 minute)

1. Dashboard Cloudflare → **Zero Trust** (meniul din stânga). Prima dată alegi un **nume de echipă** (ex. `rootson`) și planul **Free**. Adresa ta de autentificare devine `rootson.cloudflareaccess.com`.
2. **Access controls → Applications → Create new application → Self-hosted and private**.
3. Nume: `RootsON Admin`.
4. **Add public hostname**, de două ori, în aceeași aplicație:
   - Domeniul tău, cale `admin*`  (ex. `rootsongames.com/admin*`)
   - Același domeniu, cale `api/admin*`
5. **Policies → Add policy**: nume `Doar eu`, acțiune **Allow**, regulă **Emails** = adresa ta de email. Metoda de autentificare: **One-time PIN** (primești un cod pe email) sau Google, dacă îl conectezi.
6. Salvează. Deschide aplicația și copiază **Application Audience (AUD) Tag**.
7. Cloudflare → Workers & Pages → proiectul **Pages** `rootson-games` → **Settings → Variables and secrets** → adaugă (tip *Text*):
   - `ACCESS_TEAM_DOMAIN` = `rootson.cloudflareaccess.com` (echipa ta)
   - `ACCESS_AUD` = tag-ul copiat la pasul 6
8. **Deployments → Retry deployment** (sau un commit nou) ca să se aplice variabilele.

## Testul (obligatoriu)

1. Deschide `https://domeniul-tau/admin/` într-o fereastră **privată**. Trebuie să apară întâi pagina Cloudflare Access (cer email, cod PIN). Dacă vezi direct formularul de parolă, Access nu protejează calea: verifică pașii 3–5.
2. După autentificare vezi formularul de parolă al adminului.
3. În Admin → **Settings**: „Cloudflare Access: ACTIV" și emailul tău. Mesajul apare doar dacă API-ul a verificat semnătura tokenului Cloudflare.
4. Dacă setezi `ACCESS_*` fără aplicația Access creată, adminul răspunde „Access necesar" și nu te lasă să intri. Ștergi cele două variabile și redeploy.

## Fără domeniu (doar pages.dev)

Zero Trust → Applications → aplicație self-hosted cu hostname `rootson-games.pages.dev` și căile de mai sus. Dacă Cloudflare nu o acceptă, rămâi pe: parolă lungă (20+ caractere, generată de un manager de parole) + limitarea de încercări. Cumpără domeniul când ajungi la date sensibile reale.

## Alte reguli simple

- Parola de admin: minim 20 de caractere, unică, doar în Cloudflare (secret), niciodată într-un fișier.
- Nu pune în joc nimic secret: cheia din SDK e publică și doar identifică jocul.
- Repo-ul GitHub e public: cheile de joc din `data/games.json` se văd, dar nu dau acces la admin și nu pot citi date, doar trimite evenimente.
- Dacă vrei un repo privat, se poate (Cloudflare Pages merge și cu repo privat).
- Adminul este exclus din Google (`noindex` + `robots.txt`).
