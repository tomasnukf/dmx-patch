# DMX Patch

Webová aplikácia na evidenciu svetiel a ich DMX adries.
Každé svetlo má názov, typ, počet kanálov, univerzum a štartovaciu adresu.
Aplikácia z toho vypočíta rozsah adries, ktorý svetlo zaberá.

**Stav: rozpracované.**

**Živá verzia:** https://tomasnukf.github.io/dmx-patch/

## Technológie

- Vue.js 3 (Composition API, `<script setup>`)
- Vue Router 4
- Pinia
- Vite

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
| `/#/patch` | DMX patch | svetlá univerza a kontrola prekrytia      |

## Hotové

- zoznam svetiel v Pinia store
- pridanie, úprava a odstránenie svetla
- výpočet rozsahu adries
- filtrovanie podľa univerza
- kontrola prekrytia adries v jednom univerze
- upozornenia a stavové štítky

## Znovupoužiteľné komponenty

`PageCard`, `AlertBox`, `StatusBadge`, `FixtureTable`, `FixtureForm`, `UniverseSelect`

## Treba dokončiť

- uloženie dát do prehliadača
- mapa 512 kanálov univerza

## Nasadenie na GitHub Pages

Súbor `.github/workflows/deploy.yml` po každom pushi do vetvy `main` zostaví
aplikáciu a nasadí ju na GitHub Pages (Settings > Pages > Source: GitHub Actions).
