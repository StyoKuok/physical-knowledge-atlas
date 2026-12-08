# Physical Knowledge Atlas

**[Explore the atlas](https://styokuok.github.io/physical-knowledge-atlas/)** · [Research argument](docs/RESEARCH_MAP.md) · [All 110 sources](docs/SOURCES.md) · [Credits](ATTRIBUTION.md)

A research agenda by **Zhenghe Guo**: how can robots learn physical knowledge through interaction, use it for new decisions, and revise it when experience contradicts prediction?

The atlas connects **110 representative papers**, **8 project trajectories**, **6 fields** and **4 proposed doctoral studies**. A free, force-directed relationship network is the default interface. An English introduction progressively reveals its depth.

## A question before a complex graph

1. **Research questions.** The opening contains only a central question and four research lines: prediction and action; evidence and interaction; planning and execution; revision and reuse.
2. **Technical landscape.** Choose a line to reveal relevant fields and the methodological distinction that organizes them.
3. **Research connections.** Reveal the applicant's project evidence, Yiwei Lyu's related research line and proposed studies. The accompanying explanation distinguishes prior experience and future work.
4. **Papers and evidence.** Representative methods enter the same network. A paper's English reading drawer shows its title, authors, method, applicability boundary, original abstract, source and agenda connection.

These are depth settings of the same graph. The reader can switch question, search a source, unfold a neighborhood or open all 110 papers at any point.

## Explore freely

- **Drag a node:** move it arbitrarily while connections follow and the surrounding force network responds. Positions stay on the current device.
- **Hover:** enlarge the target and highlight related evidence; other material recedes.
- **+ / double-click / right-click:** unfold a field, project, author or paper neighborhood. Repeat to gather its expansion.
- **Select a line:** read its scientific reason and evidence type.
- **Search:** use `/`, the source library or the representative-paper entries. Share a selected source through its URL.
- **Canvas controls:** pan, zoom, fit, pause or reset. Hide the introduction for more exploration space.
- **Outline:** an optional React Flow reading hierarchy supports folding, subtree dragging, curve controls and local annotations. It does not dictate the default network's positions.

## Scientific organization

The questions lead to four connected investigations: useful physical structure, worthwhile evidence acquisition, planning with evolving predictions, and selective revision with reuse. The research-map notes explain project evidence, related methods and open problems.

Yiwei Lyu and collaborator work enter through scientific direction. **Coauthored** edges use source author metadata; methodological comparisons and proposed extensions have distinct labels. Each paper records reading coverage. This collection is not described as 110 papers read cover to cover.

## Run and build

Node.js **22.18+**, npm and a modern browser:

```sh
npm ci
npm run check
npm run dev
```

Open `http://127.0.0.1:8783/physical-knowledge-atlas/`.

```sh
npm run build
npm run preview
```

Vite builds to `dist/` with base `/physical-knowledge-atlas/`. GitHub Actions installs locked dependencies, checks the research graph, builds and publishes to Pages. Fonts are bundled locally.

## Repository

| Path                         | Purpose                                                            |
| ---------------------------- | ------------------------------------------------------------------ |
| `src/NetworkCanvas.jsx`      | Free Canvas/D3 network and four-level introduction                 |
| `src/research-paths.js`      | Scientific lines, distinctions and representative papers           |
| `src/App.jsx`                | Reading drawer, search, source library, guide and optional outline |
| `src/map-data.js`            | Hierarchical technical reading routes                              |
| `docs/atlas-data.json`       | Canonical graph: 177 records and 307 relationships                 |
| `docs/RESEARCH_MAP.md`       | Research reasoning, project roles and relation semantics           |
| `docs/SOURCES.md`            | All sources, methods, boundaries and connections                   |
| `docs/INTERACTION_DESIGN.md` | Progressive introduction and interaction behavior                  |
| `docs/QA.md`                 | Data and browser verification                                      |

Original software and analysis © 2026 Zhenghe Guo. Third-party publications, abstracts, fonts and software retain their attribution and licenses. See [LICENSE](LICENSE) and [ATTRIBUTION.md](ATTRIBUTION.md).
