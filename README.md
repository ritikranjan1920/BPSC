# Bihar: the story

How Bihar became what it is: an illustrated story of Bihar's land, history, borders and people, with animated maps, in-depth notes and an interactive district atlas. In English and Hindi, written for BPSC aspirants.

**Website:** https://ritikranjan1920.github.io/bpsc/

## What's here

| Path | What it is |
| --- | --- |
| `index.html` | Home page and chapter list |
| `story/the-land.html` | Chapter 1: physiography, rivers, the Kosi, climate, soils, floods |
| `story/magadha.html` | Chapter 2: mahajanapadas, Vaishali, the rise of Magadha, the Buddha and Mahavira |
| `story/empire.html` | Chapter 3: Maurya and Gupta empires, Ashoka's edicts, Aryabhata, Nalanda |
| `story/medieval.html` | Chapter 4: Palas, Vikramashila, Mithila, Turkish conquest, Sufis, Sher Shah, Mughal subah |
| `story/company.html` | Chapter 5: Buxar, Diwani, Permanent Settlement, opium and indigo, tribal risings, 1857, Kunwar Singh |
| `story/borders.html` | Chapter 6: how the borders were drawn, 1765 → 2000 |
| `atlas/` | Bihar Atlas: interactive map of all 38 districts, study notes and a map quiz |
| `assets/` | Shared styles (`site.css`), story engine (`story.js`) neighbouring-state outlines and all-India state outlines (`geo-india.js`) |

Chapters 3–5 and 7–9 are planned (Maurya to Gupta; Palas to Mughals; Company rule; freedom struggle; since independence; Bihar today).

Plain HTML, CSS and JavaScript: no build step and no libraries. Open `index.html` in a browser, or serve the folder with any static server.

## Adding a chapter

Copy `story/borders.html`, keep the header, `.scrolly` and `.depth` structure, and write one function per `.step` in the page script. Text goes in pairs of `<span class="en">…</span><span class="hi">…</span>`; the language button switches between them and remembers the choice across the site and the atlas.

## Sources and caveats

- District figures: Census of India 2011.
- Boundaries: derived from OpenStreetMap through the `vardhan-maps` npm package, © OpenStreetMap contributors, [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Present-day outlines are used to show historical stages, so older borders are approximate.
- River lines and old Kosi courses are simplified sketches; place positions are approximate.
- Check facts against official sources before relying on them in an exam.
