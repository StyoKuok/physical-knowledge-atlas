import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ReactFlow,
  Handle,
  Position,
  Controls,
  MiniMap,
  Background,
  BaseEdge,
  EdgeLabelRenderer,
  MarkerType,
  useReactFlow,
  useNodesState,
} from "@xyflow/react";
import { source, records, tree, ancestors, descendants, findRecord, initialExpanded, layout, nodeKinds } from "./map-data";
import NetworkCanvas from "./NetworkCanvas";
import PaperFigures from "./PaperFigures";

const readLocal = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
function initialSelection() {
  const id = new URLSearchParams(location.hash.slice(1)).get("node");
  if (!id) return null;
  return tree.has(id) ? id : findRecord(id)?.id || null;
}
const ResearchNode = memo(({ id, data }) => {
  const root = id === "root",
    paper = data.source?.type === "paper";
  return (
    <div
      data-map-node={id}
      className={`topic ${root ? "central-topic" : ""} ${paper ? "paper-topic" : ""} ${data.focused ? "topic-focused" : ""} ${data.muted ? "topic-muted" : ""}`}
      style={{ width: data.w, height: data.h, "--branch-color": data.color }}
      onMouseEnter={() => data.hover(id)}
      onMouseLeave={() => data.hover(null)}
    >
      <Handle type="target" position={Position.Left} id="l" isConnectable={data.connectMode} />
      <Handle type="source" position={Position.Right} id="r" isConnectable={data.connectMode} />
      <Handle type="source" position={Position.Left} id="l" isConnectable={data.connectMode} />
      <Handle type="target" position={Position.Right} id="r" isConnectable={data.connectMode} />
      <div className="topic-text">
        {root && <span className="root-eyebrow">A DOCTORAL RESEARCH ATLAS</span>}
        {data.text.map((line, i) => (
          <span key={i}>{line}</span>
        ))}
        {root && <small>experience · evidence · action · reuse</small>}
      </div>
      {!root && <div className="branch-underline" />}
      {data.source?.type === "paper" && <span className="node-meta">{data.source.date} · source & analysis</span>}
      {data.source?.type === "stage" && <span className="node-meta">{data.source.status}</span>}
      {data.children.length > 0 && (
        <button
          className={`fold-toggle nodrag nopan ${data.side === -1 && !root ? "fold-left" : ""}`}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            data.toggle(id);
          }}
          aria-label={`${data.expanded ? "Collapse" : "Expand"} ${data.label}`}
          title={`${data.expanded ? "Gather this branch" : "Unfold " + data.children.length + " branches"}`}
        >
          {data.expanded ? "−" : "+"}
          <span>{!data.expanded ? data.children.length : ""}</span>
        </button>
      )}
    </div>
  );
});
function ResearchEdge({ id, sourceX, sourceY, targetX, targetY, data, selected, markerEnd }) {
  const { screenToFlowPosition } = useReactFlow();
  const custom = data.bend;
  const sign = targetX >= sourceX ? 1 : -1,
    dx = Math.max(50, Math.abs(targetX - sourceX) * 0.48);
  const mid = custom || { x: (sourceX + targetX) / 2, y: (sourceY + targetY) / 2 - (data.cross ? 80 : 0) };
  const path =
    custom || data.cross
      ? `M${sourceX},${sourceY} Q${mid.x},${mid.y} ${targetX},${targetY}`
      : `M${sourceX},${sourceY} C${sourceX + dx * sign},${sourceY} ${targetX - dx * sign},${targetY} ${targetX},${targetY}`;
  const beginBend = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const move = (ev) => data.changeBend(id, screenToFlowPosition({ x: ev.clientX, y: ev.clientY }));
    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop, { once: true });
  };
  return (
    <>
      <BaseEdge
        id={id}
        path={path}
        markerEnd={markerEnd}
        interactionWidth={18}
        style={{
          stroke: data.color || "#77847a",
          strokeWidth: data.cross ? 1.4 : 2.1,
          strokeDasharray: data.cross ? "5 6" : undefined,
          opacity: data.muted ? 0.1 : data.cross ? 0.64 : 0.68,
        }}
      />
      {selected && (
        <>
          <circle className="curve-control nodrag nopan" data-curve-handle={id} cx={mid.x} cy={mid.y} r="7" onPointerDown={beginBend} />
          <EdgeLabelRenderer>
            <div className="edge-caption nodrag nopan" style={{ transform: `translate(-50%, -130%) translate(${mid.x}px,${mid.y}px)` }}>
              {data.kind}
              <small>Drag the dot to bend this line</small>
            </div>
          </EdgeLabelRenderer>
        </>
      )}
    </>
  );
}
const nodeTypes = { research: ResearchNode },
  edgeTypes = { research: ResearchEdge };

function Section({ title, children }) {
  return children ? (
    <section className="reading-section">
      <h3>{title}</h3>
      <p>{children}</p>
    </section>
  ) : null;
}
function RecordDetails({ item, edge, navigate, close }) {
  const r = records.get(item?.record),
    detail = r || item,
    related = r ? source.edges.filter((e) => (e.source === r.id || e.target === r.id) && e.kind !== "Includes" && e.kind !== "Develops into") : [];
  if (!item && !edge) return null;
  return (
    <aside className="reading-drawer" aria-label="Research details">
      <button className="drawer-close" aria-label="Close research details" onClick={close}>
        ×
      </button>
      {edge ? (
        <>
          <div className="reading-kicker">ACADEMIC RELATIONSHIP</div>
          <h2>{edge.data.kind}</h2>
          <Section title="Why these nodes are connected">{edge.data.reason}</Section>
          <Section title="Evidence type">{edge.data.basis}</Section>
          <p className="quiet-note">This relationship retains its source and interpretation as you explore the network.</p>
        </>
      ) : (
        <>
          <div className="reading-kicker" style={{ color: item.color }}>
            {r ? nodeKinds[r.type] : item.id === "root" ? "Central research question" : "Research route"}
          </div>
          <h2>{r?.title || item.label}</h2>
          {r?.type === "paper" && r.label !== r.title && <p className="paper-alias">{r.label}</p>}
          {r?.type === "paper" && (
            <p className="reading-citation">
              {r.authors.slice(0, 3).join(", ")}
              {r.authors.length > 3 ? " et al." : ""}
            </p>
          )}
          {r?.status && (
            <p className="reading-status">
              {r.status}
              {r.type === "paper" ? " · " + r.date : ""}
            </p>
          )}
          {r?.question && <p className="reading-lead">{r.question}</p>}
          {!r && <p className="reading-lead">{item.note}</p>}
          {r?.type === "paper" ? (
            <>
              <Section title="The method and what it establishes">{r.method}</Section>
              <Section title="Where the claim stops">{r.boundary}</Section>
              <Section title="Connection to the agenda">{r.connection}</Section>
              <PaperFigures key={r.id} paperId={r.id} />
              <details>
                <summary>Original abstract & source record</summary>
                <p>{r.abstract || "Follow the original source for its full abstract."}</p>
                <p>
                  <strong>Authors:</strong> {r.authors.join(", ")}
                </p>
                <p>
                  <strong>Reading coverage:</strong> {r.reading}
                </p>
                <p>{r.basis}</p>
              </details>
            </>
          ) : (
            <>
              <Section title={detail?.type === "agenda" ? "Proposed investigation" : "Research reasoning"}>{detail?.method || detail?.note}</Section>
              <Section title="Technical interfaces">{detail?.stack || detail?.subtitle}</Section>
              <Section title="How it can be tested">{detail?.evidence || detail?.connection}</Section>
              <Section title="Conditions and alternatives">{detail?.boundary}</Section>
            </>
          )}
          {r?.url && (
            <a className="original-link" href={r.url} target="_blank" rel="noopener noreferrer">
              Open {r.type === "paper" ? "original paper" : "project evidence"} ↗
            </a>
          )}
          {item.children.length > 0 && (
            <div className="reading-children">
              <h3>Explore inside this branch</h3>
              {item.children.map((id) => (
                <button key={id} onClick={() => navigate(id)}>
                  {tree.get(id).label}
                  <span>↗</span>
                </button>
              ))}
            </div>
          )}
          {related.length > 0 && (
            <div className="reading-children">
              <h3>Connections across the map</h3>
              {related.slice(0, 18).map((e) => {
                const target = records.get(e.source === r.id ? e.target : e.source),
                  destination = findRecord(target.id);
                return destination ? (
                  <button key={e.id} onClick={() => navigate(destination.id)}>
                    {target.label}
                    <small>{e.kind}</small>
                    <span>↗</span>
                  </button>
                ) : null;
              })}
            </div>
          )}
          {!r && item.id === "root" && (
            <Section title="A single research agenda">
              The map asks which physical distinctions a robot must learn, which evidence it should acquire, how predictions support executable
              actions, and what knowledge survives a change. Project diagnostics and existing methods provide evidence for four proposed studies.
            </Section>
          )}
        </>
      )}
    </aside>
  );
}

export default function App() {
  const initial = useMemo(initialSelection, []);
  const [expanded, setExpanded] = useState(() => new Set([...initialExpanded(), ...(initial ? ancestors(initial) : [])]));
  const [offsets, setOffsets] = useState(() => readLocal("atlas-mindmap-positions-v1", {}));
  const [bends, setBends] = useState(() => readLocal("atlas-mindmap-curves-v1", {}));
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [selected, setSelected] = useState(initial),
    [selectedEdge, setSelectedEdge] = useState(null),
    [hovered, setHovered] = useState(null);
  const [crossLinks, setCrossLinks] = useState(false),
    [connectMode, setConnectMode] = useState(false),
    [annotations, setAnnotations] = useState(() => readLocal("atlas-mindmap-annotations-v1", []));
  const [query, setQuery] = useState(""),
    [library, setLibrary] = useState(false),
    [libraryQuery, setLibraryQuery] = useState(""),
    [libraryField, setLibraryField] = useState("");
  const [guide, setGuide] = useState(-1),
    [help, setHelp] = useState(false),
    [message, setMessage] = useState("");
  const [mode, setMode] = useState("network"),
    [extraRecord, setExtraRecord] = useState(null);
  const { fitView, setCenter, getNodes, screenToFlowPosition } = useReactFlow();
  const searchRef = useRef(),
    dragRef = useRef(),
    initialized = useRef(false);
  const closeGuide = () => {
    localStorage.setItem("atlas-intro-tour-v1", "done");
    setGuide(-1);
  };
  useEffect(() => {
    if (!initial && !localStorage.getItem("atlas-intro-tour-v1")) setGuide(0);
  }, [initial]);
  const base = useMemo(() => layout(expanded, offsets), [expanded, offsets]);
  const toggle = useCallback(
    (id) =>
      setExpanded((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      }),
    []
  );
  const changeBend = useCallback((id, point) => setBends((prev) => ({ ...prev, [id]: point })), []);
  useEffect(() => {
    localStorage.setItem("atlas-mindmap-positions-v1", JSON.stringify(offsets));
  }, [offsets]);
  useEffect(() => {
    localStorage.setItem("atlas-mindmap-curves-v1", JSON.stringify(bends));
  }, [bends]);
  useEffect(() => {
    localStorage.setItem("atlas-mindmap-annotations-v1", JSON.stringify(annotations));
  }, [annotations]);
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(""), 2800);
    return () => clearTimeout(t);
  }, [message]);

  const navigate = useCallback(
    (id, zoom = true) => {
      if (!tree.has(id)) return;
      setExpanded((prev) => new Set([...prev, ...ancestors(id)]));
      setSelected(id);
      setExtraRecord(null);
      setSelectedEdge(null);
      setQuery("");
      setLibrary(false);
      history.replaceState(null, "", "#node=" + encodeURIComponent(id));
      if (zoom)
        setTimeout(() => {
          const n = getNodes().find((n) => n.id === id);
          if (n) setCenter(n.position.x + n.width / 2, n.position.y + n.height / 2, { zoom: 1.05, duration: reduced ? 0 : 500 });
        }, 140);
    },
    [getNodes, setCenter]
  );

  const active = hovered || selected;
  const activeIds = useMemo(() => {
    if (!active || !tree.has(active)) return null;
    const ids = new Set([active, ...ancestors(active), ...descendants(active)]),
      rec = tree.get(active).record;
    if (rec)
      source.edges
        .filter((e) => e.source === rec || e.target === rec)
        .forEach((e) => {
          const other = e.source === rec ? e.target : e.source;
          base.nodes.filter((n) => n.data.record === other).forEach((n) => ids.add(n.id));
        });
    return ids;
  }, [active, base.nodes]);
  useEffect(() => {
    setNodes(
      base.nodes.map((n) => ({
        ...n,
        selected: n.id === selected,
        data: { ...n.data, toggle, hover: setHovered, connectMode, focused: n.id === active, muted: !!activeIds && !activeIds.has(n.id) },
      }))
    );
    if (!initialized.current && base.nodes.length) {
      initialized.current = true;
      setTimeout(() => fitView({ padding: 0.16, maxZoom: 1.1, duration: 0 }), 150);
    }
  }, [base, toggle, selected, active, activeIds, connectMode, setNodes, fitView]);

  const edges = useMemo(() => {
    const result = base.edges.map((e) => ({
      ...e,
      selected: selectedEdge?.id === e.id,
      data: { ...e.data, bend: bends[e.id], changeBend, muted: !!activeIds && !(activeIds.has(e.source) && activeIds.has(e.target)) },
    }));
    const visible = new Map();
    base.nodes.forEach((n) => {
      if (n.data.record) {
        const list = visible.get(n.data.record) || [];
        list.push(n);
        visible.set(n.data.record, list);
      }
    });
    if (crossLinks || active)
      source.edges
        .filter((e) => !["Includes", "Develops into", "Contributes experience"].includes(e.kind))
        .forEach((e) => {
          if (!crossLinks && tree.get(active)?.record !== e.source && tree.get(active)?.record !== e.target) return;
          const a = visible.get(e.source)?.[0],
            b = visible.get(e.target)?.[0];
          if (!a || !b || a.id === b.id) return;
          const id = "cross:" + e.id,
            right = a.position.x < b.position.x;
          result.push({
            id,
            source: a.id,
            target: b.id,
            sourceHandle: right ? "r" : "l",
            targetHandle: right ? "l" : "r",
            type: "research",
            markerEnd: { type: MarkerType.ArrowClosed, width: 12, height: 12, color: "#859084" },
            selected: selectedEdge?.id === id,
            data: { ...e, cross: true, color: "#829080", bend: bends[id], changeBend },
          });
        });
    annotations
      .filter((e) => base.nodes.some((n) => n.id === e.source) && base.nodes.some((n) => n.id === e.target))
      .forEach((e) =>
        result.push({
          ...e,
          type: "research",
          selected: selectedEdge?.id === e.id,
          data: {
            kind: "Personal annotation",
            reason: "A locally drawn reference, stored on this device. It does not change the source-verified relationship database.",
            basis: "Visitor annotation",
            cross: true,
            color: "#9a7d98",
            bend: bends[e.id],
            changeBend,
          },
        })
      );
    return result;
  }, [base, crossLinks, active, activeIds, bends, changeBend, selectedEdge, annotations]);

  const startDrag = (_, n) => {
    const ids = new Set([n.id, ...descendants(n.id)]);
    dragRef.current = {
      start: { ...n.position },
      positions: new Map(
        getNodes()
          .filter((x) => ids.has(x.id))
          .map((x) => [x.id, { ...x.position }])
      ),
    };
  };
  const duringDrag = (_, n) => {
    const d = dragRef.current;
    if (!d) return;
    const dx = n.position.x - d.start.x,
      dy = n.position.y - d.start.y;
    setNodes((prev) =>
      prev.map((x) =>
        x.id !== n.id && d.positions.has(x.id) ? { ...x, position: { x: d.positions.get(x.id).x + dx, y: d.positions.get(x.id).y + dy } } : x
      )
    );
  };
  const stopDrag = (_, n) => {
    const d = dragRef.current;
    if (!d) return;
    const dx = n.position.x - d.start.x,
      dy = n.position.y - d.start.y;
    setOffsets((prev) => {
      const next = { ...prev };
      for (const id of [n.id, ...descendants(n.id)]) {
        next[id] = { x: (prev[id]?.x || 0) + dx, y: (prev[id]?.y || 0) + dy };
      }
      return next;
    });
    dragRef.current = null;
  };
  const allPapers = useMemo(() => source.nodes.filter((n) => n.type === "paper"), []);
  const suggestions = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    const seen = new Set();
    return [...tree.values()]
      .filter((n) => {
        const rec = records.get(n.record),
          identity = n.record || n.id;
        if (seen.has(identity)) return false;
        const match = terms.every((t) => [n.label, rec?.title, rec?.method, rec?.authors?.join(" ")].join(" ").toLowerCase().includes(t));
        if (match) seen.add(identity);
        return match;
      })
      .slice(0, 8);
  }, [query]);
  const libraryResults = allPapers.filter(
    (p) =>
      (!libraryField || p.cluster === libraryField) &&
      libraryQuery
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean)
        .every((t) => [p.label, p.title, p.method, p.authors.join(" ")].join(" ").toLowerCase().includes(t))
  );
  const guideSteps = [
    [
      "Begin with the research question",
      "Start from a decision a robot must make. The four routes ask what a useful prediction preserves, which evidence is worth acquiring, whether an action remains executable, and what experience should be retained.",
      null,
    ],
    [
      "Reveal the technical landscape",
      "Move from the question to the methods and fields that make it testable. Each branch represents a technical route; overlapping safety concerns remain visible as cross-cutting evidence rather than being mistaken for a single field.",
      "cluster-physical",
    ],
    [
      "Connect research lines and projects",
      "Yiwei Lyu sits between the agenda and her research directions. Expand her node to follow distinct lines, then inspect paper links to distinguish verified authorship from the atlas's analytical connections.",
      "person-yiwei",
    ],
    [
      "Inspect papers and visual evidence",
      "Open a paper to read its method, limits and connection to the agenda. Where the original source provides figures, the paper panel lets you inspect them with captions and follow the source directly.",
      source.nodes.find((n) => n.type === "paper" && n.key === "retrospective")?.id || null,
    ],
  ];
  const stepGuide = (index) => {
    setMode("network");
    setGuide(index);
    setSelected(null);
    setSelectedEdge(null);
    setExtraRecord(null);
    window.NETWORK?.setPath("consequences");
    window.NETWORK?.setChapter(index);
  };
  useEffect(() => {
    const fn = (e) => {
      if (e.key === "/" && !e.target.matches("input,textarea")) {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === "Escape") {
        setQuery("");
        setLibrary(false);
        setHelp(false);
        setSelected(null);
        setSelectedEdge(null);
        if (guide >= 0) closeGuide();
      }
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [guide]);
  useEffect(() => {
    window.ATLAS = {
      tree,
      source,
      getNodes,
      expand: toggle,
      navigate,
      getExpanded: () => [...expanded],
      getEdges: () => edges,
      reset: () => {
        setOffsets({});
        setBends({});
      },
    };
  }, [getNodes, toggle, navigate, expanded, edges]);
  const resetLayout = () => {
    setOffsets({});
    setBends({});
    setTimeout(() => fitView({ padding: 0.16, maxZoom: 1.1, duration: reduced ? 0 : 400 }), 100);
  };

  return (
    <div className={`atlas-app ${connectMode ? "connect-mode" : ""}`}>
      <header className="app-header">
        <button className="brand" onClick={() => fitView({ padding: 0.16, maxZoom: 1.1, duration: reduced ? 0 : 400 })}>
          <span className="brand-icon">↗</span>
          <span>
            Physical Knowledge Atlas
          </span>
        </button>
        <div className="search">
          <span aria-hidden="true">⌕</span>
          <input
            ref={searchRef}
            aria-label="Search research map"
            placeholder="Find a paper, project or question"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && suggestions[0]) navigate(suggestions[0].id);
            }}
          />
          <kbd>/</kbd>
          {query && (
            <div className="search-results">
              {suggestions.length ? (
                suggestions.map((n) => (
                  <button key={n.id} onClick={() => navigate(n.id)}>
                    {n.label}
                    <small>{records.get(n.record)?.type || "Research branch"}</small>
                  </button>
                ))
              ) : (
                <p>No matching research. Try a method or author.</p>
              )}
            </div>
          )}
        </div>
        <nav>
          <button onClick={() => stepGuide(0)}>Guided route</button>
          <button onClick={() => setLibrary(true)}>
            Papers <span>110</span>
          </button>
          <button onClick={() => setHelp(true)} aria-label="How to use this mind map">
            ?
          </button>
          <a href="https://styokuok.github.io/main/" target="_blank" rel="noopener noreferrer">
            About ↗
          </a>
        </nav>
      </header>
      <div className="canvas-toolbar">
        <div className="view-switch">
          <button className={mode === "network" ? "enabled" : ""} onClick={() => setMode("network")}>
            Free network
          </button>
          <button className={mode === "outline" ? "enabled" : ""} onClick={() => setMode("outline")}>
            Outline
          </button>
          <span className="toolbar-count">6 fields · 8 projects · 4 studies</span>
        </div>
        <div className="toolbar-buttons">
          {mode === "network" ? (
            <>
              <button onClick={() => window.NETWORK?.fit()}>Fit network</button>
              <button
                onClick={() => {
                  setSelected(null);
                  setExtraRecord(null);
                  setSelectedEdge(null);
                }}
              >
                Clear focus
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => {
                  setExpanded(initialExpanded());
                  setTimeout(() => fitView({ padding: 0.16, maxZoom: 1.1, duration: reduced ? 0 : 350 }), 100);
                }}
              >
                Overview
              </button>
              <button onClick={() => setExpanded(new Set(["root"]))}>Gather branches</button>
              <button className={crossLinks ? "enabled" : ""} aria-pressed={crossLinks} onClick={() => setCrossLinks(!crossLinks)}>
                Cross-links
              </button>
              <button className={connectMode ? "enabled" : ""} aria-pressed={connectMode} onClick={() => setConnectMode(!connectMode)}>
                Draw a note
              </button>
              <button onClick={resetLayout}>Auto layout</button>
            </>
          )}
          <button
            onClick={async () => {
              const url = new URL(location.href);
              if (selected) url.hash = "node=" + encodeURIComponent(selected);
              try {
                await navigator.clipboard.writeText(url.href);
                setMessage("Link to this research branch copied");
              } catch {
                setMessage(url.href);
              }
            }}
          >
            Share ↗
          </button>
        </div>
      </div>
      <main className="map-stage">
        {mode === "network" ? (
          <NetworkCanvas
            requestedId={extraRecord?.record || tree.get(selected)?.record || (selected === "root" ? "root" : null)}
            tourStep={guide >= 0 ? guide : null}
            guideId={guide >= 0 ? guideSteps[guide][2] : null}
            onSelect={(r) => {
              const item = r.id === "root" ? tree.get("root") : findRecord(r.id);
              if (item) navigate(item.id, false);
              else {
                setExtraRecord({ ...r, children: [], color: "#466d91" });
                setSelected(null);
                setSelectedEdge(null);
              }
            }}
            onEdgeSelect={(e) => {
              setSelectedEdge(e);
              setSelected(null);
              setExtraRecord(null);
            }}
          />
        ) : (
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            onNodesChange={onNodesChange}
            onNodeClick={(_, n) => navigate(n.id, false)}
            onNodeDoubleClick={(_, n) => {
              if (n.data.children.length) toggle(n.id);
            }}
            onNodeDragStart={startDrag}
            onNodeDrag={duringDrag}
            onNodeDragStop={stopDrag}
            onEdgeClick={(_, e) => {
              setSelectedEdge(e);
              setSelected(null);
            }}
            onPaneClick={() => {
              setSelected(null);
              setSelectedEdge(null);
            }}
            onConnect={(connection) => setAnnotations((prev) => [...prev, { ...connection, id: "note-" + Date.now() }])}
            nodesConnectable={connectMode}
            minZoom={0.12}
            maxZoom={2.8}
            defaultViewport={{ x: 0, y: 0, zoom: 0.65 }}
            proOptions={{ hideAttribution: true }}
            selectionOnDrag={false}
            selectNodesOnDrag={false}
            deleteKeyCode={null}
            fitViewOptions={{ padding: 0.16 }}
            ariaLabelConfig={{
              "controls.zoomIn.ariaLabel": "Zoom in",
              "controls.zoomOut.ariaLabel": "Zoom out",
              "controls.fitView.ariaLabel": "Fit entire mind map",
            }}
          >
            <Background color="#c8cec1" gap={24} size={0.7} />
            <Controls showInteractive={false} />
            <MiniMap pannable zoomable nodeColor={(n) => n.data.color} maskColor="#f8f7f3bb" ariaLabel="Mind map overview" />
          </ReactFlow>
        )}
        <div className="canvas-caption">
          <strong>One research question. Many routes into the evidence.</strong>
          <span>
            {mode === "network"
              ? "Drag any node freely · its relations follow · + / double-click opens neighbors · wheel to explore"
              : "+ / − unfolds a branch · drag a topic to move its subtree · wheel to zoom · select a line to shape its curve"}
          </span>
        </div>
        <RecordDetails
          item={extraRecord || (selected ? tree.get(selected) : null)}
          edge={selectedEdge}
          navigate={navigate}
          close={() => {
            setSelected(null);
            setExtraRecord(null);
            setSelectedEdge(null);
          }}
        />
        {guide >= 0 && (
          <div className="tour-backdrop" onClick={closeGuide}>
            <aside className="tour-panel" role="dialog" aria-modal="true" aria-labelledby="tour-title" onClick={(e) => e.stopPropagation()}>
              <button className="tour-close" aria-label="Close introduction" onClick={closeGuide}>×</button>
              <div className="tour-progress" aria-label={`Step ${guide + 1} of ${guideSteps.length}`}>
                <span>RESEARCH ATLAS</span>
                <strong>0{guide + 1}<i> / 0{guideSteps.length}</i></strong>
                <div>{guideSteps.map((_, i) => <b key={i} className={i <= guide ? "complete" : ""} />)}</div>
              </div>
              <small className="tour-kicker">STEP 0{guide + 1}</small>
              <h2 id="tour-title">{guideSteps[guide][0]}</h2>
              <p>{guideSteps[guide][1]}</p>
              <div className="tour-actions">
                <button className="tour-skip" onClick={closeGuide}>Skip tour</button>
                <div>
                  <button disabled={guide === 0} onClick={() => stepGuide(guide - 1)}>Back</button>
                  <button className="tour-next" onClick={() => guide === guideSteps.length - 1 ? closeGuide() : stepGuide(guide + 1)}>
                    {guide === guideSteps.length - 1 ? "Explore map" : "Next step"} <span>→</span>
                  </button>
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>
      <footer>
        <div className="map-legend">
          <span style={{ "--color": "#9a743d" }}>Field & papers</span>
          <span style={{ "--color": "#466d91" }}>Connected research</span>
          <span style={{ "--color": "#4b7a64" }}>My trajectory</span>
          <span style={{ "--color": "#b35f47" }}>Proposed agenda</span>
        </div>
        <a href="https://github.com/StyoKuok/physical-knowledge-atlas" target="_blank" rel="noopener noreferrer">
          Sources, reasoning & code ↗
        </a>
      </footer>
      {message && (
        <div className="toast" role="status">
          {message}
        </div>
      )}
      {library && (
        <div className="modal-shade" onClick={() => setLibrary(false)}>
          <section className="paper-library" role="dialog" aria-label="Paper library" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" aria-label="Close paper library" onClick={() => setLibrary(false)}>
              ×
            </button>
            <div className="reading-kicker">THE EVIDENCE COLLECTION</div>
            <h2>110 papers, inside one research map.</h2>
            <div className="library-filters">
              <input
                aria-label="Search papers"
                placeholder="Search methods, authors and questions…"
                value={libraryQuery}
                onChange={(e) => setLibraryQuery(e.target.value)}
              />
              <select aria-label="Filter papers by field" value={libraryField} onChange={(e) => setLibraryField(e.target.value)}>
                <option value="">All fields</option>
                {source.clusters.map((c) => (
                  <option value={c.key} key={c.key}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
            <p className="library-count">{libraryResults.length} papers · select one to unfold its path in the map</p>
            <div className="library-list">
              {libraryResults.map((p) => (
                <button key={p.id} onClick={() => navigate(findRecord(p.id).id)}>
                  <strong>{p.title}</strong>
                  <small>
                    {p.date} · {p.authors.slice(0, 3).join(", ")}
                    {p.authors.length > 3 ? " et al." : ""}
                  </small>
                  <p>{p.method}</p>
                  <span>Locate in mind map ↗</span>
                </button>
              ))}
            </div>
          </section>
        </div>
      )}
      {help && (
        <div className="modal-shade" onClick={() => setHelp(false)}>
          <section className="help-modal" role="dialog" aria-label="Mind map help" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" aria-label="Close help" onClick={() => setHelp(false)}>
              ×
            </button>
            <div className="reading-kicker">AN INFINITE CANVAS, WITH A RESEARCH HIERARCHY</div>
            <h2>
              Start at the center.
              <br />
              Unfold what interests you.
            </h2>
            <ol>
              <li>
                <strong>+ / −</strong> opens or gathers a subtree. Projects unfold into internal research steps; fields unfold into technical routes
                and papers.
              </li>
              <li>
                <strong>Drag a topic</strong> to move it and all its children. Connected Bézier curves follow. Auto layout restores the curated
                hierarchy.
              </li>
              <li>
                <strong>Hover</strong> to enlarge a topic and highlight its branch. Select it to read methods, evidence and open questions.
              </li>
              <li>
                <strong>Cross-links</strong> reveals scientific relationships between visible branches. A selected source also shows its direct
                connections.
              </li>
              <li>
                <strong>Select a curve</strong> and drag its round control point to shape it. Draw a note creates a clearly labeled local annotation.
              </li>
              <li>
                <strong>Search</strong> opens the exact path to a paper or project. Use the mini-map, wheel, pan and fit controls to navigate.
              </li>
            </ol>
            <p>Explore sources, methodological distinctions and proposed research directly in the map.</p>
            <a href="https://github.com/StyoKuok/physical-knowledge-atlas/blob/main/ATTRIBUTION.md" target="_blank" rel="noopener noreferrer">
              Sources & design references ↗
            </a>
          </section>
        </div>
      )}
    </div>
  );
}
