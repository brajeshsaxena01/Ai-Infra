# Ai-Infra

Portfolio site for Brajesh Kumar Saxena, AI Infrastructure & MLOps Engineer.

Built with Next.js 16 (static export), React 19, Tailwind CSS 4 and three.js through React Three Fiber.

## Run locally

```bash
npm install
npm run dev
```

Build the static site into `out/`:

```bash
npm run build
```

## Deploy

Netlify reads `netlify.toml`: it runs `npm run build` and publishes `out/`. The contact form sends email through EmailJS (`lib/emailjs.ts`), using the same account as my-portfolio. LeetCode and GitHub numbers in the Stats section are fetched at build time, with `data/stats-snapshot.json` as the fallback.

## Notes

- The playground answers are prewritten and the KV cache simulator uses made-up sizes; neither calls a model.
- Logos come from the Iconify `logos`, `devicon` and `simple-icons` sets.
