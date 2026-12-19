# DLCW Gestión website

Public website for DLCW Gestión S.L. Spanish first (`/`), English under `/en/`.
Static site built with [Astro](https://astro.build); no backend yet.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static files in dist/
```

## Pages

| Spanish | English |
|---|---|
| `/` | `/en/` |
| `/servicios/` and 5 service pages | `/en/services/` and 5 service pages |
| `/quienes-somos/` (founder profile) | `/en/about/` |
| `/contacto/` (quote form) | `/en/contact/` |
| `/aviso-legal/`, `/privacidad/`, `/cookies/` | `/en/legal-notice/`, `/en/privacy/`, `/en/cookies/` |

## Where things live

- All text: `src/i18n/ui.ts` (pages) and `src/i18n/services.ts` (the five services).
- Company details for the footer and legal pages: `company` at the top of `src/i18n/ui.ts`.
- URLs in both languages: `src/i18n/routes.ts`.
- Colours and shared styles: `src/styles/global.css`.

## Before launch

1. Fill in every `[bracket]` in `src/i18n/ui.ts`: founder name, CIF, address, registry details, email, story.
2. Add the founder photo as `public/founder.jpg` and swap it into `src/views/About.astro`.
3. Connect the quote form: set `PUBLIC_FORM_ENDPOINT` to a URL that accepts a JSON POST.
   Until then the form shows the thank-you message but sends nothing.
4. Set the real domain in `astro.config.mjs` (`site`).
5. Have the gestor or a lawyer check the legal texts in `src/views/Legal.astro`.
