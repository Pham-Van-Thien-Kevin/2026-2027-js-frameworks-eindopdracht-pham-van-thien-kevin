# Apex Chairs

Een webshop voor luxe gamingstoelen, gebouwd met Vue 3 als eindopdracht voor JS Frameworks (Web Development & Design, Howest).

Het startproduct is de **Apex Racer R7 Gaming Chair** (`src/data/pham_van_thien.json`). Daarnaast staan er tien gelijkaardige stoelen in de collectie. Je kunt de collectie filteren en sorteren, per stoel een kleur en extra's kiezen, en stoelen in een winkelmandje leggen en afrekenen.

## Installeren en starten

Vereist: Node.js `^22.18.0` of `>=24.12.0`.

```sh
npm install
npm run dev
```

| Commando          | Wat het doet                                                     |
| ----------------- | ---------------------------------------------------------------- |
| `npm run dev`     | Start de ontwikkelserver op `http://localhost:5173`              |
| `npm run build`   | Controleert de types met `vue-tsc` en bouwt de site naar `dist/` |
| `npm run preview` | Toont de gebouwde site uit `dist/`                               |
| `npm run lint`    | Controleert de code met oxlint en ESLint                         |

Voor `dev` en `build` draait automatisch `scripts/generate-image-manifest.mjs`. Dat script schrijft in `src/data/image-manifest.json` welke foto's er per stoel bestaan, zodat de site geen foto's probeert te laden die er niet zijn.

## Stack

- Vue 3 met de Composition API en `<script setup lang="ts">`
- Vue Router
- TypeScript
- Vite
- Eigen CSS met design tokens in `src/styles/tokens.css`, zonder CSS-framework of UI-bibliotheek

## Pagina's

| Route              | Naam           | Pagina                                                                 |
| ------------------ | -------------- | ---------------------------------------------------------------------- |
| `/`                | `home`         | Overzicht met de uitgelichte stoelen en de filterbare collectie        |
| `/chair/:id`       | `chair-detail` | Detailpagina met galerij, kleuren, bekleding, extra's en specificaties |
| `/checkout`        | `checkout`     | Winkelmandje en bestelformulier                                        |
| `/about`           | `about`        | Over het merk en de technologie uit ons lab                            |
| `/:pathMatch(.*)*` | `not-found`    | 404-pagina                                                             |

Elke route wordt pas geladen als je ze bezoekt (lazy loading). De paginatitel komt uit `meta.title` en wordt in `router.afterEach` gezet. De detailpagina zet zelf de naam van de stoel als titel.

## Mappenstructuur

```text
public/images/        Foto's van de stoelen (per id) en van het lab
scripts/              Script dat het fotomanifest genereert
src/
  components/         35 componenten, één verantwoordelijkheid per bestand
  composables/        Herbruikbare logica: useCart, useChairs, useChairFilters, useConfigurator, useReveal
  config/             Vaste waarden: winkelmandje, checkout, foto's, navigatie, site
  data/               JSON met de stoelen en de teksten van de about-pagina
  router/             Routes
  styles/             Design tokens en basisstijlen
  types/              TypeScript-types
  utils/              Pure functies: formatteren, validatie, stoelinfo
  views/              Eén component per pagina
```

## Hoe de vereisten ingevuld zijn

| Vereiste                                           | Waar                                                                                                                                                                                                              |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Duidelijke weergave van de data                    | `ChairCard`, `SpecsTable`, `PriceSummary`, `RatingStars`, `StockBadge`                                                                                                                                            |
| Kleuren en opties bekijken en kiezen               | `ColorSwatchPicker`, `OptionSelector` en `ExtrasPicker`, aangestuurd door `useConfigurator`. Op de overzichtskaarten tonen `ColorDots` de beschikbare kleuren.                                                    |
| Overzicht, detail en checkout                      | `HomeView`, `ChairDetailView` en `CheckoutView`                                                                                                                                                                   |
| Winkelmandje                                       | `useCart` kan toevoegen, verwijderen, het aantal aanpassen (1 tot 10) en het totaal berekenen. Het mandje wordt bewaard in `localStorage` en gebruikt in `App`, `AppHeader`, `ChairDetailView` en `CheckoutView`. |
| Formulier met eigen validatie                      | `CheckoutForm` met `utils/checkout-validation.ts`: verplichte velden, getrimde invoer, eigen foutmeldingen, geen verzending bij fouten, focus op het eerste foute veld                                            |
| Filteren en sorteren met teller                    | `FilterBar` en `useChairFilters`. Het resultaat is een `computed` op een kopie van de data, de teller staat in `HomeView`. De filters staan in de URL, zodat je een gefilterde lijst kunt delen.                  |
| Minstens 9 componenten, 3 met props en 2 met emits | 35 componenten, waarvan 31 met props en 16 met emits, bv. `QuantityStepper` (`change`) en `CartItemRow` (`remove`, `update-quantity`). `DetailSection` krijgt zijn inhoud via een slot.                           |
| Responsive van 360px tot brede schermen            | Mobile-first CSS met `min-width`-breakpoints (40rem, 48rem, 64rem), grid met `auto-fill` en `clamp()` voor vloeiende tekstgroottes en marges                                                                      |

## Foto's

- **Apex Racer R7:** ✏️ _Vul aan: waar komen deze foto's vandaan?_
- **De tien andere stoelen:** hoofdfoto en zijaanzicht gegenereerd met Adobe Firefly.
- **De vier lab-foto's** op de about-pagina: gegenereerd met Adobe Firefly.

## Kritische reflectie op het gebruik van AI

> ✏️ _Deze sectie schrijf ik zelf. Vervang elke vraag door je eigen antwoord en verwijder daarna de vragen._

### Waarvoor ik AI gebruikte

- _Welke tools gebruikte je (bv. Claude Code, Adobe Firefly) en waarvoor precies?_
- _Wat deed je bewust zelf, en waarom?_

### Wat goed ging

- _Waar hielp AI je echt vooruit? Geef een concreet voorbeeld uit dit project._

### Wat misliep

- _Welke fouten maakte AI die je zelf moest opmerken of laten oplossen? Bijvoorbeeld: commits die niet op zichzelf bouwden, of Firefly-foto's die niet klopten met de beschrijving._
- _Hoe merkte je die fouten op?_

### Hoe ik AI bijstuurde

- _Welke regels legde je op (bv. in `AGENTS.md`), en waarom net die?_
- _Werkten die regels? Waar niet?_

### Begrijp ik mijn eigen code?

- _Kun je elke regel uitleggen? Welk deel vond je het moeilijkst om te begrijpen?_
- _Wat heb je bijgeleerd dat je zonder AI niet of trager had geleerd? En wat heb je net minder geleerd?_

### Mijn conclusie

- _Zou je AI volgende keer op dezelfde manier gebruiken? Wat zou je anders doen?_
- _Waar ligt voor jou de grens tussen AI als hulp en AI die het werk voor je doet?_
