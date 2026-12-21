# Apex Chairs: Vue 3 + Vite

- Stack: Vue 3 (Composition API, `<script setup lang="ts">`), Vue Router, TypeScript, eigen CSS met variabelen. Geen extra libraries zonder te vragen.
- Commands: `npm run dev`, `npm run lint`, `npm run build`
- Structuur: `src/components`, `src/views`, `src/composables`, `src/data`, `src/styles`, `src/router`, `src/config`, `src/types`, `src/utils`
- Componenten: PascalCase, één verantwoordelijkheid per bestand, props getypeerd, emits via `defineEmits`, props nooit muteren.
- Interne links enkel met `<RouterLink>`. Elke route heeft een `name`, is lazy loaded en zet via `useSeo` een title, description en canonical.
- SEO: één `h1` per pagina, semantische HTML, beschrijvende alt-teksten, JSON-LD op de detailpagina. Zie de SEO-sectie van de opdracht.
- Geen Vue 2-syntax (geen `this.$router`, geen `path: '*'`, geen destructuring van `useRoute()`).
- Clean code: geen duplicatie, geen magic numbers, geen dead code, geen `console.log`, geen code-commentaar.
- Git: nooit werken op `main`. Feature branches, kleine commits (Conventional Commits). Commit en merge NOOIT zonder mijn expliciete toestemming, elke keer opnieuw.
- Elke commit moet op zichzelf `npm run build` halen: een import en het bestand dat geïmporteerd wordt zitten altijd in dezelfde commit.
- Maakt de agent twee keer dezelfde fout: stel voor om hier een regel toe te voegen.
