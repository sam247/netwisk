# netwisk.com

Marketing site for Netwisk, the holding company behind Disclosurely and Appraisal Software.

Next.js 16 (App Router), static, no runtime dependencies beyond fonts.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

- `app/page.tsx` — the homepage sections
- `app/globals.css` — all styles and animations (respects `prefers-reduced-motion`)
- `components/Logo.tsx` — outlined netwisk wordmark, whisk draws on load
- `components/HeroWhisk.tsx` — the glowing animated hero whisk

Deploy: import the repo in Vercel; no environment variables are needed.
