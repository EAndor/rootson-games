# Statistici din jocuri (anonime)

Jocurile, oriunde ar fi găzduite (pe site în `/play/...` sau pe alt site), trimit evenimente către `https://SITE-UL-TAU/api/track`. Adminul le arată în **Apps → fiecare joc**.

Nu se salvează: nume, email, adresă IP. Se salvează: un ID aleator per dispozitiv, țara (dedusă de Cloudflare), evenimentele jocului.

## Conectare în 2 minute

Cheia fiecărui joc o găsești în Admin → **Settings → Game tracking** (sau în `data/games.json`, câmpul `trackKey`).

```html
<script src="https://SITE-UL-TAU/sdk/rootson.js"></script>
<script>
  RootsON.init({ game: 'bounce-up', key: 'bup_f8594df8e3d9b286' });
</script>
```

Imediat apar: **jucători, sesiuni, durata medie, jucători care revin, țări**.

## Evenimente pentru analize personalizate

```js
RootsON.score(1200, 'classic');      // scor + mod de joc (opțional)  → scor maxim, top 10, distribuție
RootsON.choice('theme', 'ocean');    // preferință: categorie + alegere → grafic „Preferences · theme"
RootsON.choice('minigame', 'Orbit'); // alt grup de preferințe
RootsON.event('level_up', 5);        // orice alt eveniment (nume litere mici/cifre/_) → tabelul „Other events"
```

Pentru fiecare categorie nouă de `choice`, adminul creează automat un grafic nou. Nu trebuie schimbat nimic în site.

## Exemple pentru jocurile tale

| Joc | Ce trimiți |
|---|---|
| BOUNCE UP | `score(valoare, 'classic'/'endless')`, `choice('theme', …)`, `choice('minigame', …)`, `event('level_up', nivel)` |
| Peace in Colors | `choice('scene', 'Noah')`, `event('finished', 1)`, `choice('palette', …)` |

## Unity / Phaser / alt motor

Jocul rulează în browser (WebGL): lipești scriptul în `index.html`-ul build-ului. În Unity WebGL apelezi funcția JavaScript printr-un `.jslib`. În Phaser/HTML5 o apelezi direct. Pentru Android (Google Play) nu merge SDK-ul JS direct; se face mai târziu cu un apel HTTP la același `/api/track` (îți scriu eu codul când ajungem acolo).

## Limite și corectitudine

- Scorurile vin din joc, deci un utilizator tehnic le poate falsifica. Sunt bune pentru analiză, nu pentru clasamente cu premii.
- Un jucător = un browser/dispozitiv. Dacă își șterge datele site-ului, devine „jucător nou".
- Vizitatorii site-ului sunt numărați pe zi (identificator care se schimbă zilnic), de aceea pe „ultima lună" un om care vine 3 zile contează 3.
- Planul gratuit Cloudflare D1 are limite zilnice (le-am citit din memorie, nu le-am verificat acum). SDK-ul grupează evenimentele (câte 20 sau la 8 secunde) și trimite un semnal de prezență pe minut.
