# Anurag Choudhury · portfolio

My personal portfolio: a dark, cinematic one-pager with a live 3D point-cloud bust of me behind it, built from a single photo. Live at **https://personal-portfolio-swart-pi-92.vercel.app**.

## What's on it

- **The bust:** 24,000 points with real depth, made from `me.jpeg` (U²-Net cut-out + Depth Anything depth + OpenCV edge-weighted sampling) and drawn with a small raw-WebGL shader. It assembles on load, breathes, turns toward the cursor, turns to read the résumé, dims behind the Works gallery and loosens when you scroll fast. See [`tools/`](tools/README.md) to rebuild it from a new photo.
- **Hero:** "About Anurag", framed by thin corner marks and meta labels.
- **Résumé:** a timeline on the right while the bust watches from the left.
- **Works:** a horizontal, scroll-driven gallery of four cards (AI Agents, Retrieval & Search, ML & Data, Tools & Shipping). Click any line to open a detail panel with the story, stack and links:
  - [TourScout](https://github.com/anurag-23werty/TOURSCOUT), Verdict, [SQLYapper](https://github.com/anurag-23werty/SqlYapperr)
  - [LexRAG](https://github.com/anurag-23werty/LexRag), [VulnGraph](https://github.com/anurag-23werty/VulnGraph), ResearchMind, CogneeMLPS
  - [ChurnGuard](https://github.com/anurag-23werty/ChurnGuard), [SatPred](https://github.com/anurag-23werty/SatPred), CoLift, AvaSensor, SQL Data Warehouse
  - [FastFrame](https://pypi.org/project/fastframe-pandas/), [ShorGul Bench](https://github.com/anurag-23werty/ShorGul), this site
- **Say hello:** email, LinkedIn and résumé.

Projects live in the `GROUPS` array at the top of the script in `index.html`, so adding one is a single object.

## Photo

`me.jpeg` appears in the "Now" timeline entry and is the source of the 3D bust (`me-points.bin`).

## Run locally

A single static `index.html`, no build step and no JS dependencies (fonts: Mansalva and Cormorant Upright from Google Fonts):

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```
