package design_test

import (
	"testing"

	"github.com/afewell-hh/aid/internal/bom"
	"github.com/afewell-hh/aid/internal/design"
	"github.com/afewell-hh/aid/internal/planedit"
	"github.com/afewell-hh/aid/internal/templates"
)

// draft_starter_pipeline_test.go — RED (#90) pins the #89-amendment promise that
// the guided-draft starter is BOTH editor-usable AND calc/BOM-usable, at the
// correct seam (design.Resolve / bom.RenderProjection), above ingest/validate/
// project. RED: templates.Training("draft-mesh") is absent, so these fail until
// GREEN ships the minimal compute-valid mesh draft.

const draftTemplateID = "draft-mesh"

// TestDraftStarter_ComputesValidWithOpticBOM (AC6): the embedded draft training +
// overlay resolves through the full engine to a VALID calc, and its BOM projection
// carries a non-blank optic-standard cell for the seeded transceiver connection
// (proving overlay <-> catalog consistency, not merely that the plan ingests).
func TestDraftStarter_ComputesValidWithOpticBOM(t *testing.T) {
	training, ok := templates.Training(draftTemplateID)
	if !ok || len(training) == 0 {
		t.Fatalf("draft starter %q has no embedded training.yaml (starter not shipped)", draftTemplateID)
	}
	overlay, _ := templates.Overlay(draftTemplateID)

	res, err := design.Resolve(design.Inputs{TrainingYAML: training, OverlayYAML: overlay})
	if err != nil {
		t.Fatalf("design.Resolve(draft): %v", err)
	}
	if !res.Valid() {
		t.Fatalf("draft is not calc-valid; a guided draft must compute clean. errors=%+v", res.Calc.Errors)
	}

	proj, err := bom.RenderProjection(res.BOM)
	if err != nil {
		t.Fatalf("bom.RenderProjection(draft): %v", err)
	}
	if !hasNonBlankOpticStandard(proj) {
		t.Errorf("draft BOM has no non-blank optic-standard cell; overlay must supply optic identity for the seeded connection")
	}
}

// hasNonBlankOpticStandard reports whether any data row of the 19-column BOM
// projection has a non-empty "standard" (optical standard, cols 7–19) value.
func hasNonBlankOpticStandard(rows [][]string) bool {
	if len(rows) == 0 {
		return false
	}
	stdCol := -1
	for i, h := range rows[0] {
		if h == "standard" {
			stdCol = i
			break
		}
	}
	if stdCol < 0 {
		return false
	}
	for _, r := range rows[1:] {
		if len(r) > stdCol && r[stdCol] != "" {
			return true
		}
	}
	return false
}

// TestDraftStarter_ProjectsWithPalette (AC5): the draft projects into the D26
// structured editor with POPULATED add-form dropdown palettes (module types +
// device extensions), so the user can immediately compose via structure ops.
func TestDraftStarter_ProjectsWithPalette(t *testing.T) {
	training, ok := templates.Training(draftTemplateID)
	if !ok || len(training) == 0 {
		t.Fatalf("draft starter %q has no embedded training.yaml", draftTemplateID)
	}
	proj, err := planedit.Project(training)
	if err != nil {
		t.Fatalf("planedit.Project(draft): %v", err)
	}
	if len(proj.Catalog.ModuleTypes) == 0 {
		t.Errorf("draft projects with an empty module_types palette (add_nic dropdown would be empty)")
	}
	if len(proj.Catalog.DeviceTypeExtensions) == 0 {
		t.Errorf("draft projects with an empty device_type_extensions palette (add_switch_class dropdown would be empty)")
	}
}
