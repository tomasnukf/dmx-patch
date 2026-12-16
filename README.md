# DMX Patch

Webová aplikácia na evidenciu svetiel a ich DMX adries.
Každé svetlo má názov, typ, počet kanálov, univerzum a štartovaciu adresu.
Aplikácia z toho vypočíta rozsah adries, ktorý svetlo zaberá.

**Živá verzia:** https://tomasnukf.github.io/dmx-patch/

## Technológie

- Vue.js 3 (Composition API, `<script setup>`)
- Vue Router 4
- Pinia
- Vite
- HTML5, CSS3 (vlastné štýly, tmavý motív)

## Spustenie

```bash
npm install
npm run dev
```

## Podstránky

| Adresa     | Stránka   | Čo robí                                   |
| ---------- | --------- | ----------------------------------------- |
| `/#/`      | Prehľad   | počty svetiel, kanálov a kolízií          |
| `/#/svetla`| Svetlá    | zoznam svetiel, pridanie, úprava          |
| `/#/patch` | DMX patch | svetlá univerza, kolízie, mapa kanálov    |

## Funkcie

- zoznam svetiel v Pinia store, uložený v prehliadači (`localStorage`)
- pridanie, úprava a odstránenie svetla s kontrolou vstupov
- výpočet rozsahu adries každého svetla
- kontrola prekrytia adries v jednom univerze
- mapa 512 kanálov vybraného univerza
- prehľad obsadenosti univerz

## Znovupoužiteľné komponenty

| Komponent        | Použitie                                              |
| ---------------- | ----------------------------------------------------- |
| `PageCard`       | karta sekcie so slotmi, na všetkých stránkach         |
| `StatTile`       | dlaždica s číslom na Prehľade                         |
| `AlertBox`       | upozornenie (v poriadku / varovanie)                  |
| `StatusBadge`    | štítok OK / Kolízia pri svetle aj pri univerze        |
| `UsageBar`       | obsadenosť kanálov, na Prehľade aj na DMX patchi      |
| `UniverseSelect` | výber univerza cez `v-model`, vo formulári aj patchi  |
| `FixtureTable`   | tabuľka svetiel (props + emit), na dvoch stránkach    |
| `FixtureForm`    | formulár na pridanie aj úpravu svetla                 |
| `ChannelMap`     | mapa kanálov univerza                                 |

## Nasadenie na GitHub Pages

Súbor `.github/workflows/deploy.yml` po každom pushi do vetvy `main` zostaví
aplikáciu a nasadí ju na GitHub Pages (Settings > Pages > Source: GitHub Actions).
