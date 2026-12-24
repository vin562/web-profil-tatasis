# TataSis Company Profile

A responsive company profile website for **TataSis — Digital Systems & Technology**.

## Technology

- React 19
- Vite 8
- Plain CSS design system
- No runtime UI framework dependency

## Project structure

```text
src/
  App.jsx              Page sections and interactions
  App.css              TataSis layout and responsive styles
  index.css            CSS variables and global reset
  config/site.js       Editable brand and contact configuration
  data/content.js      Navigation, services, values, portfolio, and process data
public/                Static assets
```

## Install

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Open the local URL displayed by Vite.

## Build

```bash
npm run build
npm run preview
```

## Change contact information

Edit `src/config/site.js`:

- `brand`
- `tagline`
- `whatsapp`
- `email`
- `instagram`
- `linkedin`
- `website`

Leave optional values empty until real contact details are available. The interface shows a clear configuration placeholder.

For WhatsApp, use the international number format without `+`, spaces, or punctuation, for example `6281234567890`.

## Change portfolio projects

Edit the `portfolio` array in `src/data/content.js`. Replace placeholder titles, descriptions, categories, and technology labels with confirmed project information. The project mockups are CSS illustrations and do not represent real client work.

## Change services or process content

Edit `services`, `values`, and `process` in `src/data/content.js`.
