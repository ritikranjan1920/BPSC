# Bihar Atlas

An interactive, bilingual (English / हिंदी) study atlas of Bihar for BPSC and other state exam preparation.

Open `index.html` in a browser, or visit https://ritikranjan1920.github.io/bpsc/atlas/. There is no build step and no library.

## Views

- **Map**: all 38 districts, coloured by division, language region, population, area, density, literacy or sex ratio. Layers for rivers, heritage sites, protected areas and Ramsar wetlands, barrages and bridges, industry and power, minerals, GI products, and hills. Click a district for its profile (ranks, comparison with the state average, places marked inside it).
- **Districts**: a searchable, sortable table of all 38 districts.
- **Study**: state facts, records worked out from the data, population by division, language regions, commonly confused pairs, timeline, state symbols, cause-and-effect chains.
- **Revise**: a 10-question map quiz ("find on map" or "name it"), optionally limited to one division.

## Files

- `index.html`: layout and styles
- `app.js`: all behaviour
- `data/facts.js`: district figures, layers, study content (edit this to add or fix facts)
- `data/geo.js`: district boundaries

## Sources and caveats

- District population, area, literacy and sex ratio: Census of India 2011. Density is population ÷ area. District populations add up exactly to the state total of 104,099,452.
- Boundaries: derived from OpenStreetMap through the `vardhan-maps` npm package. © OpenStreetMap contributors, [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). They are approximate, not survey-grade.
- Place positions are approximate (to a few km). River lines are simplified sketches through known towns, not surveyed courses.
- Facts written from general knowledge (Ramsar years, GI tags, dates) should be checked against official sources before relying on them in an exam.
