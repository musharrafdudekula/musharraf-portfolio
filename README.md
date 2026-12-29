# Musharraf Dudekula, product marketing engineer

Live site: https://musharraf-dudekula.vercel.app
Hosted on Vercel, deployed from the main branch.
A one-page personal portfolio for Musharraf Dudekula, a product marketing engineer in India who markets software and also builds it.

## The seam

The hero is one layout rendered twice and stacked in exactly the same place. The top copy is "the campaign" (marigold, solid type) and the copy underneath is "the build" (cobalt, outlined type, bounding boxes and live measurements read from the DOM). A single CSS variable, `--seam`, clips the top copy with `clip-path: inset()`, so dragging the handle reveals the spec behind the finished page.

The same variable drives the width axis of the variable font, and the name is refitted to the container on every frame so it always spans the page without overflowing. The handle is a real slider: drag it, or use the arrow keys, Home and End.

## Sections

- Hero with the draggable seam
- Apps: Fluidica (pick an album cover and the whole band takes its colours) and Closet Stylist
- Websites built and maintained: IntoAEC, MAEC, Buckeye Property Cleanup, Lean Impeccable Technologies, StorageDefender and ShopUSA India
- Marketing work at Siara Tech Solutions on IntoAEC, including the 2026 results and the 2025 comparison
- Skills, split into marketing and engineering
- Experience, education, certificates and student projects
- Contact

## Tech stack

- TanStack Start (React 19, TypeScript, Vite)
- Tailwind CSS v4 with design tokens in `src/styles.css`
- Fonts from Google Fonts: Anybody (variable width and weight), Instrument Sans, Martian Mono
- No backend, no database, no tracking

Most of the page lives in `src/components/site/`. The seam is in `Hero.tsx`.

## Run it locally

```bash
bun install
bun run dev
```

Then open http://localhost:8080. To run the tests:

```bash
bunx vitest run
```

## Contact

- Email: musharrafdudekula@gmail.com
- LinkedIn: https://www.linkedin.com/in/musharraf-dudekula/
- GitHub: https://github.com/musharrafdudekula
