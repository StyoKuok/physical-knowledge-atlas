import { source } from "./map-data";

export const paths = [
  {
    id: "consequences",
    short: "Prediction & action",
    title: "When does a prediction improve an action?",
    question: "Predictive accuracy matters when the retained distinctions change a robot’s choice among physical actions.",
    fields: ["physical", "world_model"],
    projects: ["magnetic", "vps"],
    papers: ["retrospective", "tdmpc", "collab-2611.41489", "collab-2612.04141"],
    aims: ["learn", "act"],
    technique:
      "Latent imagination, relational dynamics and task-oriented prediction provide different interfaces between a learned model and action.",
    tension:
      "Lower prediction error and stronger action selection are different outcomes. Candidate coverage and the planner can conceal or explain an apparent model gain.",
    contribution:
      "Magnetic navigation tests history-conditioned model and policy interfaces. VPS restores a common state before candidate continuations, separating information access, outcome prediction and choice utility.",
    future:
      "Compare what predictive distinctions survive new goals and candidate actions, using controlled histories and a fixed decision interface.",
  },
  {
    id: "evidence",
    short: "Evidence & interaction",
    title: "Which evidence is worth another interaction?",
    question: "A robot must decide whether another observation or physical probe is useful enough to justify its cost and disturbance.",
    fields: ["contact", "active"],
    projects: ["objecttwin", "pdl"],
    papers: ["gmipc", "clarity_probe", "asid", "collab-2612.06044"],
    aims: ["inform"],
    technique:
      "Geometric alternatives, sparse sensing, tactile representations and belief-space information planning expose different kinds of missing evidence.",
    tension:
      "Reducing uncertainty, identifying parameters and improving a task decision are distinct objectives. A probe can reveal the system while changing it.",
    contribution:
      "ObjectTwin separates capture-supported geometry from a plausible asset. Sparse periodontal sensing connects limited pressure measurements to physical priors and surrogate reconstruction.",
    future:
      "Select evidence by the decisions it can change, comparing against uncertainty-only and parameter-precision acquisition under matched interaction budgets.",
  },
  {
    id: "execution",
    short: "Planning & execution",
    title: "Can the planned action actually be carried out?",
    question: "A useful model must support actions that remain executable as observations, predictions and physical constraints change.",
    fields: ["planning"],
    projects: ["dynamo", "handover", "robocup"],
    papers: ["backup", "capability", "pcdiffuser", "world_psf", "collab-2612.08235"],
    aims: ["act"],
    technique:
      "Predictive control, capability-aware responsibility, backup responses and physical correction address different gaps between generated plans and execution.",
    tension:
      "An appropriate objective, a feasible sampled plan and a physically executable action do not coincide automatically. Updating a model can invalidate a continuation.",
    contribution:
      "DynaMo examines contact planning, interpolation and whole-body execution interfaces. Handover and RoboCup contribute calibration and perception-to-execution integration.",
    future:
      "Evaluate task progress, control limits and continuation availability together while predictions evolve; recovery is one test within this broader question.",
  },
  {
    id: "retention",
    short: "Revision & reuse",
    title: "What should a robot change and retain?",
    question: "New experience should correct the right component without discarding predictive knowledge that remains useful.",
    fields: ["adaptation", "physical"],
    projects: ["magnetic", "residual"],
    papers: ["meta_adapt", "hypercrl", "drago", "universal_osi"],
    aims: ["reuse"],
    technique:
      "Context inference, rapid dynamics adaptation and continual predictive learning operate at different temporal scales and levels of change.",
    tension:
      "A change in sensing, geometry, physical behavior or reward may require a different update. Successful new-task behavior alone does not establish retained knowledge.",
    contribution:
      "Context interventions in magnetic navigation qualify how conditioning gains are interpreted. Residual-dynamics comparisons separate state completeness, correction interfaces and calibration.",
    future:
      "Vary sources of change independently and revisit earlier conditions, comparing retained predictions and decisions under a fixed planner.",
  },
];
export const pathRecords = paths.map((p, i) => ({
  ...p,
  id: "question-" + p.id,
  type: "question",
  label: p.short,
  title: p.title,
  question: p.question,
  method: p.technique,
  boundary: p.tension,
  connection: p.future,
  index: i,
  color: ["#8b7752", "#6e8990", "#8c7f9b", "#78916b"][i],
}));
export function pathPaperIds(path) {
  return path.papers.map((key) => source.nodes.find((n) => n.type === "paper" && n.key === key)?.id).filter(Boolean);
}
