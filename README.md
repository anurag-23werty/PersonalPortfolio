# Anurag Choudhury · portfolio

My personal portfolio: a dark, cinematic one-pager with a small animated 3D figure of me living in the background. Live at **https://personal-portfolio-swart-pi-92.vercel.app**.

## What's on it

- **The figure:** a stylized, collectible-toy version of me built from primitives in three.js (`avatar.js`): swept-up hair, clear lavender glasses, mustache and goatee, and the white tee with the grey dotted chevron. It breathes, blinks, tracks the cursor, waves on arrival and at the end, strikes a thinking pose now and then, turns to read the résumé and steps back behind the Works gallery.
- **Hero:** "About Anurag", framed by thin corner marks and meta labels.
- **Résumé:** a timeline on the right while the figure watches from the left.
- **Works:** a horizontal, scroll-driven gallery of four cards (AI Agents, Retrieval & Search, ML & Data, Tools & Shipping). Click any line to open a detail panel with the story, stack and links:
  - [TourScout](https://github.com/anurag-23werty/TOURSCOUT), Verdict, [SQLYapper](https://github.com/anurag-23werty/SqlYapperr)
  - [LexRAG](https://github.com/anurag-23werty/LexRag), [VulnGraph](https://github.com/anurag-23werty/VulnGraph), ResearchMind, CogneeMLPS
  - [ChurnGuard](https://github.com/anurag-23werty/ChurnGuard), [SatPred](https://github.com/anurag-23werty/SatPred), CoLift, AvaSensor, SQL Data Warehouse
  - [FastFrame](https://pypi.org/project/fastframe-pandas/), [ShorGul Bench](https://github.com/anurag-23werty/ShorGul), this site
- **Say hello:** email, LinkedIn and résumé.

Projects live in the `GROUPS` array at the top of the script in `index.html`, so adding one is a single object.

## Photo

`me.jpeg` appears in the "Now" timeline entry. `me.gif` is an exported loop of the 3D figure, handy for a GitHub README or LinkedIn.

## Run locally

Static files, no build step: `index.html`, `avatar.js` and a vendored copy of three.js r170 in `vendor/` (MIT). Fonts are Mansalva and Cormorant Upright from Google Fonts. Serve over HTTP (ES modules don't load from `file://`):

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```
