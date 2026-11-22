# Anurag Choudhury · portfolio

My personal portfolio, styled like a scrapbook on graph paper. Live at **https://personal-portfolio-swart-pi-92.vercel.app**.

## What's on it

- **Hero:** torn paper notes with a few numbers that drift toward the middle as you scroll.
- **Three things I hold to:** how I build, taped to the page.
- **About:** a polaroid you can drag around, plus a strip of stickers.
- **Things I've built:** each project is drawn as an object:
  - [TourScout](https://github.com/anurag-23werty/TOURSCOUT) as a boarding pass: a LangGraph tour-planning agent with 7 MCP tools ([live](https://tourscout-lovat.vercel.app), [demo](https://youtu.be/-R0T7ygTeTs))
  - Verdict as a receipt: AI-verified code escrow on PayPal ([demo](https://youtu.be/F7URCTkkZl4))
  - [SQLYapper](https://github.com/anurag-23werty/SqlYapperr) as an index card: a text-to-SQL agent with an AST guard
  - [LexRAG](https://github.com/anurag-23werty/LexRag) as a library card: cited RAG over Indian law ([live](https://lexrag-kn8r.onrender.com/))
- **Also on my desk:** older builds.
- **Toolbox:** sticky notes you can drag around a board.
- **What I'm looking for:** tick the boxes to finish the sketch.

## Adding my photo

The polaroid shows `me.jpeg`, cropped to a square around the face. Replace that file to change the photo; if it's missing, a drawn placeholder appears.

## Run locally

It's a single static `index.html` with self-hosted fonts (Bricolage Grotesque and Kalam, both under the SIL Open Font License). No build step:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```
