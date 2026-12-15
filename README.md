# DMX Patch

Webová aplikácia na evidenciu svetiel a ich DMX adries.
Každé svetlo má názov, typ, počet kanálov, univerzum a štartovaciu adresu.
Aplikácia z toho vypočíta rozsah adries, ktorý svetlo zaberá.

**Stav: rozpracované.**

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
| `/#/`      | Prehľad   | počty svetiel a kanálov podľa univerza    |
| `/#/svetla`| Svetlá    | zoznam svetiel, pridanie a odstránenie    |
| `/#/patch` | DMX patch | svetlá vybraného univerza podľa adresy    |

## Hotové

- zoznam svetiel v Pinia store
- pridanie a odstránenie svetla
- výpočet rozsahu adries
- filtrovanie podľa univerza

## Treba dokončiť

- úprava existujúceho svetla
- kontrola prekrytia adries v jednom univerze
- upozornenia a stavové štítky
- uloženie dát do prehliadača
- mapa 512 kanálov univerza
