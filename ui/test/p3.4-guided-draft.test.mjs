// p3.4-guided-draft.test.mjs — RED (#90) Node ESM mock tests for #75 slice 3:
// the guided draft-from-scratch flow (choice #choice-draft → draft picker →
// collision-safe clone) and the mandatory reference/draft `kind` filtering.
//
// Drives the REAL compiled MoonBit->JS exports against the stubbed document/fetch
// (harness.mjs), like p3.3-new-plan-choice.test.mjs.
//
// RED intent (no production code yet):
//   - new_plan_choice_html has no #choice-draft;
//   - there is no draft_picker_html renderer;
//   - reference_gallery_html renders EVERY template (drafts would leak into the
//     reference gallery — the exact #89 finding-2 hazard);
//   - the draft clone chain isn't wired.
// GREEN adds #choice-draft + a draft picker that reuses the #87 collision-safe /
// fail-closed use_template chain, and filters reference vs draft by `kind`.

import { test } from "node:test";
import assert from "node:assert/strict";
import { dom, el, fetches, setResponder, reset, flush } from "./harness.mjs";
import * as app from "../static/app.js";

const DRAFT_ID = "draft-mesh"; // pinned GREEN template id (kind:"draft")

// A mixed /api/templates payload carrying the mandatory `kind` discriminator.
const TEMPLATES = JSON.stringify({
  templates: [
    { id: "xoc-64-mesh", name: "XOC-64 Mesh", topology: "mesh", description: "ref", kind: "reference" },
    { id: "xoc-256-clos", name: "XOC-256 Clos", topology: "clos", description: "ref", kind: "reference" },
    { id: DRAFT_ID, name: "Mesh draft (guided)", topology: "mesh", description: "draft", kind: "draft" },
  ],
});
// The draft's embedded training identity (what a created draft derives before the
// collision-safe suffix).
const DRAFT_CASE_ID = "draft_mesh";
const DRAFT_TEMPLATE = JSON.stringify({
  id: DRAFT_ID,
  kind: "draft",
  training: `meta:\n  case_id: ${DRAFT_CASE_ID}\n  name: Mesh Draft\n`,
  overlay: "module_types:\n  - id: x\n",
});

// --- 1. choice surface + kind filtering -------------------------------------

test("new_plan_choice_html: offers a #choice-draft guided-draft option", () => {
  const html = app.new_plan_choice_html(TEMPLATES);
  assert.match(html, /id="choice-draft"/, "expected the guided-draft option on the choice surface");
});

test("reference_gallery_html excludes kind:draft (drafts never leak into the reference gallery)", () => {
  const html = app.reference_gallery_html(TEMPLATES);
  assert.match(html, /use-template-xoc-64-mesh/, "reference gallery keeps reference starters");
  assert.doesNotMatch(html, /use-template-draft-mesh/, "reference gallery must NOT render the kind:draft starter");
});

test("draft_picker_html renders only kind:draft starters (+ a name field), excludes references", () => {
  assert.equal(
    typeof app.draft_picker_html,
    "function",
    "expected an exported draft-picker renderer draft_picker_html (#90 GREEN contract)",
  );
  const html = app.draft_picker_html(TEMPLATES);
  assert.match(html, /use-template-draft-mesh/, "draft picker renders the draft starter's clone control");
  assert.match(html, /id="draft-name"/, "draft picker collects a plan name (AC2)");
  assert.doesNotMatch(html, /use-template-xoc-64-mesh/, "draft picker must NOT render reference starters");
  assert.doesNotMatch(html, /use-template-xoc-256-clos/, "draft picker must NOT render reference starters");
});

// --- 2. flow: + New plan -> choice -> draft picker --------------------------

test("+ New plan -> #choice-draft opens the draft picker", async () => {
  reset();
  setResponder((url, opts) => {
    const m = opts.method || "GET";
    if (url === "/api/plans" && m === "GET") return JSON.stringify({ plans: [] });
    if (url === "/api/templates") return TEMPLATES;
    return "{}";
  });
  app.main_entry();
  await flush();
  dom["new-plan-btn"].click(); // choice surface
  await flush();
  el("choice-draft").click(); // enter the guided-draft picker
  await flush();
  const html = dom["app"]?.innerHTML ?? "";
  assert.match(html, /use-template-draft-mesh/, "choice-draft must open a draft picker with the mesh starter");
  assert.doesNotMatch(html, /use-template-xoc-64-mesh/, "the draft picker shows drafts only, not references");
});

// --- 3. the #draft-name input is NOT dead: it drives the created plan name ----
// (#86 found a dead Name field on the old New-plan form; this guards against a
// decorative #draft-name that never reaches the created plan.)

test("guided-draft applies the user-entered #draft-name to the created plan's meta.name", async () => {
  reset();
  const enteredName = "My Draft Cluster";
  let postedBody = null;
  setResponder((url, opts) => {
    const m = opts.method || "GET";
    if (url === "/api/plans" && m === "GET") return JSON.stringify({ plans: [] });
    if (url === "/api/templates") return TEMPLATES;
    if (url === "/api/templates/" + DRAFT_ID) return DRAFT_TEMPLATE;
    if (url === "/api/plans" && m === "POST") {
      postedBody = opts.body;
      return JSON.stringify({ id: DRAFT_CASE_ID, name: enteredName });
    }
    return JSON.stringify({ id: DRAFT_CASE_ID, name: enteredName, status: "", yaml: `meta:\n  case_id: ${DRAFT_CASE_ID}\n  name: ${enteredName}\n` });
  });
  app.main_entry();
  await flush();
  dom["new-plan-btn"].click();
  await flush();
  el("choice-draft").click();
  await flush();
  el("draft-name").value = enteredName; // user types a name in the picker
  el("use-template-" + DRAFT_ID).click();
  await flush();
  await flush();
  await flush();
  assert.ok(postedBody, "expected a POST /api/plans for the guided draft");
  // The user's name must reach the created plan (meta.name) as a quoted YAML
  // scalar, not the starter's default label nor a "(copy)"-suffixed template name.
  assert.match(
    postedBody,
    new RegExp('name:\\s*"' + enteredName + '"'),
    "the entered #draft-name must be applied to the created plan's meta.name (not a dead field)",
  );
});

// set_meta_name must emit a SAFE YAML double-quoted scalar so a name with
// YAML-significant characters can't break or truncate the plan when Store.Create
// reparses it (devb #90 review). json_escape covers the double-quoted escapes.
test("set_meta_name emits a quoted/escaped YAML scalar for punctuation names", () => {
  const base = "meta:\n  case_id: draft_mesh\n  name: Default\n";
  // ':' and '#' are YAML-significant unquoted; quoting keeps them literal.
  assert.match(
    app.set_meta_name(base, "Cluster: East #1"),
    /\n {2}name: "Cluster: East #1"\n/,
    "a name with ':' and '#' must be emitted as one quoted scalar",
  );
  // Embedded quotes/backslashes are escaped inside the double-quoted scalar.
  assert.match(
    app.set_meta_name(base, 'He said "hi"\\done'),
    /\n {2}name: "He said \\"hi\\"\\\\done"\n/,
    "embedded double-quotes and backslashes must be escaped",
  );
  // Only the FIRST (meta) name is rewritten; empty name leaves YAML unchanged.
  assert.equal(app.set_meta_name(base, ""), base, "empty name is a no-op");
});

// The choice-surface reference badge counts only kind:"reference" (drafts are
// surfaced by the draft picker), so it matches the reference gallery (devb #90).
test("new_plan_choice_html counts only reference templates on the reference card", () => {
  // TEMPLATES has 2 references + 1 draft; the badge must read 2, not 3.
  const html = app.new_plan_choice_html(TEMPLATES);
  assert.match(html, /2 available/, "the reference badge counts references only");
  assert.doesNotMatch(html, /3 available/, "the draft must not inflate the reference count");
});

// --- 4. collision-safe + fail-closed draft clone (reuses the #87 chain) ------

test("guided-draft clone is collision-safe: occupied seed + first clone -> posts <id>-copy-2", async () => {
  reset();
  let postedBody = null;
  setResponder((url, opts) => {
    const m = opts.method || "GET";
    if (url === "/api/plans" && m === "GET")
      return JSON.stringify({ plans: [{ id: DRAFT_CASE_ID }, { id: DRAFT_CASE_ID + "-copy" }] });
    if (url === "/api/templates") return TEMPLATES;
    if (url === "/api/templates/" + DRAFT_ID) return DRAFT_TEMPLATE;
    if (url === "/api/plans" && m === "POST") {
      postedBody = opts.body;
      return JSON.stringify({ id: DRAFT_CASE_ID + "-copy-2", name: "Mesh Draft (copy)" });
    }
    return JSON.stringify({ id: DRAFT_CASE_ID + "-copy-2", name: "Mesh Draft (copy)", status: "", yaml: `meta:\n  case_id: ${DRAFT_CASE_ID}-copy-2\n` });
  });
  app.main_entry();
  await flush();
  dom["new-plan-btn"].click();
  await flush();
  el("choice-draft").click();
  await flush();
  el("use-template-" + DRAFT_ID).click();
  await flush();
  await flush();
  await flush();
  assert.ok(postedBody, "expected a collision-safe POST /api/plans for the guided draft");
  assert.match(
    postedBody,
    new RegExp("case_id:\\s*" + DRAFT_CASE_ID + "-copy-2\\b"),
    "expected the first-free clone id <draft>-copy-2 (reuses the #87 next_free_id chain)",
  );
});

test("guided-draft clone fails CLOSED: occupancy probe 500 -> clone attempted, no POST", async () => {
  reset();
  // Initial load succeeds (so the choice surface wires up)...
  setResponder((url, opts) => {
    const m = opts.method || "GET";
    if (url === "/api/plans" && m === "GET") return JSON.stringify({ plans: [] });
    if (url === "/api/templates") return TEMPLATES;
    if (url === "/api/templates/" + DRAFT_ID) return DRAFT_TEMPLATE;
    return "{}";
  });
  app.main_entry();
  await flush();
  dom["new-plan-btn"].click();
  await flush();
  // ...then the occupancy probe fails when the draft clone runs.
  setResponder((url, opts) => {
    const m = opts.method || "GET";
    if (url === "/api/plans" && m === "GET")
      return { ok: false, status: 500, body: JSON.stringify({ error: "list unavailable" }) };
    if (url === "/api/templates") return TEMPLATES;
    if (url === "/api/templates/" + DRAFT_ID) return DRAFT_TEMPLATE;
    return "{}";
  });
  el("choice-draft").click();
  await flush();
  el("use-template-" + DRAFT_ID).click();
  await flush();
  await flush();
  await flush();
  // The clone WAS attempted (draft template fetched) but must fail closed — no POST.
  assert.ok(
    fetches.some((f) => f.url === "/api/templates/" + DRAFT_ID && f.method === "GET"),
    "expected the guided-draft clone to be attempted (GET the draft template) via #choice-draft",
  );
  assert.ok(
    !fetches.some((f) => f.url === "/api/plans" && f.method === "POST"),
    `a failed occupancy probe must NOT POST a draft clone; got ${JSON.stringify(fetches.map((f) => f.method + " " + f.url))}`,
  );
});
