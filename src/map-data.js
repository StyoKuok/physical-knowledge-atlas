import graph from "../docs/atlas-data.json";

export const source = graph;
export const records = new Map(graph.nodes.map((n) => [n.id, n]));
export const tree = new Map();
const colors = { field: "#9a743d", lab: "#466d91", own: "#4b7a64", agenda: "#b35f47", root: "#303d39" };
function add(id, label, parent, branch, record, note = "") {
  const n = { id, label, parent, branch, record, note, children: [], color: colors[branch], side: ["own", "lab"].includes(branch) ? -1 : 1 };
  tree.set(id, n);
  if (parent) tree.get(parent).children.push(id);
  return n;
}
add(
  "root",
  "Learning useful physical knowledge through interaction",
  null,
  "root",
  null,
  "How can experience become predictive knowledge that supports new actions, worthwhile evidence gathering and reuse across changing physical conditions?"
);
add("field", "Research landscape", "root", "field", null, "Six fields, organized into technical routes and 110 source-linked papers.");
add(
  "lab",
  "Yiwei Lyu & connected research",
  "root",
  "lab",
  null,
  "Follow scientific directions and their methods; author relationships are separately verified from source metadata."
);
add("own", "My research trajectory", "root", "own", null, "Projects unfold into methods, comparisons, qualified findings and next questions.");
add(
  "agenda",
  "Doctoral research agenda",
  "root",
  "agenda",
  null,
  "Four connected investigations: structure, information, execution and selective revision."
);

const papers = graph.nodes.filter((n) => n.type === "paper");
const rules = {
  physical: [
    ["Object & particle structure", /graph|particle|interaction network|compositional|equivariant|chainqueen/i],
    ["Learning & identifying dynamics", /identif|pilco|control|embed|parameter/i],
    ["Physical priors & hybrid models", /./],
  ],
  world_model: [
    ["Latent imagination & planning", /dreamer|planet|daydream|td-mpc|latent|world_psf/i],
    ["Prediction-to-action interfaces", /dare|retrospect|dino|gatewam|reward|contactworld/i],
    ["Visual futures & behavior", /./],
  ],
  contact: [
    ["Touch as physical evidence", /touch|tactile|torque|force|fem|sensing/i],
    ["Geometry, contact & deformation", /contact|deform|placement|compositional/i],
    ["Human interaction & manipulation", /./],
  ],
  active: [
    ["Experimental design & exploration", /identif|asid|experiment|dual|explor/i],
    ["Beliefs & information value", /./],
  ],
  planning: [
    ["Capability & executable recovery", /capabil|backup|responsib|deadlock|guardrail|shield/i],
    ["Prediction, constraints & motion", /mpc|diffus|motion|planning|conformal|quantile|risk|reach/i],
    ["Task specifications & repair", /./],
  ],
  adaptation: [
    ["Context & rapid adaptation", /meta|pearl|varibad|context|universal/i],
    ["Continual dynamics & retention", /hyper|drago|continual|forget|memory/i],
    ["Model revision & transfer", /./],
  ],
};
for (const c of graph.clusters) {
  const id = "field/" + c.key;
  add(id, c.title, "field", "field", "cluster-" + c.key, c.question);
  const bins = rules[c.key].map(([label, rule], i) => ({ id: id + "/route-" + i, label, rule, members: [] }));
  papers
    .filter((p) => p.cluster === c.key)
    .forEach((p) => {
      bins.find((b) => b.rule.test(p.key + " " + p.label + " " + p.title)).members.push(p);
    });
  bins
    .filter((b) => b.members.length)
    .forEach((b) => {
      add(
        b.id,
        b.label,
        id,
        "field",
        null,
        "A technical reading route within " + c.title.toLowerCase() + ". This grouping is an analytical organization of the cited methods."
      );
      b.members.sort((a, b) => a.date.localeCompare(b.date)).forEach((p) => add(b.id + "/" + p.id, p.label, b.id, "field", p.id));
    });
}

const groups = [
  ["predictive", "Predictive learning & action", ["magnetic", "vps"]],
  ["evidence", "Evidence, geometry & sensing", ["objecttwin", "pdl"]],
  ["execution", "Execution, revision & integration", ["residual", "dynamo", "handover", "robocup"]],
];
for (const [id, label, projects] of groups) {
  add(
    "own/" + id,
    label,
    "own",
    "own",
    null,
    "A question-driven route through the applicant’s research, rather than a chronology of project titles."
  );
  projects.forEach((pid) => {
    const p = records.get("project-" + pid),
      id2 = "own/" + id + "/" + pid;
    add(id2, p.label, "own/" + id, "own", p.id);
    p.stages.forEach((sid) => {
      const s = records.get(sid);
      add(id2 + "/" + sid, s.label, id2, "own", sid);
    });
  });
}

const labLines = [
  [
    "information",
    "Information & interactive planning",
    /belief|clarity|probing|interactive|perception contract|source seeking/i,
    "How do actions reveal information, and when does that information justify another interaction?",
  ],
  [
    "execution",
    "Capability & executable decisions",
    /capabil|backup|barrier|shield|safety|repair|deadlock|responsib|risk/i,
    "How do control authority, constraints and recovery options determine which actions can actually be executed?",
  ],
  [
    "prediction",
    "Prediction, learning & correction",
    /./,
    "How can learned predictions and corrections support physical decisions? DARE is one recent concrete mechanism.",
  ],
];
const yiwei = papers.filter((p) => p.authors.some((a) => /Yiwei Lyu/i.test(a)));
const assigned = new Set();
for (const [key, label, rule, note] of labLines) {
  const id = "lab/" + key;
  add(id, label, "lab", "lab", null, note);
  yiwei
    .filter((p) => !assigned.has(p.id) && rule.test(p.title + " " + p.label))
    .forEach((p) => {
      assigned.add(p.id);
      add(id + "/" + p.id, p.label, id, "lab", p.id);
    });
}
add(
  "lab/connected",
  "Related work by collaborators",
  "lab",
  "lab",
  null,
  "Recent work enters through its scientific direction. Coauthorship comes from the displayed source author lists."
);
for (const c of graph.clusters) {
  const recent = papers.filter((p) => p.source_kind === "Recent collaboration" && p.cluster === c.key);
  if (!recent.length) continue;
  const id = "lab/connected/" + c.key;
  add(id, c.title, "lab/connected", "lab", null, c.question);
  recent.forEach((p) => add(id + "/" + p.id, p.label, id, "lab", p.id));
}

graph.nodes.filter((n) => n.type === "agenda").forEach((a, i) => add("agenda/" + a.id, "0" + (i + 1) + "  " + a.label, "agenda", "agenda", a.id));

export function ancestors(id) {
  const result = [];
  for (let n = tree.get(id); n?.parent; n = tree.get(n.parent)) result.push(n.parent);
  return result;
}
export function descendants(id) {
  return tree.get(id).children.flatMap((cid) => [cid, ...descendants(cid)]);
}
export function findRecord(id) {
  return [...tree.values()].find((n) => n.record === id);
}
export function initialExpanded() {
  return new Set(["root", "field", "lab", "own", "agenda"]);
}
export const nodeKinds = {
  paper: "Research paper",
  project: "Applicant research",
  stage: "Project progression",
  agenda: "Proposed doctoral study",
  cluster: "Research field",
  person: "Researcher",
};

function rows(text, max = 29) {
  const lines = [""];
  for (const word of text.split(/\s+/)) {
    if ((lines.at(-1) + " " + word).trim().length > max && lines.at(-1)) lines.push(word);
    else lines[lines.length - 1] = (lines.at(-1) + " " + word).trim();
  }
  return lines;
}
export function layout(expanded, offsets = {}) {
  const nodes = [],
    edges = [];
  const size = new Map();
  function measure(id) {
    const n = tree.get(id),
      record = records.get(n.record),
      text = rows(n.label, id === "root" ? 29 : 28);
    const h = id === "root" ? 176 : text.length * 22 + (record?.type === "paper" || record?.type === "stage" ? 27 : 18);
    const children = expanded.has(id) ? n.children : [];
    const total = children.reduce((a, cid) => a + measure(cid).total, 0) + Math.max(0, children.length - 1) * 25;
    const w = id === "root" ? 400 : Math.min(320, Math.max(215, Math.max(...text.map((t) => t.length)) * 8.7 + 32));
    const s = { h, w, text, total: Math.max(h + 10, total) };
    size.set(id, s);
    return s;
  }
  tree.get("root").children.forEach(measure);
  measure("root");
  function place(id, x, y) {
    const n = tree.get(id),
      s = size.get(id),
      offset = offsets[id] || { x: 0, y: 0 };
    nodes.push({
      id,
      type: "research",
      position: { x: x + offset.x, y: y + offset.y },
      width: s.w,
      height: s.h,
      data: { ...n, ...s, expanded: expanded.has(id), descendants: descendants(id).length, source: records.get(n.record) },
    });
    if (!expanded.has(id)) return;
    let top = y + s.h / 2 - s.total / 2;
    n.children.forEach((cid) => {
      const c = tree.get(cid),
        cs = size.get(cid),
        cy = top + cs.total / 2 - cs.h / 2;
      const cx = c.side === 1 ? x + s.w + 115 : x - cs.w - 115;
      place(cid, cx, cy);
      edges.push({
        id: "tree:" + cid,
        source: id,
        target: cid,
        sourceHandle: c.side === 1 ? "r" : "l",
        targetHandle: c.side === 1 ? "l" : "r",
        type: "research",
        data: {
          kind: "Reading hierarchy",
          color: c.color,
          reason: c.note || records.get(c.record)?.method || "This branch unfolds the evidence and research questions inside its parent topic.",
          basis: "Curated research-map hierarchy",
        },
      });
      top += cs.total + 25;
    });
  }
  const root = tree.get("root"),
    rs = size.get("root");
  nodes.push({
    id: "root",
    type: "research",
    position: { x: -rs.w / 2, y: -rs.h / 2 },
    width: rs.w,
    height: rs.h,
    data: { ...root, ...rs, expanded: true, descendants: descendants("root").length },
  });
  for (const side of [-1, 1]) {
    const children = root.children.filter((id) => tree.get(id).side === side),
      total = children.reduce((a, id) => a + size.get(id).total, 0) + (children.length - 1) * 115;
    let top = -total / 2;
    children.forEach((id) => {
      const cs = size.get(id),
        x = side === 1 ? rs.w / 2 + 130 : -rs.w / 2 - 130 - cs.w;
      place(id, x, top + cs.total / 2 - cs.h / 2);
      edges.push({
        id: "tree:" + id,
        source: "root",
        target: id,
        sourceHandle: side === 1 ? "r" : "l",
        targetHandle: side === 1 ? "l" : "r",
        type: "research",
        data: {
          kind: "Main research branch",
          color: colors[tree.get(id).branch],
          reason: tree.get(id).note,
          basis: "Organization of one doctoral research agenda",
        },
      });
      top += cs.total + 115;
    });
  }
  return { nodes, edges };
}
