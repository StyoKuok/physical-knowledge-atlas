import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ForceGraph2D from "react-force-graph-2d";
import { forceCollide } from "d3-force";
import { source, records, tree } from "./map-data";
import { paths, pathRecords, pathPaperIds } from "./research-paths";

const colors = {
  root: "#3d5649",
  project: "#56836b",
  cluster: "#b28e51",
  agenda: "#ba7255",
  paper: "#849286",
  stage: "#62836d",
  person: "#668ba7",
  question: "#8c7f67",
  researchLine: "#6e8990",
  safetyLens: "#9a5d4c",
  safetyLayer: "#b17a58",
};
const root = {
  id: "root",
  type: "root",
  label: "Useful physical knowledge",
  title: "Learning useful physical knowledge through interaction",
  method:
    "What must robots learn from interaction, which evidence should they acquire, how should predictions guide executable actions, and what knowledge can be reused?",
};
const coreIds = new Set(["root", "person-yiwei", ...source.nodes.filter((n) => ["project", "cluster", "agenda"].includes(n.type)).map((n) => n.id)]);
const radius = (n) => ({ root: 45, agenda: 17, cluster: 20, project: 10, paper: 4.5, stage: 7, person: 10, question: 20, researchLine: 13, safetyLens: 19, safetyLayer: 14 })[n.type] || 7;
const yiweiLines = ["information", "execution", "prediction"].map((key) => {
  const route = tree.get("lab/" + key);
  return {
    id: "yiwei-line-" + key,
    type: "researchLine",
    label: route.label,
    title: route.label,
    method: route.note,
    note: "An analytical reading line assembled from paper methods and source author records. It is not an official laboratory taxonomy.",
    paperIds: route.children.map((id) => tree.get(id)?.record).filter(Boolean),
  };
});
const yiweiLineMap = new Map(yiweiLines.map((line) => [line.id, line]));
const safetyLayers = [
  {
    id: "safety-belief",
    type: "safetyLayer",
    label: "Uncertainty & information",
    method: "How should uncertainty affect information gathering and the decision to act?",
    note: "Cross-cutting analytical view. The papers keep their primary field classifications and source-authored claims.",
    paperKeys: ["clarity_probe", "safe_exploration_gp", "conformal_risk"],
  },
  {
    id: "safety-constraints",
    type: "safetyLayer",
    label: "Risk constraints & admissible actions",
    method: "Which candidate actions satisfy explicit risk or control constraints under the method's assumptions?",
    note: "This layer groups constraint mechanisms across planning and interactive control; it does not imply one shared guarantee.",
    paperKeys: ["clarity_probe", "capability", "world_psf"],
  },
  {
    id: "safety-recovery",
    type: "safetyLayer",
    label: "Backup & recoverability",
    method: "Does the selected action preserve access to a stated fallback or recovery continuation?",
    note: "Recovery claims depend on the paper's dynamics, actuation, terminal and backup assumptions.",
    paperKeys: ["backup", "world_psf"],
  },
  {
    id: "safety-learning",
    type: "safetyLayer",
    label: "Safe exploration & learning",
    method: "How can interaction acquire useful information while respecting a defined safe set or risk condition?",
    note: "The included methods use different assumptions and safety definitions; compare their stated guarantees at the paper level.",
    paperKeys: ["safe_exploration_gp", "clarity_probe"],
  },
];
const safetyLayerMap = new Map(safetyLayers.map((layer) => [layer.id, { ...layer, paperIds: layer.paperKeys.map((key) => source.nodes.find((n) => n.type === "paper" && n.key === key)?.id).filter(Boolean) }]));
const safetyHub = {
  id: "safety-lens",
  type: "safetyLens",
  label: "Safety across the agenda",
  title: "Safety across the agenda",
  method: "Safety appears at several distinct interfaces: uncertainty and information, risk constraints, backup recoverability, and safe exploration.",
  note: "This is a cross-cutting analytical lens, not a separate paper cluster. Each paper remains connected to its source-defined primary field.",
};
function splitLabel(text, max = 23) {
  const rows = [""];
  for (const word of text.split(/\s+/)) {
    if ((rows.at(-1) + " " + word).trim().length > max && rows.at(-1)) rows.push(word);
    else rows[rows.length - 1] = (rows.at(-1) + " " + word).trim();
  }
  return rows;
}
const stored = () => {
  try {
    return JSON.parse(localStorage.getItem("atlas-network-positions-v1")) || {};
  } catch {
    return {};
  }
};
export default function NetworkCanvas({ onSelect, onEdgeSelect, requestedId, guideId, tourStep }) {
  const area = useRef(),
    fg = useRef(),
    positions = useRef(stored()),
    pool = useRef(new Map()),
    pointer = useRef(null),
    labels = useRef([]),
    lastClick = useRef({}),
    isDragging = useRef(false),
    fitOnce = useRef(false);
  const [chapter, setChapter] = useState(0),
    [pathId, setPathId] = useState("consequences"),
    [introOpen, setIntroOpen] = useState(true);
  const currentPath = paths.find((p) => p.id === pathId);
  const steps = ["Research questions", "Technical landscape", "Research connections", "Papers & evidence"];
  const lookup = (id) =>
    id === "root" ? root : id === safetyHub.id ? safetyHub : safetyLayerMap.get(id) || yiweiLineMap.get(id) || pathRecords.find((p) => p.id === id) || records.get(id);
  const [size, setSize] = useState({ width: 1000, height: 700 }),
    [expanded, setExpanded] = useState(new Set()),
    [hover, setHover] = useState(null),
    [selected, setSelected] = useState(null),
    [all, setAll] = useState(false),
    [safetyLens, setSafetyLens] = useState(false),
    [frozen, setFrozen] = useState(false),
    [tip, setTip] = useState(null);
  useEffect(() => {
    if (tourStep == null) return;
    setPathId("consequences");
    setChapter(tourStep);
    setAll(false);
    setHover(null);
    setSelected(null);
    fitOnce.current = false;
  }, [tourStep]);
  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      const b = entries[0].contentRect;
      setSize({ width: b.width, height: b.height });
    });
    observer.observe(area.current);
    return () => observer.disconnect();
  }, []);
  const graph = useMemo(() => {
    const ids = new Set(
      chapter === 0
        ? ["root", ...pathRecords.map((n) => n.id)]
        : chapter === 1
          ? ["root", "question-" + pathId, ...currentPath.fields.map((id) => "cluster-" + id)]
          : [
              "root",
              "question-" + pathId,
              ...currentPath.fields.map((id) => "cluster-" + id),
              ...currentPath.projects.map((id) => "project-" + id),
              ...currentPath.aims.map((id) => "aim-" + id),
              "person-yiwei",
            ]
    );
    if (chapter === 3) pathPaperIds(currentPath).forEach((id) => ids.add(id));
    if (safetyLens) ids.add(safetyHub.id);
    if (all) {
      coreIds.forEach((id) => ids.add(id));
      pathRecords.forEach((n) => ids.add(n.id));
    }
    if (all) source.nodes.filter((n) => n.type === "paper").forEach((n) => ids.add(n.id));
    expanded.forEach((id) => {
      const r = lookup(id);
      if (r?.type === "cluster") source.nodes.filter((n) => n.type === "paper" && n.cluster === r.cluster).forEach((n) => ids.add(n.id));
      if (r?.stages) r.stages.forEach((id) => ids.add(id));
      if (id === "person-yiwei") yiweiLines.forEach((line) => ids.add(line.id));
      else if (r?.type === "person") source.edges.filter((e) => e.source === id && e.kind === "Coauthored").forEach((e) => ids.add(e.target));
      if (yiweiLineMap.has(id)) yiweiLineMap.get(id).paperIds.forEach((paperId) => ids.add(paperId));
      if (safetyLens && id === safetyHub.id) safetyLayers.forEach((layer) => ids.add(layer.id));
      if (safetyLens && safetyLayerMap.has(id))
        safetyLayerMap.get(id).paperIds.forEach((paperId) => {
          ids.add(paperId);
          const paper = records.get(paperId);
          if (paper?.cluster) ids.add("cluster-" + paper.cluster);
        });
      if (r?.type === "question") {
        const p = paths.find((p) => "question-" + p.id === id);
        p.fields.forEach((c) => ids.add("cluster-" + c));
      }
      if (r?.type === "paper")
        source.edges
          .filter((e) => e.source === id || e.target === id)
          .forEach((e) => {
            ids.add(e.source);
            ids.add(e.target);
          });
    });
    if (requestedId && records.has(requestedId)) {
      ids.add(requestedId);
      const r = records.get(requestedId);
      if (r.type === "paper") ids.add("cluster-" + r.cluster);
      if (r.parent) ids.add(r.parent);
    }
    const ns = [...ids]
      .map((id, i) => {
        if (pool.current.has(id)) return pool.current.get(id);
        const r = lookup(id),
          n = { ...r };
        if (!r) return null;
        const a = n.type === "question" ? -Math.PI * 0.72 + n.index * Math.PI * 0.5 : i * 2.39996323,
          rad = n.type === "question" ? 230 : n.type === "paper" ? 340 : n.type === "cluster" ? 265 : n.type === "agenda" ? 155 : 360;
        const saved = positions.current[id];
        n.x = saved?.x ?? (id === "root" ? 0 : Math.cos(a) * rad);
        n.y = saved?.y ?? (id === "root" ? 0 : Math.sin(a) * rad * 0.7);
        if (saved) {
          n.fx = n.x;
          n.fy = n.y;
        }
        if (id === "root") {
          n.fx = n.x;
          n.fy = n.y;
        }
        pool.current.set(id, n);
        return n;
      })
      .filter(Boolean);
    const links = source.edges.filter((e) => ids.has(e.source) && ids.has(e.target)).map((e) => ({ ...e, source: e.source, target: e.target }));
    yiweiLines.forEach((line) => {
      if (ids.has("person-yiwei") && ids.has(line.id))
        links.push({ id: "analysis-" + line.id, source: "person-yiwei", target: line.id, kind: "Analytical research line", reason: line.note, basis: "Editorial synthesis; verified coauthorship remains represented by the separate source author edges." });
      if (ids.has(line.id))
        line.paperIds.filter((id) => ids.has(id)).forEach((id) => links.push({ id: line.id + "-paper-" + id, source: line.id, target: id, kind: "Analytical grouping", reason: line.method, basis: "Curated reading route based on paper topics and methods; not an official lab taxonomy." }));
    });
    if (safetyLens && ids.has(safetyHub.id)) {
      safetyLayers.forEach((layer) => {
        const resolved = safetyLayerMap.get(layer.id);
        if (ids.has(layer.id)) links.push({ id: "safety-hub-" + layer.id, source: safetyHub.id, target: layer.id, kind: "Cross-cutting safety lens", reason: layer.method, basis: "Analytical lens across source-defined fields." });
        if (ids.has(layer.id)) resolved.paperIds.filter((id) => ids.has(id)).forEach((id) => links.push({ id: layer.id + "-paper-" + id, source: layer.id, target: id, kind: "Safety analysis", reason: layer.method, basis: "Cross-cutting analytical grouping; not the paper's primary classification or a claim of a shared guarantee." }));
      });
    }
    source.nodes
      .filter((n) => n.type === "agenda" && ids.has(n.id))
      .forEach((n) =>
        links.push({
          id: "central-" + n.id,
          source: "root",
          target: n.id,
          kind: "Proposed investigation",
          reason: n.question,
          basis: "Four studies of the central research question",
        })
      );
    const yiweiPapers = source.edges.filter((e) => e.source === "person-yiwei" && ids.has(e.target) && e.kind === "Coauthored");
    if (ids.has("person-yiwei") && !yiweiPapers.length)
      links.push({
        id: "reference-yiwei",
        source: "person-yiwei",
        target: "question-" + pathId,
        kind: "Research-line connection",
        reason:
          pathId === "consequences"
            ? "DARE provides a source-verified mechanism for retrospective correction of contact rollouts. The proposed connection asks whether that correction changes candidate-action decisions."
            : pathId === "evidence"
              ? "Multimodal belief and clarity-adaptive planning connect interactive information gathering to control. The proposed contact-learning study changes the physical observation model and evaluates the value of another interaction."
              : pathId === "execution"
                ? "Capability-aware responsibility, backup maneuvers and constraint-based execution study the actions available to the robot. The proposed study tests executable continuations when predictions evolve."
                : "Learned dynamics and retrospective correction supply concrete model-update interfaces. Their connection to selective revision and long-term retention is a proposed research extension, not an established claim.",
        basis: "Source-grounded methodological synthesis; unfold the researcher to inspect verified coauthored papers",
      });
    expanded.forEach((id) => {
      const r = records.get(id);
      if (r?.stages?.length)
        links.push({
          id: "first-" + id,
          source: id,
          target: r.stages[0],
          kind: "Project progression",
          reason: "Open the project’s internal methodological and diagnostic trajectory.",
          basis: "Applicant project record",
        });
    });
    pathRecords
      .filter((q) => ids.has(q.id))
      .forEach((q) => {
        links.push({
          id: "question-root-" + q.id,
          source: "root",
          target: q.id,
          kind: "Research question",
          reason: q.question,
          basis: "Scientific organization of the doctoral agenda",
        });
        const p = paths.find((p) => "question-" + p.id === q.id);
        [...p.fields.map((c) => "cluster-" + c), ...p.projects.map((c) => "project-" + c), ...p.aims.map((c) => "aim-" + c), ...pathPaperIds(p)]
          .filter((id) => ids.has(id))
          .forEach((id) =>
            links.push({
              id: "path-" + q.id + "-" + id,
              source: q.id,
              target: id,
              kind: "Question-driven connection",
              reason: lookup(id)?.type === "paper" ? lookup(id).connection : p.future,
              basis: "Analytical synthesis; inspect each source for its established claim",
            })
          );
      });
    return { nodes: ns, links };
  }, [expanded, all, safetyLens, requestedId, chapter, pathId]);
  const endpoint = (n) => (typeof n === "object" ? n.id : n);
  const focus = hover || selected || requestedId;
  const neighbors = useMemo(() => {
    if (!focus) return null;
    const ids = new Set([focus]);
    graph.links.forEach((e) => {
      const a = endpoint(e.source),
        b = endpoint(e.target);
      if (a === focus) ids.add(b);
      if (b === focus) ids.add(a);
    });
    return ids;
  }, [focus, graph]);
  const toggle = useCallback((id) => {
    if (id.startsWith("question-")) {
      setPathId(id.slice(9));
      setChapter((c) => Math.max(1, c));
      fitOnce.current = false;
    }
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    setHover(id);
  }, []);
  useEffect(() => {
    if (!fg.current) return;
    const g = fg.current;
    g.d3Force("charge").strength((n) => (n.type === "paper" ? -48 : -260));
    g.d3Force("link")
      .distance((e) => (e.kind === "Includes" ? 75 : e.kind === "Develops into" ? 90 : 145))
      .strength((e) => (e.kind === "Includes" ? 0.18 : 0.07));
    g.d3Force("collision", forceCollide((n) => (n.type === "paper" ? 12 : n.type === "root" ? 75 : n.type === "project" ? 42 : 67)).strength(0.8));
    g.d3ReheatSimulation();
  }, [graph]);
  useEffect(() => {
    if (!requestedId) {
      setSelected(null);
      return;
    }
    if (requestedId === selected || !pool.current.has(requestedId)) return;
    setSelected(requestedId);
    const n = pool.current.get(requestedId);
    if (n.type === "paper" && chapter === 0) {
      const p = paths.find((p) => p.fields.includes(n.cluster));
      if (p) setPathId(p.id);
      setChapter(3);
      fitOnce.current = false;
    }
    const timer = setTimeout(() => {
      if (fg.current && n) {
        fg.current.centerAt(n.x, n.y, 350);
        if (n.type === "paper" || n.type === "stage") fg.current.zoom(1.6, 350);
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [requestedId]);
  useEffect(() => {
    if (!guideId) return;
    const n = pool.current.get(guideId);
    if (n) {
      setSelected(n.id);
      fg.current?.centerAt(n.x, n.y, 450);
    }
  }, [guideId]);
  const activate = (node, event) => {
    const p = fg.current.screen2GraphCoords(event.offsetX, event.offsetY),
      badge = childrenCount(node) > 0,
      target = badge ? badgePosition(node) : null,
      onBadge = badge && Math.hypot(p.x - target.x, p.y - target.y) <= target.radius * 1.65;
    const double = lastClick.current.id === node.id && Date.now() - lastClick.current.time < 320;
    lastClick.current = { id: node.id, time: Date.now() };
    if (onBadge || double) {
      toggle(node.id);
      return;
    }
    if (node.type === "question") {
      setPathId(node.id.slice(9));
      setChapter((c) => Math.max(1, c));
      setHover(null);
      fitOnce.current = false;
      return;
    }
    setSelected(node.id);
    onSelect(node);
  };
  function childrenCount(n) {
    if (n.type === "question") return paths.find((p) => "question-" + p.id === n.id).fields.length;
    if (n.type === "safetyLens") return safetyLayers.length;
    if (n.type === "safetyLayer") return safetyLayerMap.get(n.id)?.paperIds.length || 0;
    if (n.type === "researchLine") return n.paperIds.length;
    if (n.type === "cluster") return source.nodes.filter((p) => p.type === "paper" && p.cluster === n.cluster).length;
    if (n.stages) return n.stages.length;
    if (n.type === "person") return n.id === "person-yiwei" ? yiweiLines.length : source.edges.filter((e) => e.source === n.id && e.kind === "Coauthored").length;
    if (n.type === "paper") return source.edges.filter((e) => e.source === n.id || e.target === n.id).length;
    return 0;
  }
  function badgePosition(n, scale = fg.current?.zoom() || 1) {
    const near = pointer.current ? Math.max(0, 1 - Math.hypot(n.x - pointer.current.x, n.y - pointer.current.y) / (130 / scale)) : 0;
    const rr = radius(n) * (n.id === focus ? 1.45 : 1 + near * 0.35);
    return { x: n.x + rr + 11 / scale, y: n.y - rr + 3 / scale, radius: 8 / scale };
  }
  const paint = (n, ctx, scale) => {
    const r = radius(n),
      near = pointer.current ? Math.max(0, 1 - Math.hypot(n.x - pointer.current.x, n.y - pointer.current.y) / (130 / scale)) : 0,
      chosen = n.id === focus,
      connected = neighbors?.has(n.id),
      alpha = neighbors && !connected ? 0.16 : 1;
    const mag = chosen ? 1.45 : 1 + near * 0.35,
      rr = r * mag;
    ctx.globalAlpha = alpha;
    if (near > 0 || chosen) {
      ctx.beginPath();
      ctx.arc(n.x, n.y, rr + 7 / scale, 0, Math.PI * 2);
      ctx.fillStyle = (n.color || colors[n.type]) + "15";
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(n.x, n.y, rr, 0, Math.PI * 2);
    ctx.fillStyle = n.type === "root" ? "#edf0e5" : n.type === "cluster" ? "#eee5d3" : n.color || colors[n.type];
    ctx.fill();
    ctx.strokeStyle = n.type === "root" ? "#c4cfb7" : n.type === "cluster" ? colors[n.type] : "#fbfaf6";
    ctx.lineWidth = chosen ? 2 / scale : 1 / scale;
    ctx.stroke();
    const count = childrenCount(n);
    if (count) {
      const { x, y, radius: badgeRadius } = badgePosition(n, scale);
      ctx.beginPath();
      ctx.arc(x, y, badgeRadius, 0, Math.PI * 2);
      ctx.fillStyle = "#fffdf7";
      ctx.fill();
      ctx.strokeStyle = colors[n.type];
      ctx.lineWidth = 0.8 / scale;
      ctx.stroke();
      ctx.fillStyle = colors[n.type];
      ctx.font = `${11 / scale}px "DM Sans",sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(expanded.has(n.id) ? "−" : "+", x, y);
    }
    if (n.type === "root") {
      ctx.fillStyle = "#40523d";
      ctx.font = "15px Georgia";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ["Useful physical", "knowledge"].forEach((t, i) => ctx.fillText(t, n.x, n.y - 9 + i * 20));
      ctx.globalAlpha = 1;
      return;
    }
    const show =
      chosen ||
      n.type === "question" ||
      n.type === "agenda" ||
      n.type === "cluster" ||
      n.type === "project" ||
      n.type === "researchLine" ||
      n.type === "safetyLens" ||
      n.type === "safetyLayer" ||
      (n.type === "person" && !neighbors) ||
      (n.type === "paper" && chosen) ||
      (n.type === "stage" && connected);
    if (show) {
      const font = Math.max(10 / scale, n.type === "paper" ? 12 / scale : 13 / scale),
        rows = splitLabel(n.label, n.type === "paper" ? 32 : 24),
        w = Math.max(...rows.map((t) => t.length)) * font * 0.55 + 12,
        h = rows.length * (font + 3) + 8;
      const spots = [
        { x: n.x + rr + 10 / scale, y: n.y - h / 2 },
        { x: n.x - w / 2, y: n.y + rr + 8 / scale },
        { x: n.x - w - rr - 10 / scale, y: n.y - h / 2 },
      ];
      const spot =
        spots.find((b) => !labels.current.some((q) => b.x < q.x + q.w && b.x + w > q.x && b.y < q.y + q.h && b.y + h > q.y)) ||
        (chosen ? spots[0] : null);
      if (spot) {
        labels.current.push({ ...spot, w, h });
        ctx.font = `${font}px "DM Sans","Segoe UI",sans-serif`;
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        ctx.lineJoin = "round";
        ctx.lineWidth = 4 / scale;
        ctx.strokeStyle = "#fbfaf7";
        ctx.fillStyle = n.type === "agenda" ? "#98573c" : n.type === "cluster" ? "#846739" : "#435640";
        rows.forEach((t, i) => {
          ctx.strokeText(t, spot.x + 5, spot.y + 4 + i * (font + 3));
          ctx.fillText(t, spot.x + 5, spot.y + 4 + i * (font + 3));
        });
      }
    }
    ctx.globalAlpha = 1;
  };
  useEffect(() => {
    window.NETWORK = {
      getGraph: () => graph,
      setChapter,
      setPath: setPathId,
      getChapter: () => chapter,
      expand: toggle,
      graphToScreen: (x, y) => fg.current.graph2ScreenCoords(x, y),
      screenToGraph: (x, y) => fg.current.screen2GraphCoords(x, y),
      fit: () => fg.current.zoomToFit(400, 90),
      zoom: (scale) => scale == null ? fg.current.zoom() : fg.current.zoom(scale, 0),
      badge: (id) => badgePosition(pool.current.get(id)),
      getExpanded: () => [...expanded],
      positions: () => positions.current,
    };
  }, [graph, toggle, chapter, expanded, focus]);
  return (
    <div className={`network-experience ${introOpen ? "" : "intro-hidden"}`}>
      <aside className="research-introduction">
        <div className="intro-topline">
          <span>EXPLORE THE RESEARCH</span>
          <button aria-label="Hide research introduction" onClick={() => setIntroOpen(false)}>
            −
          </button>
        </div>
        <nav className="depth-steps" aria-label="Research map levels">
          {steps.map((label, i) => (
            <button
              key={label}
              className={chapter === i ? "current" : chapter > i ? "visited" : ""}
              aria-current={chapter === i ? "step" : undefined}
              onClick={() => {
                setChapter(i);
                setHover(null);
                fitOnce.current = false;
              }}
            >
              <span>0{i + 1}</span>
              {label}
            </button>
          ))}
        </nav>
        <div className="intro-reading">
          <small>
            0{chapter + 1} / {steps[chapter].toUpperCase()}
          </small>
          <h1>{chapter === 0 ? "Begin with four questions." : currentPath.title}</h1>
          <p>
            {chapter === 0
              ? "How can interaction produce physical knowledge useful for new actions? Start with a question, then reveal its methods, research connections and evidence."
              : chapter === 1
                ? currentPath.technique
                : chapter === 2
                  ? currentPath.contribution
                  : currentPath.tension}
          </p>
          {chapter > 0 && (
            <>
              <h2>{chapter === 1 ? "The distinction to preserve" : chapter === 2 ? "Where the research can go" : "The proposed investigation"}</h2>
              <p>{chapter === 1 ? currentPath.tension : currentPath.future}</p>
            </>
          )}
          <div className="question-routes">
            {paths.map((p, i) => (
              <button
                key={p.id}
                className={chapter > 0 && pathId === p.id ? "active" : ""}
                onClick={() => {
                  setPathId(p.id);
                  if (chapter === 0) setChapter(1);
                  setSelected(null);
                  setHover(null);
                  fitOnce.current = false;
                }}
              >
                <span>0{i + 1}</span>
                {p.short}
                <i>↗</i>
              </button>
            ))}
          </div>
          {chapter === 3 && (
            <div className="entry-papers">
              <h2>Follow a representative method</h2>
              {pathPaperIds(currentPath).map((id) => {
                const p = records.get(id);
                return (
                  <button
                    key={id}
                    onClick={() => {
                      setSelected(id);
                      onSelect(p);
                    }}
                  >
                    <strong>{p.label}</strong>
                    <small>{p.date} · method, boundary, agenda connection</small>
                  </button>
                );
              })}
            </div>
          )}
        </div>
        <div className="intro-bottom">
          <button
            disabled={chapter === 0}
            onClick={() => {
              setChapter((c) => c - 1);
              fitOnce.current = false;
            }}
          >
            ← Back
          </button>
          <button
            onClick={() => {
              if (chapter === 3) setIntroOpen(false);
              else setChapter((c) => Math.min(3, c + 1));
              fitOnce.current = false;
            }}
          >
            {chapter === 3 ? "Explore the evidence" : "Reveal " + steps[chapter + 1] + " →"}
          </button>
        </div>
        <p className="intro-free-note">Every scene is the same free network. Drag, unfold or follow a connection at any point.</p>
      </aside>
      <div
        ref={area}
        className="free-network network-space"
        onMouseMove={(e) => {
          const box = area.current.getBoundingClientRect();
          if (fg.current) pointer.current = fg.current.screen2GraphCoords(e.clientX - box.left, e.clientY - box.top);
        }}
        onMouseLeave={() => {
          pointer.current = null;
          setHover(null);
          setTip(null);
        }}
      >
        <ForceGraph2D
          ref={fg}
          width={size.width}
          height={size.height}
          graphData={graph}
          backgroundColor="#faf9f5"
          nodeId="id"
          nodeLabel={() => ""}
          nodeVal={(n) => radius(n) ** 2 / 20}
          nodeRelSize={4}
          cooldownTicks={100}
          d3AlphaDecay={0.035}
          d3VelocityDecay={0.42}
          enableNodeDrag
          enablePanInteraction
          enableZoomInteraction
          nodeCanvasObject={paint}
          onRenderFramePre={() => {
            labels.current = [];
          }}
          linkColor={(e) =>
            neighbors ? (neighbors.has(endpoint(e.source)) && neighbors.has(endpoint(e.target)) ? "#a17b58aa" : "#81907c10") : "#8a9a7c45"
          }
          linkWidth={(e) => (e.kind === "Includes" ? 0.5 : 1)}
          linkLineDash={(e) => /Analytical|Safety analysis|safety lens/.test(e.kind) ? [4, 4] : null}
          linkCurvature={0.12}
          linkDirectionalArrowLength={(e) => (focus && (endpoint(e.source) === focus || endpoint(e.target) === focus) ? 3 : 0)}
          linkDirectionalArrowRelPos={1}
          linkDirectionalParticles={(e) => (focus && (endpoint(e.source) === focus || endpoint(e.target) === focus) ? 2 : 0)}
          linkDirectionalParticleWidth={1.5}
          linkDirectionalParticleSpeed={0.003}
          nodePointerAreaPaint={(n, color, ctx) => {
            const scale = fg.current?.zoom() || 1,
              badge = badgePosition(n, scale);
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(n.x, n.y, radius(n) + 7 / scale, 0, Math.PI * 2);
            ctx.fill();
            if (childrenCount(n)) {
              ctx.beginPath();
              ctx.arc(badge.x, badge.y, badge.radius * 1.65, 0, Math.PI * 2);
              ctx.fill();
            }
          }}
          onNodeHover={(n) => {
            if (isDragging.current) return;
            setHover(n?.id || null);
            setTip(n ? { label: n.label, kind: n.type, body: (n.question || n.method || "").slice(0, 200) } : null);
          }}
          onNodeClick={activate}
          onNodeRightClick={(n) => toggle(n.id)}
          onNodeDrag={() => {
            isDragging.current = true;
            setTip(null);
          }}
          onNodeDragEnd={(n) => {
            n.fx = n.x;
            n.fy = n.y;
            positions.current[n.id] = { x: n.x, y: n.y };
            localStorage.setItem("atlas-network-positions-v1", JSON.stringify(positions.current));
            isDragging.current = false;
          }}
          onLinkClick={(e) => onEdgeSelect({ id: e.id, data: e })}
          onBackgroundClick={() => {
            setSelected(null);
            setHover(null);
            setTip(null);
          }}
          onEngineStop={() => {
            if (!fitOnce.current) {
              fitOnce.current = true;
              fg.current?.zoomToFit(500, 100);
            }
          }}
        />
        {!introOpen && (
          <button className="restore-intro" onClick={() => setIntroOpen(true)}>
            Research introduction →
          </button>
        )}
        <div className="network-controls">
          <button aria-label="Zoom free network in" onClick={() => fg.current.zoom(fg.current.zoom() * 1.2, 180)}>
            +
          </button>
          <button aria-label="Zoom free network out" onClick={() => fg.current.zoom(fg.current.zoom() / 1.2, 180)}>
            −
          </button>
          <button onClick={() => fg.current.zoomToFit(450, 100)}>Fit network</button>
          <button className={all ? "enabled" : ""} onClick={() => setAll(!all)}>
            {all ? "Gather papers" : "All 110 papers"}
          </button>
          <button
            className={safetyLens ? "enabled" : ""}
            aria-pressed={safetyLens}
            title="Show safety evidence across uncertainty, constraints, recovery and safe exploration"
            onClick={() => setSafetyLens((value) => !value)}
          >
            Safety lens
          </button>
          <button
            onClick={() => {
              setExpanded(new Set());
              setAll(false);
              positions.current = {};
              localStorage.removeItem("atlas-network-positions-v1");
              pool.current.forEach((n) => {
                delete n.fx;
                delete n.fy;
              });
              fg.current?.d3ReheatSimulation();
              fitOnce.current = false;
            }}
          >
            Reset network
          </button>
          <button
            onClick={() => {
              if (frozen) fg.current.resumeAnimation();
              else fg.current.pauseAnimation();
              setFrozen(!frozen);
            }}
          >
            {frozen ? "Resume" : "Pause motion"}
          </button>
        </div>
        <div className="network-scale">
          <span>FREE RELATIONSHIP NETWORK</span>
          <small>
            {graph.nodes.length} visible nodes · {graph.links.length} academic connections
          </small>
        </div>
        {tip && (
          <div className="network-tooltip">
            <small>{tip.kind}</small>
            <strong>{tip.label}</strong>
            <p>{tip.body}</p>
            <span>Drag freely · click to read · + or double-click unfolds neighbors</span>
          </div>
        )}
      </div>
    </div>
  );
}
