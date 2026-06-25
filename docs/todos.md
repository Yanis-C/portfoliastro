# Portfolio — feuille de route

## 0. Setup ✅
- [x] `astro add react tailwind` — intégrations React et Tailwind v4 installées
- Doc : [Integrations](https://docs.astro.build/en/guides/integrations-guide/)

---

## 1. Comprendre Astro avant de coder
- [ ] Structure d'un fichier `.astro` : frontmatter (`---`), template HTML, `<style>` scopé
- [ ] Différence composant Astro vs composant React, et quand utiliser l'un ou l'autre
- [ ] Comment Astro envoie **zéro JS** par défaut, et `client:*` pour les îlots interactifs
- Doc : [Astro components](https://docs.astro.build/en/basics/astro-components/)
- Doc : [Framework components (React)](https://docs.astro.build/en/guides/framework-components/)
- Doc : [Client directives](https://docs.astro.build/en/reference/directives-reference/#client-directives)

---

## 2. Layout global
- [ ] Créer/modifier `src/layouts/Layout.astro` : `<html>`, `<head>`, `<slot />`
- [ ] Importer `global.css` (Tailwind + variables CSS)
- [ ] Ajouter les fonts (Google Fonts ou @font-face)
- [ ] Balises meta (titre, description, og:image)
- Doc : [Layouts](https://docs.astro.build/en/basics/layouts/)
- Doc : [Styling & CSS](https://docs.astro.build/en/guides/styling/)

---

## 3. Design tokens
- [ ] Définir la palette dans `global.css` via `@theme {}` (Tailwind v4)
- [ ] Variables CSS custom (`--color-text`, `--color-accent`, etc.)
- [ ] Classes utilitaires réutilisables (`.btn-primary`, `.card-glass`, `.tag`)
- Doc : [Tailwind CSS in Astro](https://docs.astro.build/en/guides/styling/#tailwind)

---

## 4. Données du portfolio
- [ ] Créer `src/data/projects.ts` — tableau de projets typé (TypeScript)
- [ ] Créer `src/data/skills.ts` — blocs de compétences + liste de techs
- [ ] Créer `src/data/experience.ts` — parcours, formation
- *(optionnel avancé)* Migrer vers des Content Collections Astro
- Doc : [Content Collections](https://docs.astro.build/en/guides/content-collections/)

---

## 5. Section Hero
- [ ] Composant `src/components/Hero.astro`
- [ ] Nom, accroche, 2 CTA (contact + projets)
- [ ] Background ciel (gradient `#A8D0F0 → #D6ECFB`)
- [ ] Séparateur "nuages" en SVG après la section
- Doc : [Astro components](https://docs.astro.build/en/basics/astro-components/)

---

## 6. Section Skills
- [ ] Composant `src/components/Skills.astro` — grille 2×2 (Front / Back / Mobile / Deploy)
- [ ] Composant React `src/components/TechSlider.tsx` — slider de logos qui se highlight selon la catégorie active
- [ ] Câbler avec `client:load` (îlot interactif)
- Doc : [Framework components](https://docs.astro.build/en/guides/framework-components/)

---

## 7. Section Projets
- [ ] Composant `src/components/Projects.astro` — layout asymétrique, fond coloré
- [ ] Cards "projets phares" (Dach Student, teaser en cours)
- [ ] Slider "je fais aussi" (Bappeguess, Drapeaux 3, école, WP client)
- [ ] Composant React `src/components/ProjectModal.tsx` — popup au clic
- [ ] Câbler avec `client:load`

---

## 8. Section À propos
- [ ] Composant `src/components/About.astro`
- [ ] Timeline expérience (Lundi Matin / Tastycloud, Epitech)
- [ ] Bouton "Télécharger mon CV" (lien vers PDF dans `/public`)
- Doc : [Static assets in /public](https://docs.astro.build/en/basics/project-structure/#public)

---

## 9. Section Contact + Footer
- [ ] Composant `src/components/Contact.astro` — accroche + liens GitHub / LinkedIn
- [ ] Composant `src/components/Footer.astro` — email, socials, année

---

## 10. Animation scroll-journey
- [ ] Script TS `src/scripts/scrollGradient.ts` — interpoler le gradient du `<body>` en fonction de `scrollY`
- [ ] Chargé dans `Layout.astro` avec `<script>`
- *(bonus)* Animation avion SVG qui descend en scrollant
- Doc : [Scripts & JS](https://docs.astro.build/en/guides/client-side-scripts/)

---

## 11. Images & optimisation
- [ ] Utiliser le composant `<Image />` d'Astro pour les visuels (optimisation auto)
- [ ] Lazy loading, formats WebP/AVIF
- Doc : [Images](https://docs.astro.build/en/guides/images/)

---

## 12. Deploy
- [ ] `astro build` — vérifier le build statique
- [ ] Déployer sur Vercel ou Netlify (drag & drop ou CLI)
- Doc : [Deploy](https://docs.astro.build/en/guides/deploy/)
