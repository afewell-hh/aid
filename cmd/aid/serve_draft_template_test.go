package main

import (
	"encoding/json"
	"net/http"
	"testing"
)

// serve_draft_template_test.go — RED (#90) for the #75 slice-3 template API:
// GET /api/templates must expose a mandatory kind, and the guided-draft starter
// must be fetchable with training + overlay. RED: no kind in the JSON and no
// draft-mesh template yet.

const draftTemplateID = "draft-mesh"

// TestAPI_Templates_KindMandatory (AC7): every /api/templates summary carries a
// kind of "reference" or "draft"; the guided draft is present as kind:"draft".
func TestAPI_Templates_KindMandatory(t *testing.T) {
	mux, _ := newTestAPI(t)
	rec := do(t, mux, http.MethodGet, "/api/templates", nil)
	if rec.Code != http.StatusOK {
		t.Fatalf("GET /api/templates: got %d want 200; body=%s", rec.Code, rec.Body.String())
	}
	var out struct {
		Templates []map[string]any `json:"templates"`
	}
	if err := json.Unmarshal(rec.Body.Bytes(), &out); err != nil {
		t.Fatalf("decode templates: %v; body=%s", err, rec.Body.String())
	}
	if len(out.Templates) == 0 {
		t.Fatal("no templates returned")
	}
	drafts := 0
	for _, it := range out.Templates {
		kind, _ := it["kind"].(string)
		if kind != "reference" && kind != "draft" {
			t.Errorf("template %v has no mandatory kind (got %q)", it["id"], kind)
		}
		if kind == "draft" {
			drafts++
		}
	}
	if drafts < 1 {
		t.Errorf("expected at least one kind:draft template (the guided-draft starter)")
	}
}

// TestAPI_Templates_DraftFetchable (AC3 seam): GET /api/templates/{draft} returns
// the draft's training + overlay so the choice-draft clone chain can create it.
func TestAPI_Templates_DraftFetchable(t *testing.T) {
	mux, _ := newTestAPI(t)
	rec := do(t, mux, http.MethodGet, "/api/templates/"+draftTemplateID, nil)
	if rec.Code != http.StatusOK {
		t.Fatalf("GET /api/templates/%s: got %d want 200; body=%s", draftTemplateID, rec.Code, rec.Body.String())
	}
	var tpl struct {
		ID       string `json:"id"`
		Kind     string `json:"kind"`
		Training string `json:"training"`
		Overlay  string `json:"overlay"`
	}
	if err := json.Unmarshal(rec.Body.Bytes(), &tpl); err != nil {
		t.Fatalf("decode draft template: %v", err)
	}
	if tpl.Training == "" {
		t.Errorf("draft template returned no training YAML")
	}
	if tpl.Overlay == "" {
		t.Errorf("draft template returned no optic overlay (BOM optic identity would be blank)")
	}
}
