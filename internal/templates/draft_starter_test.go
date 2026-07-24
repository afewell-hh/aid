package templates

import (
	"encoding/json"
	"testing"

	"gopkg.in/yaml.v3"
)

// draft_starter_test.go — RED (#90) for #75 slice 3: the guided draft starter +
// the mandatory reference/draft `kind` discriminator.
//
// RED intent (no production/starter data yet): these fail because Template has no
// `kind` field and no `draft-mesh` starter is embedded. GREEN adds a required
// `kind:"reference"|"draft"` to the summary DTO and ships ONE minimal, compute-
// valid mesh draft (validated by the pipeline test in internal/design).

// draftTemplateID is the pinned GREEN contract id for the mesh guided-draft
// starter (kind:"draft"). The reference starters keep kind:"reference".
const draftTemplateID = "draft-mesh"

var oracleTemplateIDs = []string{"xoc-64-mesh", "xoc-128-mesh", "xoc-256-clos"}

// kindByID marshals the summary DTO (the /api/templates wire shape) and returns
// id -> kind, so we assert the wire contract without referencing a Go field that
// does not exist yet (keeps the package compiling in RED).
func kindByID(t *testing.T) map[string]string {
	t.Helper()
	b, err := json.Marshal(List())
	if err != nil {
		t.Fatalf("marshal templates: %v", err)
	}
	var items []map[string]any
	if err := json.Unmarshal(b, &items); err != nil {
		t.Fatalf("unmarshal templates: %v", err)
	}
	out := map[string]string{}
	for _, it := range items {
		id, _ := it["id"].(string)
		kind, _ := it["kind"].(string)
		out[id] = kind
	}
	return out
}

// TestTemplateKind_Mandatory (AC7): every /api/templates summary item carries a
// mandatory kind of exactly "reference" or "draft".
func TestTemplateKind_Mandatory(t *testing.T) {
	for id, kind := range kindByID(t) {
		if kind != "reference" && kind != "draft" {
			t.Errorf("template %q has no valid mandatory kind (got %q); want reference|draft", id, kind)
		}
	}
}

// TestTemplateKind_ReferencesAndDraft (AC7): the shipped oracle starters are
// kind:"reference"; the guided-draft starter is kind:"draft".
func TestTemplateKind_ReferencesAndDraft(t *testing.T) {
	k := kindByID(t)
	for _, id := range oracleTemplateIDs {
		if k[id] != "reference" {
			t.Errorf("oracle starter %q kind=%q, want reference", id, k[id])
		}
	}
	if k[draftTemplateID] != "draft" {
		t.Errorf("guided-draft starter %q kind=%q, want draft (starter not shipped?)", draftTemplateID, k[draftTemplateID])
	}
}

// TestDraftStarter_Embedded (AC5 data layer): the mesh draft ships an embedded
// training + overlay with a derivable meta.case_id.
func TestDraftStarter_Embedded(t *testing.T) {
	training, ok := Training(draftTemplateID)
	if !ok || len(training) == 0 {
		t.Fatalf("draft starter %q has no embedded training.yaml", draftTemplateID)
	}
	overlay, ok := Overlay(draftTemplateID)
	if !ok || len(overlay) == 0 {
		// The #89 amendment requires a matching overlay so the BOM optic-standard
		// is non-blank.
		t.Errorf("draft starter %q has no embedded optic overlay (BOM optic identity would be blank)", draftTemplateID)
	}
	var doc struct {
		Meta struct {
			CaseID string `yaml:"case_id"`
		} `yaml:"meta"`
	}
	if err := yaml.Unmarshal(training, &doc); err != nil {
		t.Fatalf("draft training is not valid YAML: %v", err)
	}
	if doc.Meta.CaseID == "" {
		t.Errorf("draft training has no meta.case_id (created plan id would not derive)")
	}
}

// TestDraftStarter_MeshOnly (AC2): mesh-first — exactly one draft ships and its
// topology is mesh. No Clos draft until a Clos starter is added in a later slice.
func TestDraftStarter_MeshOnly(t *testing.T) {
	b, _ := json.Marshal(List())
	var items []map[string]any
	_ = json.Unmarshal(b, &items)
	drafts := map[string]string{} // id -> topology
	for _, it := range items {
		if it["kind"] == "draft" {
			id, _ := it["id"].(string)
			topo, _ := it["topology"].(string)
			drafts[id] = topo
		}
	}
	if len(drafts) != 1 {
		t.Fatalf("slice 3 ships exactly one draft starter (mesh); got %d: %v", len(drafts), drafts)
	}
	if drafts[draftTemplateID] != "mesh" {
		t.Errorf("draft %q topology=%q, want mesh", draftTemplateID, drafts[draftTemplateID])
	}
	for id, topo := range drafts {
		if topo == "clos" {
			t.Errorf("Clos draft %q must not ship in slice 3 (no Clos starter yet)", id)
		}
	}
}

// TestDraftStarter_ValidatedNotOracleLocked (AC10): the authored draft is a
// NON-oracle starter — it must be shipped and validated on its own terms
// (ingest/project/calc/BOM, see internal/design), NOT byte-locked to an oracle
// source. The existing TestEmbeddedCopies_MatchOracleSource must be scoped so it
// keeps byte-locking the oracle references without rejecting this draft.
func TestDraftStarter_ValidatedNotOracleLocked(t *testing.T) {
	if _, ok := Training(draftTemplateID); !ok {
		t.Fatalf("authored draft %q not shipped", draftTemplateID)
	}
	for _, id := range oracleTemplateIDs {
		if id == draftTemplateID {
			t.Fatalf("draft id %q collides with an oracle-backed reference id", draftTemplateID)
		}
	}
}
