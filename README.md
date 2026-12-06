# BIGG — Public Website

Public-facing website for the **Bangladesh Institute of Genetics and Genomics (BIGG)**, a Contract Research Organization (CRO).

## Features

- Interactive 3D Three.js DNA double helix hero (`src/components/site/DnaHelix.tsx`)
- GSAP scroll animations, line reveals, and parallax transitions
- Editorial layout covering institutional overview, research areas, capabilities, methodology, collaboration process, FAQs, and portal entry points

## Portal Integration (`.app`)

Sign-in and proposal submission links point to the separate BIGG Research Portal app configured via `VITE_APP_URL`:

```sh
cp .env.example .env
# Set VITE_APP_URL to your .app domain (e.g. https://app.bigg.org or http://localhost:5174)
```

## Development

```sh
npm install
npm run dev
```

## Build & Test

```sh
npm run build
npm test
```
