# Anurag Choudhury · portfolio

My personal portfolio: a dark, cinematic one-pager with a hand-rolled 3D point cloud behind it. Live at **https://personal-portfolio-swart-pi-92.vercel.app**.

## What's on it

- **Hero:** "About Anurag" over a rotating particle "brain", framed by thin corner marks and meta labels.
- **Résumé:** a timeline on the right. As each entry scrolls in, the point cloud on the left morphs into a new shape (neural net, torus, double helix, galaxy).
- **Works:** a horizontal, scroll-driven gallery of four cards (AI Agents, Retrieval & Search, ML & Data, Tools & Shipping). Click any line to open a detail panel with the story, stack and links:
  - [TourScout](https://github.com/anurag-23werty/TOURSCOUT), Verdict, [SQLYapper](https://github.com/anurag-23werty/SqlYapperr)
  - [LexRAG](https://github.com/anurag-23werty/LexRag), [VulnGraph](https://github.com/anurag-23werty/VulnGraph), ResearchMind, CogneeMLPS
  - [ChurnGuard](https://github.com/anurag-23werty/ChurnGuard), [SatPred](https://github.com/anurag-23werty/SatPred), CoLift, AvaSensor, SQL Data Warehouse
  - [FastFrame](https://pypi.org/project/fastframe-pandas/), [ShorGul Bench](https://github.com/anurag-23werty/ShorGul), this site
- **Say hello:** email, LinkedIn and résumé.

Projects live in the `GROUPS` array at the top of the script in `index.html`, so adding one is a single object.

## Photo

`me.jpeg` appears in the "Now" timeline entry and the contact section. Replace the file to change it; if it's missing, those spots hide themselves.

## Run locally

A single static `index.html`, no build step and no JS dependencies (fonts: Mansalva and Cormorant Upright from Google Fonts):

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```
