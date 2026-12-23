# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Мала Млекара Јанић is a static website for a family dairy in Žiča, near Kraljevo, built with Astro 7 and Tailwind CSS 4. All content is in **Serbian Cyrillic script (sr-Cyrl)**.

**Preview for the owners:** https://ciciban71.github.io/mala_mlekara/ (hidden from search engines; the public launch will be on its own domain)

## Commands

```bash
npm run dev          # Dev server at http://localhost:4321/mala_mlekara
npm run build        # Production build into ./dist
npm run check        # After a build: broken links, missing images, page weight
npm run preview      # Preview the production build
```

Node 22.23.4 or newer is required.

## Deployment

A push to `main` builds, checks and deploys to GitHub Pages (`.github/workflows/deploy.yml`). Pull requests are built and checked by `check.yml`.

The base path is `/mala_mlekara`. Never type it by hand: use `import.meta.env.BASE_URL` or `astro:assets`. To build for the real domain, set `SITE_URL`, `BASE_PATH=/` and `PUBLIC_LIVE=true`; the last one also removes the `noindex` tag.

## Architecture

- `src/pages/index.astro` composes the homepage from the section components in `src/components/`.
- `src/data/sajt.ts` holds contact details, cow names and press links. `src/data/proizvodi.ts` holds the products. Change facts there, not in components.
- `src/assets/` holds images and fonts, which Astro optimizes. `public/` is only for files that need a fixed address (videos, favicon, share image).
- `src/styles/global.css` holds the color tokens and shared utilities (`okvir`, `dugme`, `veza`, `kurziv`).
- There is no ordering on the site: the owners do not sell online. Do not add order buttons or forms.

## Design System

- Milk white `mleko`, kajmak yellow `kajmak`, logo brown `braon`, clay `glina`. Blue `plava` is only for actions.
- Headings use Vollkorn, body text uses Commissioner. Both have Serbian Cyrillic letterforms; Playfair Display and Inter do not have the italic ones.
- Computer layouts start at 64rem (`lg:`). The owner's browser is only about 1180 px wide because of zoom, so test that width too. Fill the width there: headlines run edge to edge (`preko`), and no large empty areas; the owner dislikes them.
- No rounded shadow cards, gradients as decoration, stock icons or empty image boxes. A product without a photo is shown as text.
- The van video in `Uvod.astro` plays by itself, muted, with a pause button; the owners asked for it. All other videos load only when someone plays them.

## Content Guidelines

- **Language:** Serbian Cyrillic, ekavian. Short, concrete, spoken sentences.
- **Facts:** processing started in 2016 with Љупка and Момчило Јанић. The earlier 1985 story was placeholder text and is wrong. Do not invent facts, numbers or quotes.
- **Do not claim** protected geographical origin unless the owner supplies a certificate.
- Mark unconfirmed contact details with `potvrdjeno: false` in `sajt.ts`.

## Workflow

After changes, run `npm run build` and `npm run check`, then commit and push to GitHub.

Look at every visual change on a phone (390 px), a tablet upright and sideways (820 and 1180 px) and a computer (1440 and 1920 px) before calling it done. An effect must work on all of them; do not limit it to some screen sizes without asking the owner.
