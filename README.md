# Mala Mlekara Janić - Sajt

Sajt porodične mlekare iz Žiče kod Kraljeva, napravljen u Astro-u sa Tailwind CSS-om.

## Tehnički zahtevi

- **Node.js**: verzija 22.23.4 ili novija
- **npm**: verzija 9.6.5 ili novija

## Instalacija

```bash
# Instalirajte zavisnosti
npm install
```

## Pokretanje lokalno

```bash
# Pokrenite development server
npm run dev

# Sajt će biti dostupan na http://localhost:4321
```

## Build za produkciju

```bash
# Napravite production build
npm run build

# Pregledajte production build lokalno
npm run preview
```

## Objavljivanje

Svaki push na `main` pravi, proverava i objavljuje pregled na https://ciciban71.github.io/mala_mlekara/. Pregled je skriven od pretraživača.

Za pravi domen build se pokreće sa `SITE_URL=https://domen`, `BASE_PATH=/` i `PUBLIC_LIVE=true`.

## Ažuriranje sadržaja

- Telefon, adresa, radno vreme, imena krava i članci: `src/data/sajt.ts`
- Proizvodi: `src/data/proizvodi.ts`
- Tekstovi delova strane: `src/components/`
- Slike: `src/assets/` (Astro ih sam smanjuje)
- Snimci: `public/video/`

Posle izmene pokrenite `npm run build` i `npm run check`.

## Pomoć i dokumentacija

Za detaljnija uputstva pogledajte:
- `Docs/DEPLOYMENT-GUIDE.md` - Kompletan vodič za deployment
- `Docs/IMPLEMENTATION-PLAN.md` - Detaljan plan implementacije

## Tehnologije

- [Astro](https://astro.build) - Static site generator
- [Tailwind CSS](https://tailwindcss.com) - CSS framework
- [TypeScript](https://www.typescriptlang.org) - Type safety

## Kontakt za podršku

Za tehničku podršku i pitanja, kontaktirajte razvoj tima.

---

© 2025 Mala Mlekara Janić. Sva prava zadržana.
