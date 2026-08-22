// p3.4-guided-draft.spec.mjs — real-browser E2E (#90) for #75 slice 3: the guided
// draft-from-scratch flow. Runs in headless chromium against a live seeded
// `aid serve` (`make ui-e2e`), like p3.3-new-plan-choice.spec.mjs.
//
// RED (#90): `+ New plan` has no `#choice-draft`, there is no draft picker, and no
// `draft-mesh` starter is shipped — so these fail at the `#choice-draft` seam.
// GREEN adds the choice-draft option, the draft picker (kind:draft only), the
// mesh starter, and the collision-safe clone → structured editor.
//
// Layer ownership: this spec owns the create/editor/add-object/valid-calc behavior.
// The non-blank BOM optic-standard assertion is owned by the Go pipeline test
// (internal/design/draft_starter_pipeline_test.go), per the #89 amendment.
//
// Fixture isolation: created drafts use collision-safe suffixed NON-seed ids and
// are cleaned up (deleted) at the end; assertions never mutate seeds or rely on
// exact total counts.

import { test, expect } from "@playwright/test";

async function waitForApp(page) {
  await expect(page.getByRole("heading", { name: "Topology Plans" })).toBeVisible();
}

// createGuidedDraft drives + New plan → #choice-draft → draft picker → mesh clone,
// and returns the created plan's id (read from the detail's hidden canonical YAML).
// The user-entered name must reach the created plan (guards the #86 dead-name
// regression): the detail heading shows it.
async function createGuidedDraft(page, name) {
  await page.locator("#new-plan-btn").click();
  await page.locator("#choice-draft").click();
  await expect(page.locator("#use-template-draft-mesh")).toBeVisible();
  await page.locator("#draft-name").fill(name);
  await page.locator("#use-template-draft-mesh").click();
  // Lands on the created draft's detail with the structured editor, titled with
  // the name the user typed (the #draft-name input is not dead).
  await expect(page.locator("#structure-editor")).toBeVisible();
  await expect(page.getByRole("heading", { name })).toBeVisible();
  const yaml = await page.locator("#stored-plan-yaml").inputValue();
  return yaml.match(/case_id:\s*(\S+)/)[1];
}

test.describe("AID GUI #90 — guided draft-from-scratch", () => {
  test.beforeEach(async ({ page }) => {
    page.on("dialog", (d) => d.accept()); // auto-accept cleanup delete confirms
  });

  test("+ New plan -> Create guided draft -> mesh -> detail + structured editor", async ({ page }) => {
    await page.goto("/");
    await waitForApp(page);

    await page.locator("#new-plan-btn").click();
    await expect(page.locator("#choice-draft")).toBeVisible();
    await page.locator("#choice-draft").click();

    // The draft picker shows the mesh starter (and only drafts) + a name field.
    await expect(page.locator("#use-template-draft-mesh")).toBeVisible();
    await expect(page.locator("#draft-name")).toBeVisible();

    const draftName = "E2E Draft " + Date.now();
    const id = await (async () => {
      await page.locator("#draft-name").fill(draftName);
      await page.locator("#use-template-draft-mesh").click();
      await expect(page.locator("#structure-editor")).toBeVisible();
      // The user-entered name reaches the created plan (guards #86 dead-name).
      await expect(page.getByRole("heading", { name: draftName })).toBeVisible();
      const yaml = await page.locator("#stored-plan-yaml").inputValue();
      return yaml.match(/case_id:\s*(\S+)/)[1];
    })();

    // cleanup: delete the throwaway draft, seed count unchanged.
    await page.locator("#detail-del-btn").click();
    await waitForApp(page);
    await expect(page.locator(`#view-${id}`)).toHaveCount(0);
  });

  test("a punctuation draft name survives the server YAML reparse (round-trips to the detail)", async ({ page }) => {
    await page.goto("/");
    await waitForApp(page);
    // A name with YAML-significant characters (':' and '#') must be created and
    // persisted intact — it must NOT break the POST body or truncate at '#'
    // (Store.Create reparses the YAML before persisting). devb #90 review.
    const name = "Cluster: East #1 " + Date.now();
    const id = await createGuidedDraft(page, name); // asserts the heading == name
    // Round-trips: it appears in the plan list too, exactly as entered.
    await page.locator("#nav-home").click();
    await waitForApp(page);
    await expect(page.getByText(name, { exact: true })).toBeVisible();

    // cleanup.
    await page.locator(`#del-${id}`).click();
    await expect(page.locator(`#view-${id}`)).toHaveCount(0);
  });

  test("created draft is editor-usable: add a server class via the D26 form -> it appears; calc valid", async ({ page }) => {
    await page.goto("/");
    await waitForApp(page);
    const id = await createGuidedDraft(page, "E2E Draft Edit " + Date.now());

    // Add a server class through the existing D26 add-form (palette-driven).
    await page.fill("#add-srv-id", "e2e_extra_srv");
    await page.fill("#add-srv-qty", "1");
    // pick the first real (non-empty) device-type option from the draft's palette.
    const firstDevType = await page
      .locator('#add-srv-devtype option')
      .evaluateAll((opts) => (opts.find((o) => o.value) || {}).value);
    await page.locator("#add-srv-devtype").selectOption(firstDevType);
    await page.locator("#add-srv-btn").click();

    // The new class appears in the editor.
    await expect(page.locator("#srv-e2e_extra_srv-qty")).toBeVisible();

    // The draft computes valid (BOM optic identity is asserted by the Go pipeline test).
    await page.getByRole("button", { name: "Calculate" }).click();
    await expect(page.locator("#detail-result").getByText("Valid", { exact: true })).toBeVisible();

    // cleanup.
    await page.locator("#detail-del-btn").click();
    await waitForApp(page);
    await expect(page.locator(`#view-${id}`)).toHaveCount(0);
  });

  test("repeat guided draft -> two distinct non-seed ids; reference page excludes the draft", async ({ page }) => {
    await page.goto("/");
    await waitForApp(page);

    const id1 = await createGuidedDraft(page, "E2E Draft A " + Date.now());
    await page.locator("#nav-home").click();
    await waitForApp(page);
    const id2 = await createGuidedDraft(page, "E2E Draft B " + Date.now());

    expect(id1).not.toEqual(id2); // collision-safe: distinct ids, no overwrite

    // The draft starter never appears under "Reference topologies".
    await page.locator("#nav-reference").click();
    await expect(page.getByRole("heading", { name: /Reference topologies/i })).toBeVisible();
    await expect(page.locator("#use-template-draft-mesh")).toHaveCount(0);

    // cleanup both throwaways.
    await page.locator("#nav-home").click();
    await waitForApp(page);
    for (const id of [id1, id2]) {
      await page.locator(`#del-${id}`).click();
      await expect(page.locator(`#view-${id}`)).toHaveCount(0);
    }
  });
});
