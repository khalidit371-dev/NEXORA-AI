# NEXORA AI

A bilingual React + Tailwind showcase website for discovering AI models, experiments and creative services.

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Deploy to Netlify
1. Push this project to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Select the repository.
4. Build command: `npm run build`
5. Publish directory: `dist`

The included `netlify.toml` already defines these settings.

## Customize
- Model directory: `src/data.js`
- Translations: `src/i18n.js`
- Main UI: `src/App.jsx`
- Styling and motion: `src/index.css`

This is a front-end showcase. Model cards link to provider websites; live model inference, user accounts, payments and a CMS are not included.
