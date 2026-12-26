# Apex Chairs

Een webshop voor luxe gamingstoelen, gebouwd met Vue 3 als eindopdracht voor JS Frameworks (Web Development & Design, Howest).

Het startproduct is de **Apex Racer R7 Gaming Chair** (`src/data/pham_van_thien.json`). Daarnaast staan er tien gelijkaardige stoelen in de collectie. Je kunt de collectie filteren en sorteren, per stoel een kleur en extra's kiezen, en stoelen in een winkelmandje leggen en afrekenen.

De volledige commitgeschiedenis staat op [GitHub](https://github.com/Pham-Van-Thien-Kevin/2026-2027-js-frameworks-eindopdracht-pham-van-thien-kevin/commits/main).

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

- **Apex Racer R7:** de foto's zijn met AI gegenereerd op basis van stockfoto's van Adobe Stock als referentie.
- **De tien andere stoelen:** hoofdfoto en zijaanzicht gegenereerd met Adobe Firefly.
- **De vier lab-foto's** op de about-pagina: gegenereerd met Adobe Firefly.

## Kritische reflectie op mijn AI-gebruik

### Welke tools ik gebruikte en hoe

- **Claude Code** gebruikte ik om te coderen en om een design in mijn eigen stijl te maken. In `AGENTS.md` zette ik vaste regels, zodat ik ze niet telkens moest herhalen. Ik liet Claude ook na elke wijziging uitleggen wat er veranderd was en waarom.
- **Claude** hielp me met ideeën, teksten en betere prompts. Ook deze README liet ik nakijken, met de prompt "verbeter de taalfouten in mijn README".
- **Adobe Firefly** gebruikte ik voor de foto's van de stoelen en het lab.

### Wat goed werkte en wat niet

- De foto's van Gemini leken op AI-slop en die van ChatGPT vond ik niet realistisch genoeg. Met Adobe Firefly kreeg ik wel betere foto's.
- De build en lint slaagden, maar toen ik de site in de browser liet testen, bleek de 404-pagina geen opmaak te hebben. Een geslaagde build betekent dus niet dat alles goed is.
- `AGENTS.md` bevatte SEO-regels voor code die niet in het project zat. Die regels zijn verwijderd.

### Wat ik zelf aanpaste en nakeek

- Rond de productgalerij zat een gloed die niet in mijn design paste. Die liet ik verwijderen.
- Toen commits niet op zichzelf bouwden, kwam er een regel bij in `AGENTS.md`: elke commit moet `npm run build` halen.
- Ik kan grotendeels zonder AI uitleggen hoe `useCart` werkt. Voeg ik twee keer dezelfde stoel toe, dan gaat het aantal naar 2 en verdubbelt de prijs van die stoel. Het totaal is een `computed`, zodat het automatisch opnieuw berekend wordt. Het mandje blijft na het herladen bestaan, omdat het in `localStorage` zit. Het moeilijkst vond ik de gedeelde state: `items` staat buiten de functie, zodat alle componenten hetzelfde mandje gebruiken.

### Wat ik leerde en anders zou doen

- Zonder AI had dit project veel langer geduurd. AI kon mijn fouten uitleggen, maar ik moet de code altijd zelf controleren en testen.
- Volgende keer geef ik van in het begin duidelijkere prompts, zodat er minder fouten in de code komen.
