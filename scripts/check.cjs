const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
const d = JSON.parse(fs.readFileSync(path.join(root, "docs/atlas-data.json"), "utf8"));
const ids = new Set(d.nodes.map((n) => n.id));
assert.equal(ids.size, d.nodes.length);
const papers = d.nodes.filter((n) => n.type === "paper");
assert.equal(papers.length, 110);
assert.equal(new Set(papers.map((p) => p.url)).size, papers.length);
for (const p of papers) {
  assert(p.title && p.method && p.boundary && p.connection && p.reading && p.url, p.id);
  assert(/^https:\/\//.test(p.url), p.id);
  assert(p.title !== "PAGE 1", p.id);
}
for (const e of d.edges) assert(ids.has(e.source) && ids.has(e.target), e.id);
for (const p of d.nodes.filter((n) => n.type === "project")) {
  assert(p.stages.length >= 3, p.id);
  p.stages.forEach((id) => assert(ids.has(id), id));
}
for (const t of d.themes) t.nodes.forEach((id) => assert(ids.has(id), id));
assert.equal(d.nodes.filter((n) => n.type === "agenda").length, 4);
const forbidden = /(?:[A-Z]:\\|gho_[A-Za-z0-9]|gptanalysis|claim_master|admissions@|interviewed)/;
for (const file of ["docs/atlas-data.json", "src/App.jsx", "src/NetworkCanvas.jsx", "src/map-data.js", "src/research-paths.js", "index.html"])
  assert(!forbidden.test(fs.readFileSync(path.join(root, file), "utf8")), file);
const source = fs.readFileSync(path.join(root, "src/research-paths.js"), "utf8");
const routeLists = [...source.matchAll(/papers:\s*\[([^\]]+)\]/g)];
assert.equal(routeLists.length, 4, "Four question-driven reading routes");
for (const match of routeLists)
  for (const key of match[1].matchAll(/["']([^"']+)["']/g))
    assert(
      papers.some((p) => p.key === key[1]),
      key[1]
    );
assert(!/[\u4e00-\u9fff]/.test(source), "Public research introduction must use English");
const media = JSON.parse(fs.readFileSync(path.join(root, "docs/paper-media.json"), "utf8"));
let figureCount = 0;
for (const [paperId, record] of Object.entries(media)) {
  assert(papers.some((paper) => paper.id === paperId), paperId);
  for (const figure of record.figures) {
    assert(/^https:\/\//.test(figure.url) && figure.caption && figure.sourceUrl, paperId);
    assert(!/arxiv\.org\/html\/\d{4}\.\d{4,5}(?:v\d+)?\/\d{4}\.\d{4,5}v\d+\//.test(figure.url), `Duplicated arXiv path: ${figure.url}`);
    figureCount++;
  }
}
console.log(
  JSON.stringify(
    {
      papers: papers.length,
      nodes: d.nodes.length,
      edges: d.edges.length,
      projects: 8,
      studies: 4,
      sourceChecks: "pass",
      readingPaths: "pass",
      publicSourcePatternCheck: "pass",
      mediaIndex: { papers: Object.values(media).filter((record) => record.figures.length).length, figures: figureCount },
    },
    null,
    2
  )
);
