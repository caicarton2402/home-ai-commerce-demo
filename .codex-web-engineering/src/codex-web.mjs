#!/usr/bin/env node

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const suiteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const profilesDir = path.join(suiteRoot, "profiles");
const templatesDir = path.join(suiteRoot, "templates");
const validTypes = new Set(["web-app", "web-game-2d", "web-game-3d"]);
const validStatuses = new Set(["pending", "active", "blocked", "done"]);
const knownEvidence = new Set(["browser", "accessibility", "playtest", "performance", "touch", "security"]);

function out(message = "") {
  process.stdout.write(`${message}\n`);
}

function fail(message, code = 1) {
  process.stderr.write(`ERROR: ${message}\n`);
  process.exitCode = code;
}

function parseArgs(argv) {
  const args = { _: [] };
  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];
    if (!token.startsWith("--")) {
      args._.push(token);
      continue;
    }
    const key = token.slice(2);
    const next = argv[index + 1];
    if (next === undefined || next.startsWith("--")) {
      args[key] = true;
    } else {
      args[key] = next;
      index += 1;
    }
  }
  return args;
}

function readJson(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    throw new Error(`无法读取 JSON ${filePath}: ${error.message}`);
  }
}

function writeJson(filePath, value) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

function writeIfMissing(filePath, content, created, skipped) {
  if (fs.existsSync(filePath)) {
    skipped.push(filePath);
    return;
  }
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, "utf8");
  created.push(filePath);
}

function renderTemplate(name, replacements) {
  let text = fs.readFileSync(path.join(templatesDir, name), "utf8");
  for (const [key, value] of Object.entries(replacements)) {
    text = text.replaceAll(`{{${key}}}`, value);
  }
  return text;
}

function targetFrom(args) {
  return path.resolve(String(args.target || process.cwd()));
}

function controlPaths(target) {
  const control = path.join(target, ".codex-engineering");
  return {
    control,
    project: path.join(control, "project.json"),
    graph: path.join(control, "graph.json"),
    workItems: path.join(control, "work-items"),
    iterations: path.join(control, "iterations"),
    evidence: path.join(control, "evidence")
  };
}

function requireProject(target) {
  const paths = controlPaths(target);
  if (!fs.existsSync(paths.project) || !fs.existsSync(paths.graph)) {
    throw new Error(`目标尚未初始化：${target}`);
  }
  return { paths, project: readJson(paths.project), graph: readJson(paths.graph) };
}

function defaultCommands() {
  return {
    install: null,
    dev: null,
    lint: null,
    typecheck: null,
    unit: null,
    build: null,
    e2e: null
  };
}

function node(id, title, description, dependsOn, requiredOutputs, acceptance) {
  return {
    id,
    title,
    description,
    status: "pending",
    dependsOn,
    requiredOutputs,
    acceptance,
    evidence: []
  };
}

function graphFor(type, projectName, maxParallel) {
  const discovery = node(
    "product-brief",
    "Lock product outcome",
    "Define the user, problem, primary outcome, non-goals, constraints, and acceptance examples.",
    [],
    ["docs/PRODUCT_BRIEF.md"],
    ["Primary user and outcome are explicit", "Non-goals and measurable success are recorded"]
  );
  const architecture = node(
    "architecture",
    "Lock architecture boundaries",
    "Choose the stack and define state, rendering, input, side-effect, persistence, asset, and performance boundaries.",
    ["product-brief"],
    ["docs/ARCHITECTURE.md", "docs/TEST_PLAN.md"],
    ["Authoritative state owner is explicit", "Quality and browser test strategy is explicit"]
  );
  const scaffold = node(
    "scaffold",
    "Create runnable scaffold",
    "Create the application shell and configure lint, typecheck, test, build, and development commands.",
    ["architecture"],
    ["package.json"],
    ["Development server starts", "Quick quality gates are configured"]
  );

  if (type === "web-app") {
    return {
      schemaVersion: 1,
      project: projectName,
      maxParallel,
      nodes: [
        discovery,
        architecture,
        scaffold,
        node("vertical-slice", "Build first vertical slice", "Implement one real end-to-end user outcome including loading, error, empty, and recovery states.", ["scaffold"], [], ["One primary user path works end to end", "Failure and recovery states are visible"]),
        node("design-system", "Establish UI foundations", "Define tokens, reusable primitives, responsive behavior, and accessibility conventions.", ["scaffold"], [], ["Core UI primitives are reusable", "Keyboard and responsive behavior are defined"]),
        node("data-boundaries", "Establish data boundaries", "Define API, storage, validation, cancellation, retry, and error contracts.", ["scaffold"], [], ["Side effects are behind adapters", "Data errors have explicit recovery behavior"]),
        node("integration", "Integrate product surface", "Combine the vertical slice, UI foundations, and data boundaries without breaking ownership rules.", ["vertical-slice", "design-system", "data-boundaries"], [], ["Primary flows are integrated", "No duplicate authoritative state exists"]),
        node("browser-qa", "Run browser and accessibility QA", "Verify real interactions and layout across the target browser and device matrix.", ["integration"], [".codex-engineering/evidence/browser.md", ".codex-engineering/evidence/accessibility.md"], ["Desktop and narrow viewport pass", "Keyboard path passes"]),
        node("release", "Pass release gates", "Run the full quality gate, document limitations, and prepare a reproducible release.", ["browser-qa"], [], ["Full gate passes", "Known limitations are documented"])
      ]
    };
  }

  const is3d = type === "web-game-3d";
  return {
    schemaVersion: 1,
    project: projectName,
    maxParallel,
    nodes: [
      discovery,
      architecture,
      scaffold,
      node("simulation", "Implement deterministic simulation", "Implement rules, entities, timing, progression, reset, and saveable state outside the renderer.", ["scaffold"], [], ["Rules run without the renderer", "Reset and serialization are testable"]),
      node("input", "Implement action input map", "Map keyboard, pointer, touch, and optional gamepad inputs to named actions.", ["scaffold"], [], ["Physical inputs do not contain game rules", "Pause and modal input boundaries are explicit"]),
      node("renderer", is3d ? "Implement 3D renderer" : "Implement 2D renderer", is3d ? "Build scene, camera, lighting, animation, interpolation, and GLB/glTF asset loading without owning simulation rules." : "Build Phaser scenes, animation, camera, effects, and asset loading without owning simulation rules.", ["scaffold"], [], ["Renderer consumes simulation state", "Asset loading and failure states are visible"]),
      node("hud-menus", "Implement DOM HUD and menus", "Build start, pause, settings, HUD, failure/win, and accessibility-sensitive controls as a DOM overlay.", ["scaffold"], [], ["HUD reflects state without becoming authoritative", "Keyboard and touch interactions are usable"]),
      node("vertical-slice", "Integrate playable vertical slice", "Connect simulation, action input, renderer, and UI into one complete playable loop.", ["simulation", "input", "renderer", "hud-menus"], [], ["Start-to-finish loop is playable", "Pause, fail/win, and restart work"]),
      node("save-debug", "Add save, debug, and recovery surfaces", "Add versioned serialization, corrupt-save recovery, debug overlay, and performance probes.", ["vertical-slice"], [], ["Save contains no renderer objects", "Debug and perf probes can be toggled"]),
      node("playtest", "Run browser playtest", "Play the real build with keyboard, pointer, touch, and target viewport checks.", ["save-debug"], [".codex-engineering/evidence/browser.md", ".codex-engineering/evidence/playtest.md", ".codex-engineering/evidence/touch.md"], ["Complete loop works in a real browser", "Touch and keyboard paths are recorded"]),
      node("performance", "Verify performance budgets", "Measure frame pacing, load behavior, asset size, and memory growth on target devices.", ["playtest"], [".codex-engineering/evidence/performance.md"], ["Performance evidence contains device and duration", "Budgets pass or limitations are explicit"]),
      node("release", "Pass release gates", "Run the full quality gate, document limitations, and prepare a reproducible release.", ["performance"], [], ["Full gate passes", "Known limitations are documented"])
    ]
  };
}

function validateProject(project) {
  const errors = [];
  if (project.schemaVersion !== 1) errors.push("project.schemaVersion 必须为 1");
  if (!project.name || typeof project.name !== "string") errors.push("project.name 缺失");
  if (!validTypes.has(project.type)) errors.push(`project.type 无效：${project.type}`);
  if (!project.commands || typeof project.commands !== "object") errors.push("project.commands 缺失");
  if (!project.quality || !Array.isArray(project.quality.quick) || !Array.isArray(project.quality.full) || !Array.isArray(project.quality.evidence)) {
    errors.push("project.quality 必须包含 quick/full/evidence 数组");
  }
  return errors;
}

function validateGraph(graph) {
  const errors = [];
  if (graph.schemaVersion !== 1) errors.push("graph.schemaVersion 必须为 1");
  if (!Number.isInteger(graph.maxParallel) || graph.maxParallel < 1) errors.push("graph.maxParallel 必须是正整数");
  if (!Array.isArray(graph.nodes) || graph.nodes.length === 0) return [...errors, "graph.nodes 不能为空"];

  const ids = new Set();
  for (const item of graph.nodes) {
    if (!item.id || !/^[a-z0-9][a-z0-9-]*$/.test(item.id)) errors.push(`节点 ID 无效：${item.id}`);
    if (ids.has(item.id)) errors.push(`重复节点 ID：${item.id}`);
    ids.add(item.id);
    if (!validStatuses.has(item.status)) errors.push(`节点 ${item.id} 状态无效：${item.status}`);
    if (!Array.isArray(item.dependsOn)) errors.push(`节点 ${item.id} dependsOn 必须是数组`);
    if (!Array.isArray(item.requiredOutputs)) errors.push(`节点 ${item.id} requiredOutputs 必须是数组`);
    if (!Array.isArray(item.acceptance)) errors.push(`节点 ${item.id} acceptance 必须是数组`);
  }

  for (const item of graph.nodes) {
    for (const dependency of item.dependsOn || []) {
      if (!ids.has(dependency)) errors.push(`节点 ${item.id} 引用了未知依赖 ${dependency}`);
      if (dependency === item.id) errors.push(`节点 ${item.id} 不能依赖自身`);
    }
  }

  const visiting = new Set();
  const visited = new Set();
  const byId = new Map(graph.nodes.map((item) => [item.id, item]));
  function visit(id, trail) {
    if (visiting.has(id)) {
      errors.push(`检测到循环依赖：${[...trail, id].join(" -> ")}`);
      return;
    }
    if (visited.has(id) || !byId.has(id)) return;
    visiting.add(id);
    for (const dependency of byId.get(id).dependsOn || []) visit(dependency, [...trail, id]);
    visiting.delete(id);
    visited.add(id);
  }
  for (const id of ids) visit(id, []);
  return [...new Set(errors)];
}

function readyNodes(graph) {
  const byId = new Map(graph.nodes.map((item) => [item.id, item]));
  return graph.nodes.filter((item) => item.status === "pending" && item.dependsOn.every((id) => byId.get(id)?.status === "done"));
}

function commandInit(args) {
  const type = String(args.type || "");
  const name = String(args.name || "").trim();
  const target = targetFrom(args);
  if (!validTypes.has(type)) throw new Error("--type 必须是 web-app、web-game-2d 或 web-game-3d");
  if (!name) throw new Error("缺少 --name");

  const profile = readJson(path.join(profilesDir, `${type}.json`));
  const paths = controlPaths(target);
  const created = [];
  const skipped = [];
  const architectureRules = profile.architectureRules.map((rule) => `- ${rule}`).join("\n");
  const common = {
    PROJECT_NAME: name,
    PROJECT_TYPE: type,
    STACK_POLICY: profile.stackPolicy,
    ARCHITECTURE_RULES: architectureRules
  };

  fs.mkdirSync(target, { recursive: true });
  writeIfMissing(path.join(target, "AGENTS.md"), renderTemplate("PROJECT_AGENTS.md", common), created, skipped);
  writeIfMissing(path.join(target, "docs", "PRODUCT_BRIEF.md"), renderTemplate("PRODUCT_BRIEF.md", common), created, skipped);
  writeIfMissing(path.join(target, "docs", "ARCHITECTURE.md"), renderTemplate("ARCHITECTURE.md", common), created, skipped);
  writeIfMissing(path.join(target, "docs", "TEST_PLAN.md"), renderTemplate("TEST_PLAN.md", common), created, skipped);
  writeIfMissing(path.join(target, "docs", "DECISIONS.md"), renderTemplate("DECISIONS.md", common), created, skipped);
  writeIfMissing(path.join(paths.control, "LOOP.md"), renderTemplate("LOOP.md", common), created, skipped);

  const project = {
    schemaVersion: 1,
    name,
    type,
    createdAt: new Date().toISOString(),
    stackPolicy: profile.stackPolicy,
    architectureRules: profile.architectureRules,
    commands: defaultCommands(),
    quality: {
      quick: profile.quickGates,
      full: profile.fullGates,
      evidence: profile.evidenceGates
    }
  };
  if (!fs.existsSync(paths.project)) {
    writeJson(paths.project, project);
    created.push(paths.project);
  } else skipped.push(paths.project);

  if (!fs.existsSync(paths.graph)) {
    writeJson(paths.graph, graphFor(type, name, profile.maxParallel));
    created.push(paths.graph);
  } else skipped.push(paths.graph);

  for (const directory of [paths.workItems, paths.iterations, paths.evidence]) fs.mkdirSync(directory, { recursive: true });
  out(`INIT OK: ${name} (${type})`);
  out(`Target: ${target}`);
  out(`Created: ${created.length}`);
  for (const file of created) out(`  + ${path.relative(target, file) || "."}`);
  if (skipped.length) {
    out(`Preserved existing: ${skipped.length}`);
    for (const file of skipped) out(`  = ${path.relative(target, file) || "."}`);
  }
}

function findExecutable(name) {
  const result = spawnSync(process.platform === "win32" ? "where.exe" : "which", [name], { encoding: "utf8", windowsHide: true });
  return result.status === 0 ? result.stdout.trim().split(/\r?\n/)[0] : null;
}

function packageInfo(target) {
  const packagePath = path.join(target, "package.json");
  if (!fs.existsSync(packagePath)) return { exists: false, scripts: {}, manager: null };
  const pkg = readJson(packagePath);
  let manager = null;
  if (fs.existsSync(path.join(target, "pnpm-lock.yaml"))) manager = "pnpm";
  else if (fs.existsSync(path.join(target, "yarn.lock"))) manager = "yarn";
  else if (fs.existsSync(path.join(target, "bun.lockb")) || fs.existsSync(path.join(target, "bun.lock"))) manager = "bun";
  else manager = "npm";
  return { exists: true, scripts: pkg.scripts || {}, manager };
}

function commandDoctor(args) {
  const target = targetFrom(args);
  const paths = controlPaths(target);
  const pkg = packageInfo(target);
  out(`DOCTOR: ${target}`);
  out(`  Node: ${process.version} (${process.execPath})`);
  out(`  Control layer: ${fs.existsSync(paths.project) && fs.existsSync(paths.graph) ? "OK" : "NOT_INITIALIZED"}`);
  out(`  package.json: ${pkg.exists ? "FOUND" : "NOT_FOUND"}`);
  if (pkg.exists) {
    out(`  Package manager: ${pkg.manager}`);
    out(`  Package manager executable: ${findExecutable(pkg.manager) || "NOT_ON_PATH"}`);
    const scriptNames = ["dev", "lint", "typecheck", "check", "test", "build", "test:e2e", "e2e"];
    out(`  Scripts: ${scriptNames.filter((name) => pkg.scripts[name]).join(", ") || "NONE_OF_THE_STANDARD_GATES"}`);
    const deps = { ...(readJson(path.join(target, "package.json")).dependencies || {}), ...(readJson(path.join(target, "package.json")).devDependencies || {}) };
    const browserTools = ["@playwright/test", "playwright", "cypress", "vitest", "phaser", "three", "@react-three/fiber"].filter((name) => deps[name]);
    out(`  Detected web tooling: ${browserTools.join(", ") || "NONE"}`);
  }
  if (!fs.existsSync(paths.project) || !fs.existsSync(paths.graph)) {
    fail("项目控制层未初始化", 2);
    return;
  }
  const projectErrors = validateProject(readJson(paths.project));
  const graphErrors = validateGraph(readJson(paths.graph));
  out(`  Project config: ${projectErrors.length ? `INVALID (${projectErrors.length})` : "OK"}`);
  out(`  Task graph: ${graphErrors.length ? `INVALID (${graphErrors.length})` : "OK"}`);
  if (projectErrors.length || graphErrors.length) process.exitCode = 2;
}

function commandValidate(args) {
  const target = targetFrom(args);
  const { project, graph } = requireProject(target);
  const errors = [...validateProject(project), ...validateGraph(graph)];
  if (errors.length) {
    out(`VALIDATE FAILED: ${errors.length} error(s)`);
    for (const error of errors) out(`  - ${error}`);
    process.exitCode = 2;
    return;
  }
  out(`VALIDATE OK: ${project.name}`);
  out(`  Type: ${project.type}`);
  out(`  Nodes: ${graph.nodes.length}`);
  out(`  Ready: ${readyNodes(graph).map((item) => item.id).join(", ") || "none"}`);
}

function commandStatus(args) {
  const target = targetFrom(args);
  const { project, graph } = requireProject(target);
  const counts = { pending: 0, active: 0, blocked: 0, done: 0 };
  for (const item of graph.nodes) counts[item.status] += 1;
  out(`STATUS: ${project.name} (${project.type})`);
  out(`  pending=${counts.pending} active=${counts.active} blocked=${counts.blocked} done=${counts.done}`);
  for (const item of graph.nodes.filter((entry) => entry.status === "active" || entry.status === "blocked")) {
    out(`  ${item.status.toUpperCase()}: ${item.id} — ${item.title}`);
  }
  out(`  READY: ${readyNodes(graph).map((item) => item.id).join(", ") || "none"}`);
}

function commandReady(args) {
  const target = targetFrom(args);
  const { graph } = requireProject(target);
  const ready = readyNodes(graph);
  out(`READY NODES: ${ready.length}`);
  for (const item of ready) out(`  ${item.id} — ${item.title}`);
}

function findNode(graph, id) {
  const item = graph.nodes.find((entry) => entry.id === id);
  if (!item) throw new Error(`未知节点：${id}`);
  return item;
}

function commandStart(args) {
  const target = targetFrom(args);
  const id = String(args.id || "");
  if (!id) throw new Error("缺少 --id");
  const { paths, graph } = requireProject(target);
  const item = findNode(graph, id);
  if (item.status !== "pending") throw new Error(`节点 ${id} 当前状态为 ${item.status}，不能开始`);
  if (!readyNodes(graph).some((entry) => entry.id === id)) throw new Error(`节点 ${id} 的依赖尚未全部完成`);
  const activeCount = graph.nodes.filter((entry) => entry.status === "active").length;
  if (activeCount >= graph.maxParallel) throw new Error(`活动节点已达到 maxParallel=${graph.maxParallel}`);

  item.status = "active";
  item.startedAt = new Date().toISOString();
  writeJson(paths.graph, graph);
  const workItem = renderTemplate("WORK_ITEM.md", {
    NODE_TITLE: item.title,
    NODE_ID: item.id,
    STARTED_AT: item.startedAt,
    DEPENDENCIES: item.dependsOn.length ? item.dependsOn.join(", ") : "none",
    NODE_DESCRIPTION: item.description || "",
    ACCEPTANCE: item.acceptance.length ? item.acceptance.map((value) => `- [ ] ${value}`).join("\n") : "- [ ] Define acceptance",
    REQUIRED_OUTPUTS: item.requiredOutputs.length ? item.requiredOutputs.map((value) => `- [ ] ${value}`).join("\n") : "- None declared"
  });
  const workItemPath = path.join(paths.workItems, `${id}.md`);
  if (!fs.existsSync(workItemPath)) fs.writeFileSync(workItemPath, workItem, "utf8");
  const iterationPath = path.join(paths.iterations, `${id}.md`);
  if (!fs.existsSync(iterationPath)) fs.writeFileSync(iterationPath, `# Iterations — ${item.title}\n\n`, "utf8");
  out(`STARTED: ${id} — ${item.title}`);
  out(`Work item: ${path.relative(target, workItemPath)}`);
}

function commandIterate(args) {
  const target = targetFrom(args);
  const id = String(args.id || "");
  const summary = String(args.summary || "").trim();
  const evidence = String(args.evidence || "").trim();
  const next = String(args.next || "").trim();
  if (!id || !summary || !evidence || !next) throw new Error("iterate 需要 --id、--summary、--evidence 和 --next");
  const { paths, graph } = requireProject(target);
  const item = findNode(graph, id);
  if (item.status !== "active") throw new Error(`节点 ${id} 不是 active 状态`);
  const timestamp = new Date().toISOString();
  const block = `## ${timestamp}\n\n- Summary: ${summary}\n- Evidence: ${evidence}\n- Next: ${next}\n\n`;
  fs.mkdirSync(paths.iterations, { recursive: true });
  fs.appendFileSync(path.join(paths.iterations, `${id}.md`), block, "utf8");
  item.lastIterationAt = timestamp;
  item.evidence = [...new Set([...(item.evidence || []), evidence])];
  writeJson(paths.graph, graph);
  out(`ITERATION RECORDED: ${id}`);
}

function commandEvidence(args) {
  const target = targetFrom(args);
  const kind = String(args.kind || "");
  const summary = String(args.summary || "").trim();
  if (!knownEvidence.has(kind)) throw new Error(`--kind 必须是 ${[...knownEvidence].join(", ")}`);
  if (!summary) throw new Error("缺少 --summary");
  const { paths, project } = requireProject(target);
  const evidencePath = path.join(paths.evidence, `${kind}.md`);
  const heading = fs.existsSync(evidencePath) ? "" : `# ${kind} evidence — ${project.name}\n\n`;
  const block = `## ${new Date().toISOString()}\n\n${summary}\n\n`;
  fs.mkdirSync(paths.evidence, { recursive: true });
  fs.appendFileSync(evidencePath, `${heading}${block}`, "utf8");
  out(`EVIDENCE RECORDED: ${path.relative(target, evidencePath)}`);
}

function commandFinish(args) {
  const target = targetFrom(args);
  const id = String(args.id || "");
  const evidence = String(args.evidence || "").trim();
  if (!id || !evidence) throw new Error("finish 需要 --id 和 --evidence");
  const { paths, graph } = requireProject(target);
  const item = findNode(graph, id);
  if (item.status !== "active") throw new Error(`节点 ${id} 不是 active 状态`);
  const byId = new Map(graph.nodes.map((entry) => [entry.id, entry]));
  const incompleteDependencies = item.dependsOn.filter((dependency) => byId.get(dependency)?.status !== "done");
  if (incompleteDependencies.length) throw new Error(`依赖未完成：${incompleteDependencies.join(", ")}`);
  const missingOutputs = item.requiredOutputs.filter((relative) => !fs.existsSync(path.resolve(target, relative)));
  if (missingOutputs.length) throw new Error(`必需产物不存在：${missingOutputs.join(", ")}`);
  item.status = "done";
  item.completedAt = new Date().toISOString();
  item.evidence = [...new Set([...(item.evidence || []), evidence])];
  writeJson(paths.graph, graph);
  out(`FINISHED: ${id} — ${item.title}`);
  out(`Evidence: ${evidence}`);
}

function inferredGateCommand(target, gate, project) {
  if (project.commands?.[gate]) return project.commands[gate];
  const pkg = packageInfo(target);
  if (!pkg.exists) return null;
  const candidates = {
    lint: ["lint"],
    typecheck: ["typecheck", "check"],
    unit: ["test:unit", "test"],
    build: ["build"],
    e2e: ["test:e2e", "e2e", "test:browser"]
  }[gate] || [gate];
  const script = candidates.find((name) => pkg.scripts[name]);
  return script ? `${pkg.manager} run ${script}` : null;
}

function commandGate(args) {
  const target = targetFrom(args);
  const mode = String(args.mode || "quick");
  if (!new Set(["quick", "full"]).has(mode)) throw new Error("--mode 必须是 quick 或 full");
  const { paths, project } = requireProject(target);
  const gates = project.quality[mode];
  let failed = 0;
  let notConfigured = 0;
  out(`GATE ${mode.toUpperCase()}: ${project.name}`);
  for (const gate of gates) {
    const command = inferredGateCommand(target, gate, project);
    if (!command) {
      out(`  NOT_CONFIGURED ${gate}`);
      notConfigured += 1;
      continue;
    }
    out(`  RUN ${gate}: ${command}`);
    const result = spawnSync(command, { cwd: target, shell: true, stdio: "inherit", windowsHide: true });
    if (result.status !== 0) {
      out(`  FAIL ${gate} (exit ${result.status ?? "unknown"})`);
      failed += 1;
    } else out(`  PASS ${gate}`);
  }
  if (mode === "full") {
    for (const kind of project.quality.evidence) {
      const evidencePath = path.join(paths.evidence, `${kind}.md`);
      if (fs.existsSync(evidencePath) && fs.statSync(evidencePath).size > 20) out(`  PASS evidence:${kind}`);
      else {
        out(`  MISSING evidence:${kind}`);
        failed += 1;
      }
    }
  }
  if (failed || notConfigured) {
    out(`GATE INCOMPLETE: failed=${failed} not_configured=${notConfigured}`);
    process.exitCode = 2;
  } else out("GATE PASS");
}

function commandSelfTest() {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "codex-web-engineering-"));
  let passed = 0;
  try {
    for (const type of validTypes) {
      const target = path.join(tempRoot, type);
      commandInit({ type, name: `self-test-${type}`, target });
      const { paths, project, graph } = requireProject(target);
      const errors = [...validateProject(project), ...validateGraph(graph)];
      if (errors.length) throw new Error(`${type} validation failed: ${errors.join("; ")}`);

      const agentsPath = path.join(target, "AGENTS.md");
      fs.appendFileSync(agentsPath, "\nSELF_TEST_PRESERVE_MARKER\n", "utf8");
      commandInit({ type, name: `self-test-${type}`, target });
      if (!fs.readFileSync(agentsPath, "utf8").includes("SELF_TEST_PRESERVE_MARKER")) {
        throw new Error(`${type} initializer overwrote an existing file`);
      }

      const cyclic = structuredClone(graph);
      cyclic.nodes[0].dependsOn = [cyclic.nodes[1].id];
      if (!validateGraph(cyclic).some((error) => error.includes("循环依赖"))) {
        throw new Error(`${type} cycle detection failed`);
      }

      const first = readyNodes(graph)[0];
      if (!first) throw new Error(`${type} has no initial ready node`);
      commandStart({ target, id: first.id });
      commandIterate({ target, id: first.id, summary: "self-test iteration", evidence: "generated templates", next: "finish initial node" });
      commandFinish({ target, id: first.id, evidence: "self-test" });
      const updated = readJson(paths.graph);
      if (findNode(updated, first.id).status !== "done") throw new Error(`${type} state transition failed`);

      const configuredProject = readJson(paths.project);
      const successCommand = process.platform === "win32" ? "cmd /c exit 0" : "true";
      for (const gate of new Set([...configuredProject.quality.quick, ...configuredProject.quality.full])) {
        configuredProject.commands[gate] = successCommand;
      }
      writeJson(paths.project, configuredProject);
      for (const kind of configuredProject.quality.evidence) {
        fs.writeFileSync(path.join(paths.evidence, `${kind}.md`), `# ${kind}\n\nSelf-test evidence.\n`, "utf8");
      }
      commandGate({ target, mode: "quick" });
      commandGate({ target, mode: "full" });
      if (process.exitCode) throw new Error(`${type} gate execution failed`);
      passed += 1;
    }
    out(`SELF-TEST PASS: ${passed}/3 profiles`);
  } finally {
    const resolvedTemp = path.resolve(tempRoot);
    const resolvedOsTemp = path.resolve(os.tmpdir());
    if (resolvedTemp.startsWith(`${resolvedOsTemp}${path.sep}`)) fs.rmSync(resolvedTemp, { recursive: true, force: true });
  }
}

function help() {
  out(`Codex Web Engineering Suite

Usage:
  codex-web.cmd self-test
  codex-web.cmd init --type <web-app|web-game-2d|web-game-3d> --name <name> --target <path>
  codex-web.cmd doctor --target <path>
  codex-web.cmd validate --target <path>
  codex-web.cmd status --target <path>
  codex-web.cmd ready --target <path>
  codex-web.cmd start --target <path> --id <node-id>
  codex-web.cmd iterate --target <path> --id <node-id> --summary <text> --evidence <text> --next <text>
  codex-web.cmd finish --target <path> --id <node-id> --evidence <text>
  codex-web.cmd evidence --target <path> --kind <kind> --summary <text>
  codex-web.cmd gate --target <path> --mode <quick|full>

Evidence kinds: browser, accessibility, playtest, performance, touch, security
`);
}

const [command = "help", ...argv] = process.argv.slice(2);
const args = parseArgs(argv);

try {
  switch (command) {
    case "help": help(); break;
    case "init": commandInit(args); break;
    case "doctor": commandDoctor(args); break;
    case "validate": commandValidate(args); break;
    case "status": commandStatus(args); break;
    case "ready": commandReady(args); break;
    case "start": commandStart(args); break;
    case "iterate": commandIterate(args); break;
    case "finish": commandFinish(args); break;
    case "evidence": commandEvidence(args); break;
    case "gate": commandGate(args); break;
    case "self-test": commandSelfTest(); break;
    default:
      fail(`未知命令：${command}`, 2);
      help();
  }
} catch (error) {
  fail(error.message, 2);
}
