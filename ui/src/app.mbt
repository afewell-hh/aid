// app.mbt — exported entry points + event wiring. These are the stable public
// surface (moon.pkg.json `link.js.exports`); the HTML shell and the Node smoke
// tests call only these names. Internal symbols are name-mangled and must not be
// referenced.
//
// The flow: main_entry -> load_plans (#app); each row's View wires to load_detail
// (#app); the detail's Calculate/View-BOM buttons render into #detail-result.
// Everything calls only the Stage-A REST API (no new core behavior).

// render_plan_list: render a plan-list table from JSON into the target element.
pub fn render_plan_list(target : String, plans_json : String) -> Unit {
  set_html(target, plan_list_html(plans_json))
}

// render_plan_detail: render the plan-detail cards from JSON.
pub fn render_plan_detail(target : String, detail_json : String) -> Unit {
  set_html(target, plan_detail_html(detail_json))
}

// render_bom: render the BOM view (per-unit + fleet) from JSON.
pub fn render_bom(target : String, bom_json : String) -> Unit {
  set_html(target, bom_html(bom_json))
}

// load_plans: GET /api/plans, render the list, and wire each row's actions
// (View / Duplicate / Delete) plus the "New plan" affordance. A non-2xx response
// or a network failure (status==0) renders the shared error alert instead of a
// misleading empty table (P0.4).
pub fn load_plans(target : String) -> Unit {
  set_html(target, loading_html("Loading plans…")) // P1.5: nav not silent
  api_get(plans_path(), fn(ok, status, body) {
    if (!ok) || body_has_error(body) {
      set_html(target, error_html(status, body))
      return
    }
    set_html(target, plan_list_html(body))
    wire_plan_rows(body)
    on_click("new-plan-btn", fn() { open_new_plan_form() })
  })
}

// wire_plan_rows attaches the per-row click handlers: View (detail), Duplicate
// (clone as a new plan), Delete (confirm + DELETE then refresh).
fn wire_plan_rows(plans_json : String) -> Unit {
  let root = try {
    @json.parse(plans_json)
  } catch {
    _ => return
  }
  for p in arr_at(root, "plans") {
    let id = str_at(p, "id")
    let name = str_at(p, "name")
    on_click("view-" + id, fn() { load_detail(id) })
    // P2.4 clickable row: open the plan on a row-body click (the on_click_row
    // guard ignores clicks on the View/Duplicate/Delete buttons below).
    on_click_row("row-" + id, fn() { load_detail(id) })
    on_click("dup-" + id, fn() { duplicate_plan(id, name) })
    on_click("del-" + id, fn() { delete_plan(id, name) })
  }
}

// --- P0.2: create (New plan + New from template) ----------------------------

// open_new_plan_form: GET /api/templates, render the New-plan form (name +
// template picker + YAML textarea), and wire it. The template list is best-effort
// — if it fails the form still renders with a Blank option so paste/import works.
fn open_new_plan_form() -> Unit {
  api_get(templates_path(), fn(ok, status, body) {
    let templates_json = if ok && !body_has_error(body) { body } else { "{}" }
    ignore(status)
    // #87: the guided CHOICE surface is the default landing — not the raw-YAML
    // form. Primary path clones a reference (golden path); expert path pastes
    // YAML (D25). Both remain one click away.
    set_html("app", new_plan_choice_html(templates_json))
    on_click("new-cancel-btn", fn() { load_plans("app") })
    on_click("choice-reference", fn() { load_reference_gallery() })
    on_click("choice-draft", fn() { open_draft_picker(templates_json) })
    on_click("choice-import", fn() { open_import_form(templates_json) })
  })
}

// open_draft_picker renders the guided-draft picker (#75 slice 3): the draft
// starters (kind:"draft") + a plan-name field. Each "Use as starting point"
// reuses the #87 collision-safe/fail-closed clone chain, applying the entered
// #draft-name to the created plan's meta.name.
fn open_draft_picker(templates_json : String) -> Unit {
  set_html("app", draft_picker_html(templates_json))
  on_click("new-cancel-btn", fn() { load_plans("app") })
  wire_draft_cards(templates_json)
}

// wire_draft_cards attaches each draft starter's clone control to the guided-draft
// clone (which applies the #draft-name field).
fn wire_draft_cards(templates_json : String) -> Unit {
  let root = try {
    @json.parse(templates_json)
  } catch {
    _ => return
  }
  for t in arr_at(root, "templates") {
    if str_at(t, "kind") != "draft" {
      continue
    }
    let id = str_at(t, "id")
    on_click("use-template-" + id, fn() { create_guided_draft(id) })
  }
}

// open_import_form renders the expert import/paste form (the raw-YAML escape
// hatch, D25) from the choice surface, wiring submit/cancel/prefill exactly as
// the pre-#87 New-plan form did. templates_json prefills the optional starter
// picker; Cancel returns to the choice surface.
fn open_import_form(templates_json : String) -> Unit {
  set_html("app", new_plan_form_html(templates_json))
  // Cancel abandons creation and returns to the plan list (same as the pre-#87
  // form) — a consistent "escape" from either the choice surface or this form.
  on_click("new-cancel-btn", fn() { load_plans("app") })
  on_click("new-submit-btn", fn() { submit_new_plan() })
  // Prefill the textarea when a template is chosen (and clear it for Blank).
  on_change("new-template", fn() { prefill_from_template(get_value("new-template")) })
}

// prefill_from_template: GET /api/templates/{id} and drop its training YAML into
// the textarea. The selected template id is remembered (via the select value) so
// submit_new_plan can attach the overlay after create. A blank id clears the box.
fn prefill_from_template(template_id : String) -> Unit {
  if template_id == "" {
    set_value("new-yaml", "")
    return
  }
  api_get(template_path(template_id), fn(ok, status, body) {
    if (!ok) || body_has_error(body) {
      set_html("new-error", error_html(status, body))
      return
    }
    let root = try {
      @json.parse(body)
    } catch {
      _ => return
    }
    set_value("new-yaml", str_at(root, "training"))
  })
}

// submit_new_plan: POST the textarea YAML to /api/plans. On success, if a template
// was selected (and carries an overlay), attach the overlay before routing to the
// new plan's detail — so a template-created plan yields a FULL BOM. On a malformed
// body the shared error alert renders in-form and NO ghost plan is created (the
// server rejects it; we never navigated away).
fn submit_new_plan() -> Unit {
  let yaml = get_value("new-yaml")
  let template_id = get_value("new-template")
  set_inflight("new-submit-btn", true, "Creating…")
  api_post(plans_path(), yaml, fn(ok, status, body) {
    set_inflight("new-submit-btn", false, "Create plan")
    if (!ok) || body_has_error(body) {
      set_html("new-error", error_html(status, body))
      return
    }
    let root = try {
      @json.parse(body)
    } catch {
      _ => return
    }
    let new_id = str_at(root, "id")
    if new_id == "" {
      set_html("new-error", error_html(0, body))
      return
    }
    if template_id == "" {
      load_detail(new_id)
    } else {
      // Attach the template's overlay (if any) so the BOM is complete, then route.
      attach_template_overlay(template_id, new_id)
    }
  })
}

// attach_template_overlay: GET the template's overlay and PUT it onto the new
// plan, then route to detail. A missing/empty overlay just routes (the plan still
// calculates; only optic identity columns would be sparse). Overlay-attach is
// best-effort: a failure still lands on the plan (it computes) — the user can
// re-attach via Edit.
fn attach_template_overlay(template_id : String, plan_id : String) -> Unit {
  api_get(template_path(template_id), fn(ok, _status, body) {
    if !ok {
      load_detail(plan_id)
      return
    }
    let root = try {
      @json.parse(body)
    } catch {
      _ => {
        load_detail(plan_id)
        return
      }
    }
    let overlay = str_at(root, "overlay")
    if overlay == "" {
      load_detail(plan_id)
      return
    }
    api_put(overlay_path(plan_id), overlay, fn(_ok2, _s2, _b2) {
      // Whether or not the overlay attached, the plan exists — show it.
      load_detail(plan_id)
    })
  })
}

// --- P0.2: duplicate --------------------------------------------------------

// duplicate_plan: GET the source plan's YAML, mutate its identity (suffix the
// meta.case_id / id so it does not collide), POST it as a new plan, then refresh
// the list. The source overlay is copied too when present, so the clone keeps a
// full BOM.
fn duplicate_plan(id : String, _name : String) -> Unit {
  api_get(plan_path(id), fn(ok, status, body) {
    if (!ok) || body_has_error(body) {
      set_html("list-error", error_html(status, body))
      return
    }
    let root = try {
      @json.parse(body)
    } catch {
      _ => return
    }
    let yaml = str_at(root, "yaml")
    // Collision-safe identity (#87): pick the first FREE clone id from the
    // current plans list (shared clone_suffix), so duplicating the same source
    // twice yields <id>-copy then <id>-copy-2 instead of silently overwriting.
    // Fail CLOSED: if the occupancy probe fails we cannot guarantee a free id
    // (planstore.Create has no server-side existence guard), so surface the
    // error and do NOT POST — a failed probe must never risk a silent overwrite.
    api_get(plans_path(), fn(pok, ps, pbody) {
      if (!pok) || body_has_error(pbody) {
        set_html("list-error", error_html(ps, pbody))
        return
      }
      let cloned = clone_yaml_identity(yaml, clone_suffix(pbody, id))
      api_post(plans_path(), cloned, fn(ok2, status2, body2) {
        if (!ok2) || body_has_error(body2) {
          set_html("list-error", error_html(status2, body2))
          return
        }
        let r2 = try {
          @json.parse(body2)
        } catch {
          _ => {
            load_plans("app")
            return
          }
        }
        let new_id = str_at(r2, "id")
        copy_overlay_then_refresh(id, new_id)
      })
    })
  })
}

// copy_overlay_then_refresh: best-effort copy the source plan's overlay onto the
// clone, then refresh the list. A missing source overlay (404) just refreshes.
fn copy_overlay_then_refresh(src_id : String, new_id : String) -> Unit {
  if new_id == "" {
    load_plans("app")
    return
  }
  api_get(overlay_path(src_id), fn(ok, _s, body) {
    if (!ok) || body == "" || body_has_error(body) {
      load_plans("app")
      return
    }
    api_put(overlay_path(new_id), body, fn(_o, _os, _ob) { load_plans("app") })
  })
}

// --- P0.2: delete -----------------------------------------------------------

// delete_plan: confirm, then DELETE /api/plans/{id} and refresh the list. A
// non-2xx (e.g. already gone) surfaces the error alert above the table.
fn delete_plan(id : String, name : String) -> Unit {
  let label = if name == "" { id } else { name }
  if !confirm("Delete plan \"" + label + "\"? This cannot be undone.") {
    return
  }
  api_delete(plan_path(id), fn(ok, status, body) {
    if (!ok) || body_has_error(body) {
      set_html("list-error", error_html(status, body))
      return
    }
    load_plans("app")
  })
}

// load_detail: GET /api/plans/{id}, render the detail, wire its action buttons.
// A 404 (deleted/unknown plan) or network failure renders the error alert, not a
// ghost detail card with live-but-broken buttons (P0.4).
fn load_detail(id : String) -> Unit {
  set_html("app", loading_html("Loading plan…")) // P1.5: nav not silent
  api_get(plan_path(id), fn(ok, status, body) {
    if (!ok) || body_has_error(body) {
      set_html("app", error_html(status, body))
      return
    }
    set_html("app", plan_detail_html(body))
    on_click("calc-btn", fn() { trigger_calc("detail-result", id) })
    on_click("bom-btn", fn() { load_bom("detail-result", id) })
    on_click("save-btn", fn() { save_plan(id) })
    on_click("back-btn", fn() { load_plans("app") })
    on_click("crumb-plans", fn() { load_plans("app") }) // P1.5 breadcrumb
    // P1.3: debounced live validation of the raw-YAML draft (no persist).
    on_change_within("edit-yaml", fn() {
      schedule("live-validate", 500, fn() { validate_raw() })
    })
    load_structure(id) // P1.1 structured editor (#67)
    load_overlay(id) // P1.4 overlay tab (#70)
    on_click("detail-del-btn", fn() {
      delete_plan_from_detail(id, str_at_body(body, "name"))
    })
  })
}

// str_at_body parses a JSON body and reads a top-level string key (helper for the
// detail Delete confirm label). "" on any parse/shape failure.
fn str_at_body(body : String, key : String) -> String {
  let root = try {
    @json.parse(body)
  } catch {
    _ => return ""
  }
  str_at(root, key)
}

// save_plan: PUT the edited YAML from #edit-yaml to /api/plans/{id}. On success
// re-render the detail (so a renamed plan shows its new name) and let the user
// re-Calculate. On a malformed body the error alert renders in #edit-error and the
// edited text is left in place to fix.
fn save_plan(id : String) -> Unit {
  let yaml = get_value("edit-yaml")
  set_inflight("save-btn", true, "Saving…")
  api_put(plan_path(id), yaml, fn(ok, status, body) {
    set_inflight("save-btn", false, "Save")
    if (!ok) || body_has_error(body) {
      set_html("edit-error", error_html(status, body))
      return
    }
    // Re-load the canonical detail so the rendered YAML/name reflect the save.
    load_detail(id)
  })
}

// delete_plan_from_detail: confirm + DELETE, then return to the plan list. The
// error (if any) surfaces in #detail-result since the list is no longer on screen.
fn delete_plan_from_detail(id : String, name : String) -> Unit {
  let label = if name == "" { id } else { name }
  if !confirm("Delete plan \"" + label + "\"? This cannot be undone.") {
    return
  }
  api_delete(plan_path(id), fn(ok, status, body) {
    if (!ok) || body_has_error(body) {
      set_html("detail-result", error_html(status, body))
      return
    }
    load_plans("app")
  })
}

// --- P1.1 (#67): structured editor ------------------------------------------

// load_structure: GET /api/plans/{id}/structure and render the structured forms
// into #structure-editor, then wire the Save / Add buttons. The raw-YAML card
// stays as the escape hatch; a structured save reloads the whole detail so the
// two views never drift.
fn load_structure(id : String) -> Unit {
  api_get(structure_path(id), fn(ok, status, body) {
    if (!ok) || body_has_error(body) {
      set_html("structure-editor", error_html(status, body))
      return
    }
    set_html("structure-editor", structure_editor_html(body))
    on_click("save-srv-btn", fn() { save_server_classes(id) })
    on_click("save-sw-btn", fn() { save_switch_classes(id) })
    on_click("save-conn-btn", fn() { save_connections(id) })
    on_click("add-srv-btn", fn() { add_server_class(id) })
    on_click("add-swc-btn", fn() { add_switch_class_submit(id) })
    on_click("add-zone-btn", fn() { add_zone_submit(id) })
    on_click("add-nic-btn", fn() { add_nic_submit(id) })
    // P1.1b: wire the per-class add-connection + per-connection remove buttons
    // (ids are dynamic, recovered from the just-rendered projection).
    match (try { Some(@json.parse(body)) } catch { _ => None }) {
      Some(root) =>
        for sc in arr_at(root, "server_classes") {
          let class_id = str_at(sc, "id")
          on_click("addconn-" + class_id, fn() { add_connection_submit(id, class_id) })
          for cn in arr_at(sc, "connections") {
            let ci = int_at(cn, "index").to_string()
            on_click("conn-rm-" + ci, fn() { remove_connection_submit(id, ci) })
          }
        }
      None => ()
    }
    // P1.3: debounced live validation of the structured draft (no persist).
    on_change_within("structure-editor", fn() {
      schedule("live-validate", 500, fn() { validate_structured() })
    })
  })
}

// --- op builders (hand-built JSON; values json-escaped) ---------------------

fn op_set_server(scid : String, field : String, value : String) -> String {
  "{\"op\":\"set_server_field\",\"server_class\":\"" +
  json_escape(scid) +
  "\",\"field\":\"" +
  field +
  "\",\"value\":\"" +
  json_escape(value) +
  "\"}"
}

fn op_set_nic(scid : String, nicid : String, value : String) -> String {
  "{\"op\":\"set_nic_module_type\",\"server_class\":\"" +
  json_escape(scid) +
  "\",\"nic_id\":\"" +
  json_escape(nicid) +
  "\",\"value\":\"" +
  json_escape(value) +
  "\"}"
}

fn op_set_switch(swid : String, field : String, value : String) -> String {
  "{\"op\":\"set_switch_field\",\"switch_class\":\"" +
  json_escape(swid) +
  "\",\"field\":\"" +
  field +
  "\",\"value\":\"" +
  json_escape(value) +
  "\"}"
}

fn join_ops(ops : Array[String]) -> String {
  let mut body = "{\"ops\":["
  let mut first = true
  for o in ops {
    if !first {
      body = body + ","
    }
    body = body + o
    first = false
  }
  body + "]}"
}

// patch_structure PUTs the ops body; on success reloads the whole detail so the
// structured editor, the raw-YAML card, and the (re-)Calculate all reflect the
// edit consistently. On a rejected edit (422) the error renders in-place and the
// stored plan is untouched (server guard).
fn patch_structure(id : String, ops : Array[String], btn : String) -> Unit {
  if ops.length() == 0 {
    return
  }
  set_inflight(btn, true, "Saving…")
  api_put(structure_path(id), join_ops(ops), fn(ok, status, body) {
    set_inflight(btn, false, "Save")
    if (!ok) || body_has_error(body) {
      set_html("structure-error", error_html(status, body))
      return
    }
    load_detail(id)
  })
}

// collect_server_ops reads each server class's quantity/gpus/device-type + NIC
// module types from the form (id list recovered from the hidden #structure-data).
fn collect_server_ops(root : Json) -> Array[String] {
  let ops : Array[String] = []
  for sc in arr_at(root, "server_classes") {
    let scid = str_at(sc, "id")
    ops.push(op_set_server(scid, "quantity", get_value("srv-" + scid + "-qty")))
    ops.push(op_set_server(scid, "gpus_per_server", get_value("srv-" + scid + "-gpus")))
    ops.push(
      op_set_server(scid, "server_device_type", get_value("srv-" + scid + "-devtype")),
    )
    for n in arr_at(sc, "nics") {
      let nicid = str_at(n, "nic_id")
      ops.push(op_set_nic(scid, nicid, get_value("nic-" + scid + "-" + nicid)))
    }
  }
  ops
}

// collect_switch_ops reads each switch class's topology_mode / device type /
// override quantity (empty override clears it → derived).
fn collect_switch_ops(root : Json) -> Array[String] {
  let ops : Array[String] = []
  for s in arr_at(root, "switch_classes") {
    let swid = str_at(s, "id")
    ops.push(op_set_switch(swid, "topology_mode", get_value("sw-" + swid + "-topo")))
    ops.push(
      op_set_switch(swid, "device_type_extension", get_value("sw-" + swid + "-devext")),
    )
    ops.push(op_set_switch(swid, "override_quantity", get_value("sw-" + swid + "-override")))
  }
  ops
}

// --- P1.1b (#69): connection ops ---------------------------------------------

fn op_set_conn(idx : String, field : String, value : String) -> String {
  "{\"op\":\"set_connection_field\",\"conn_index\":" +
  idx +
  ",\"field\":\"" +
  field +
  "\",\"value\":\"" +
  json_escape(value) +
  "\"}"
}

fn op_remove_conn(idx : String) -> String {
  "{\"op\":\"remove_connection\",\"conn_index\":" + idx + "}"
}

fn op_add_conn(
  class_id : String,
  conn_id : String,
  tz : String,
  nic : String,
  speed : String
) -> String {
  "{\"op\":\"add_connection\",\"server_class\":\"" +
  json_escape(class_id) +
  "\",\"connection_id\":\"" +
  json_escape(conn_id) +
  "\",\"fields\":{\"target_zone\":\"" +
  json_escape(tz) +
  "\",\"nic\":\"" +
  json_escape(nic) +
  "\",\"speed\":\"" +
  json_escape(speed) +
  "\",\"ports_per_connection\":\"1\",\"distribution\":\"same-switch\"}}"
}

// collect_connection_ops reads every connection's editable fields from the form
// (keyed by its server_connections index).
fn collect_connection_ops(root : Json) -> Array[String] {
  let ops : Array[String] = []
  for sc in arr_at(root, "server_classes") {
    for cn in arr_at(sc, "connections") {
      let ci = int_at(cn, "index").to_string()
      ops.push(op_set_conn(ci, "target_zone", get_value("conn-" + ci + "-target_zone")))
      ops.push(op_set_conn(ci, "nic", get_value("conn-" + ci + "-nic")))
      ops.push(
        op_set_conn(ci, "distribution", get_value("conn-" + ci + "-distribution")),
      )
      ops.push(op_set_conn(ci, "speed", get_value("conn-" + ci + "-speed")))
      ops.push(
        op_set_conn(ci, "ports_per_connection", get_value("conn-" + ci + "-ports")),
      )
    }
  }
  ops
}

fn parse_structure_data() -> Json? {
  try {
    Some(@json.parse(get_value("structure-data")))
  } catch {
    _ => None
  }
}

// save_server_classes / save_switch_classes patch the stored plan from the form.
fn save_server_classes(id : String) -> Unit {
  match parse_structure_data() {
    Some(root) => patch_structure(id, collect_server_ops(root), "save-srv-btn")
    None => ()
  }
}

fn save_switch_classes(id : String) -> Unit {
  match parse_structure_data() {
    Some(root) => patch_structure(id, collect_switch_ops(root), "save-sw-btn")
    None => ()
  }
}

// save_connections patches every connection's edited fields (P1.1b, #69).
fn save_connections(id : String) -> Unit {
  match parse_structure_data() {
    Some(root) => patch_structure(id, collect_connection_ops(root), "save-conn-btn")
    None => ()
  }
}

// add_connection_submit submits the per-class add-connection mini-form.
fn add_connection_submit(id : String, class_id : String) -> Unit {
  let conn_id = get_value("addconn-" + class_id + "-id")
  if conn_id == "" {
    set_html("structure-error", warn_box("Enter a connection id."))
    return
  }
  let op = op_add_conn(
    class_id,
    conn_id,
    get_value("addconn-" + class_id + "-target_zone"),
    get_value("addconn-" + class_id + "-nic"),
    get_value("addconn-" + class_id + "-speed"),
  )
  patch_structure(id, [op], "addconn-" + class_id)
}

// remove_connection_submit removes the connection at the given index.
fn remove_connection_submit(id : String, idx : String) -> Unit {
  patch_structure(id, [op_remove_conn(idx)], "conn-rm-" + idx)
}

// --- P1.4 (#70): optic/identity overlay tab ----------------------------------

// load_overlay: GET /api/plans/{id}/overlay and render the overlay editor with a
// presence badge. A 404 means no overlay yet (presence "none", empty box); a 200
// is the current overlay (presence "present"); any other status is an error
// (P0.4). The probe gives both presence AND the content in one call.
pub fn load_overlay(id : String) -> Unit {
  api_get(overlay_path(id), fn(ok, status, body) {
    if ok && !body_has_error(body) {
      set_html("overlay-section", overlay_section_html(true, body))
      on_click("overlay-save-btn", fn() { save_overlay(id) })
    } else if status == 404 {
      set_html("overlay-section", overlay_section_html(false, ""))
      on_click("overlay-save-btn", fn() { save_overlay(id) })
    } else {
      set_html("overlay-section", error_html(status, body))
    }
  })
}

// save_overlay: PUT the textarea overlay YAML; on success reload the section so
// the presence badge flips to "present" and a subsequent View BOM carries the
// optic SKUs. A bad body surfaces the error alert in-place (P0.4).
pub fn save_overlay(id : String) -> Unit {
  set_inflight("overlay-save-btn", true, "Saving…")
  api_put(overlay_path(id), get_value("overlay-yaml"), fn(ok, status, b) {
    set_inflight("overlay-save-btn", false, "Save overlay")
    if (!ok) || body_has_error(b) {
      set_html("overlay-error", error_html(status, b))
      return
    }
    load_overlay(id)
  })
}

// --- P1.3 (#68): debounced live validation ----------------------------------

// live_seq tags each dry-run so a slower, older /api/validate response cannot
// overwrite a newer draft's result (devb #68 finding 2). A response renders only
// if its seq is still the latest. (The struct's binding is immutable; its field
// is mut — single-threaded JS, so no atomicity concern.)
struct Seq {
  mut n : Int
}

let live_seq : Seq = { n: 0 }

// run_validate posts a dry-run body and renders the result into #live-validation,
// dropping the response if a newer dry-run started meanwhile (stale guard).
fn run_validate(body : String) -> Unit {
  live_seq.n = live_seq.n + 1
  let mine = live_seq.n
  set_html("live-validation", validating_html())
  api_post(validate_path(), body, fn(ok, status, b) {
    if mine != live_seq.n {
      return // a newer edit superseded this dry-run
    }
    if (!ok) || body_has_error(b) {
      set_html("live-validation", error_html(status, b)) // structural "cannot compute"
    } else {
      set_html("live-validation", calc_summary_html(b)) // Valid badge / per-rule errors
    }
  })
}

// validate_raw dry-runs the raw-YAML textarea draft (no persistence).
pub fn validate_raw() -> Unit {
  run_validate("{\"yaml\":\"" + json_escape(get_value("edit-yaml")) + "\"}")
}

// validate_structured dry-runs the structured-editor draft: the CANONICAL stored
// plan YAML (#stored-plan-yaml — never the editable textarea, finding 1) plus the
// current form field values as ops, applied + validated server-side without
// persisting (D26: no client YAML lib).
pub fn validate_structured() -> Unit {
  match parse_structure_data() {
    None => ()
    Some(root) => {
      let ops = collect_server_ops(root)
      for o in collect_switch_ops(root) {
        ops.push(o)
      }
      for o in collect_connection_ops(root) {
        ops.push(o)
      }
      run_validate(
        "{\"yaml\":\"" +
        json_escape(get_value("stored-plan-yaml")) +
        "\",\"ops\":[" +
        join_op_list(ops) +
        "]}",
      )
    }
  }
}

// join_op_list joins pre-built op JSON objects with commas (no outer braces).
fn join_op_list(ops : Array[String]) -> String {
  let mut out = ""
  let mut first = true
  for o in ops {
    if !first {
      out = out + ","
    }
    out = out + o
    first = false
  }
  out
}

// add_server_class submits the add-server-class mini-form as a single op.
fn add_server_class(id : String) -> Unit {
  let newid = get_value("add-srv-id")
  if newid == "" {
    set_html("structure-error", warn_box("Enter an id for the new server class."))
    return
  }
  let op = "{\"op\":\"add_server_class\",\"server_class\":\"" +
    json_escape(newid) +
    "\",\"quantity\":\"" +
    json_escape(get_value("add-srv-qty")) +
    "\",\"gpus_per_server\":\"" +
    json_escape(get_value("add-srv-gpus")) +
    "\",\"server_device_type\":\"" +
    json_escape(get_value("add-srv-devtype")) +
    "\"}"
  patch_structure(id, [op], "add-srv-btn")
}

// --- #81 structured-create submits ------------------------------------------
// Each reads its add-* form fields, builds the op JSON (values json-escaped),
// and PUTs it via patch_structure (like add_server_class). Exported so the mock
// tests can drive the submit and pin the exact PUT op body; server-side
// validation (planedit) is the load-bearing check.

// jfield appends ,"key":"value" to a fields body when value is non-empty.
fn jfield(body : String, key : String, value : String) -> String {
  if value == "" {
    body
  } else {
    body + ",\"" + key + "\":\"" + json_escape(value) + "\""
  }
}

pub fn add_switch_class_submit(id : String) -> Unit {
  let newid = get_value("add-swc-id")
  if newid == "" {
    set_html("structure-error", warn_box("Enter an id for the new switch class."))
    return
  }
  let mut fields = "\"fabric_name\":\"" +
    json_escape(get_value("add-swc-fabric-name")) +
    "\",\"fabric_class\":\"" +
    json_escape(get_value("add-swc-fabric-class")) +
    "\",\"hedgehog_role\":\"" +
    json_escape(get_value("add-swc-role")) +
    "\",\"device_type_extension\":\"" +
    json_escape(get_value("add-swc-devext")) +
    "\""
  fields = jfield(fields, "topology_mode", get_value("add-swc-topo"))
  fields = jfield(fields, "override_quantity", get_value("add-swc-override"))
  let op = "{\"op\":\"add_switch_class\",\"switch_class\":\"" +
    json_escape(newid) +
    "\",\"fields\":{" +
    fields +
    "}}"
  patch_structure(id, [op], "add-swc-btn")
}

pub fn add_zone_submit(id : String) -> Unit {
  let zname = get_value("add-zone-name")
  if zname == "" {
    set_html("structure-error", warn_box("Enter a name for the new zone."))
    return
  }
  let mut fields = "\"zone_type\":\"" +
    json_escape(get_value("add-zone-type")) +
    "\",\"port_spec\":\"" +
    json_escape(get_value("add-zone-portspec")) +
    "\""
  fields = jfield(fields, "breakout_option", get_value("add-zone-breakout"))
  fields = jfield(fields, "transceiver_module_type", get_value("add-zone-xcvr"))
  fields = jfield(fields, "allocation_strategy", get_value("add-zone-alloc"))
  fields = jfield(fields, "priority", get_value("add-zone-priority"))
  let op = "{\"op\":\"add_zone\",\"switch_class\":\"" +
    json_escape(get_value("add-zone-swc")) +
    "\",\"zone_name\":\"" +
    json_escape(zname) +
    "\",\"fields\":{" +
    fields +
    "}}"
  patch_structure(id, [op], "add-zone-btn")
}

pub fn add_nic_submit(id : String) -> Unit {
  let nicid = get_value("add-nic-id")
  if nicid == "" {
    set_html("structure-error", warn_box("Enter an id for the new NIC."))
    return
  }
  let op = "{\"op\":\"add_nic\",\"server_class\":\"" +
    json_escape(get_value("add-nic-server")) +
    "\",\"nic_id\":\"" +
    json_escape(nicid) +
    "\",\"value\":\"" +
    json_escape(get_value("add-nic-module")) +
    "\"}"
  patch_structure(id, [op], "add-nic-btn")
}

// trigger_calc: POST /api/plans/{id}/calc, render the validation summary, and
// wire per-fabric wiring-download buttons from the response's managed_fabrics.
// Two-plane contract (P0.4): a structural 4xx {"error":...} / network failure is
// an ERROR (error_html); a 200 is_valid:false is calc-as-DATA (the Invalid badge
// via calc_summary_html), NOT an error.
pub fn trigger_calc(target : String, plan_id : String) -> Unit {
  set_inflight("calc-btn", true, "Calculating…")
  api_post(calc_path(plan_id), "{}", fn(ok, status, body) {
    set_inflight("calc-btn", false, "Calculate")
    // A non-2xx is a structural failure (an error). A 200 body — even an
    // {"error":...} structural body that came back 200 — is handled by
    // calc_summary_html (which already distinguishes error vs calc-data).
    if !ok {
      set_html(target, error_html(status, body))
      return
    }
    set_html(target, calc_summary_html(body))
    wire_wiring_buttons(plan_id, body)
  })
}

// wire_wiring_buttons binds each rendered per-fabric download button (id
// "wiring-<fabric>") to download_wiring(plan_id, fabric). Names come from the
// server-derived managed_fabrics list — never guessed.
fn wire_wiring_buttons(plan_id : String, calc_body : String) -> Unit {
  for fabric in managed_fabrics(calc_body) {
    on_click("wiring-" + fabric, fn() { download_wiring(plan_id, fabric) })
  }
}

// load_bom: GET /api/plans/{id}/bom, render the BOM. A 422 (calc-gated) or other
// non-2xx renders the error alert, not a misleading empty BOM (P0.4).
fn load_bom(target : String, plan_id : String) -> Unit {
  set_inflight("bom-btn", true, "Loading…")
  api_get(bom_path(plan_id), fn(ok, status, body) {
    set_inflight("bom-btn", false, "View BOM")
    if (!ok) || body_has_error(body) {
      set_html(target, error_html(status, body))
      return
    }
    set_html(target, bom_html(body))
    on_click("bom-csv-btn", fn() { download_bom_csv(plan_id) })
  })
}

// download_bom_csv: GET /api/plans/{id}/bom?format=csv and save it as a file
// (P2.1, #71). Same download-guard as wiring (P0.3): a non-OK response / error
// body is NEVER written to disk — it surfaces the error alert instead.
pub fn download_bom_csv(plan_id : String) -> Unit {
  set_inflight("bom-csv-btn", true, "Downloading…")
  api_get(bom_path(plan_id) + "?format=csv", fn(ok, status, body) {
    set_inflight("bom-csv-btn", false, "Download BOM (CSV)")
    if (!ok) || body_has_error(body) {
      set_html("detail-result", error_html(status, body))
      return
    }
    save_file(plan_id + "-bom.csv", body)
  })
}

// download_wiring: GET /api/plans/{id}/wiring/{fabric}, save the YAML locally.
// GUARD (P0.4): a non-OK response (e.g. 404 bad fabric, 422 calc-gated) or an
// error body is NEVER written to a .yaml file — it surfaces the error alert in
// #detail-result instead, so the user never gets a file full of {"error":...}.
pub fn download_wiring(plan_id : String, fabric : String) -> Unit {
  let btn = "wiring-" + fabric
  set_inflight(btn, true, "Downloading…")
  api_get(wiring_path(plan_id, fabric), fn(ok, status, body) {
    set_inflight(btn, false, "Download wiring: " + fabric)
    if (!ok) || body_has_error(body) {
      set_html("detail-result", error_html(status, body))
      return
    }
    save_file(plan_id + "-" + fabric + ".yaml", body)
  })
}

// set_inflight toggles a button's disabled state + label for async feedback
// (P0.4): disabled while a request is outstanding (no double-fire), with a
// transient label so latency is not silent.
fn set_inflight(id : String, busy : Bool, label : String) -> Unit {
  set_disabled(id, busy)
  set_text(id, label)
}

// main_entry: bootstrap the app — wire the SPA navbar brand (P1.5: returns to
// the list without a full reload; the brand lives in the static shell, outside
// #app, so this one-time binding survives every in-app re-render) and load the
// plan list into #app.
pub fn main_entry() -> Unit {
  console_log("AID UI starting")
  on_click("nav-home", fn() { load_plans("app") })
  on_click("nav-reference", fn() { load_reference_gallery() })
  on_click("nav-library", fn() { load_library() })
  load_plans("app")
}

// --- #80: Library browse + Reference-topology gallery (read-only surfaces) ---

// load_library: GET /api/catalog and render the read-only Library browse (the
// built-in catalog union). RED stub (#80 GREEN): issues no request and renders a
// placeholder, so the mock test's "GET /api/catalog" + rendered-table assertions
// fail at the intended seam.
pub fn load_library() -> Unit {
  set_html("app", loading_html("Loading library…"))
  api_get(catalog_path(), fn(ok, status, body) {
    if (!ok) || body_has_error(body) {
      set_html("app", error_html(status, body))
      return
    }
    set_html("app", library_html(body))
    wire_library_rows(body)
  })
}

// wire_library_rows attaches each catalog row's click → show the item detail.
fn wire_library_rows(catalog_json : String) -> Unit {
  let root = try {
    @json.parse(catalog_json)
  } catch {
    _ => return
  }
  for it in arr_at(root, "items") {
    let name = match get(it, "id") {
      Some(idobj) => str_at(idobj, "name")
      None => ""
    }
    on_click_row("catalog-item-" + name, fn() { load_catalog_item(name) })
  }
}

// load_catalog_item: GET /api/catalog/{name} and render its read-only detail
// panel into #library-detail (with a Close button that clears it).
fn load_catalog_item(name : String) -> Unit {
  api_get(catalog_item_path(name), fn(ok, status, body) {
    if (!ok) || body_has_error(body) {
      set_html("library-detail", error_html(status, body))
      return
    }
    set_html("library-detail", library_item_html(body))
    on_click("library-detail-close", fn() { set_html("library-detail", "") })
  })
}

// load_reference_gallery: GET /api/templates and render the reference-topology
// gallery, reusing the existing template clone chain for "Use as starting point".
pub fn load_reference_gallery() -> Unit {
  set_html("app", loading_html("Loading reference topologies…"))
  api_get(templates_path(), fn(ok, status, body) {
    if (!ok) || body_has_error(body) {
      set_html("app", error_html(status, body))
      return
    }
    set_html("app", reference_gallery_html(body))
    wire_reference_cards(body)
  })
}

// wire_reference_cards attaches each reference card's "Use as starting point"
// button → clone that reference into a new user plan (the existing clone chain).
fn wire_reference_cards(templates_json : String) -> Unit {
  let root = try {
    @json.parse(templates_json)
  } catch {
    _ => return
  }
  for t in arr_at(root, "templates") {
    let id = str_at(t, "id")
    on_click("use-template-" + id, fn() { use_template(id) })
  }
}

// use_template: create a new user plan from a reference topology — GET the
// template's training YAML, POST it to /api/plans (a detached copy), attach the
// template's optic overlay, then route to the new plan's detail. Reuses the same
// clone chain as the New-plan "from template" flow (attach_template_overlay).
fn use_template(template_id : String) -> Unit {
  api_get(template_path(template_id), fn(ok, status, body) {
    if (!ok) || body_has_error(body) {
      set_html("reference-error", error_html(status, body))
      return
    }
    let root = try {
      @json.parse(body)
    } catch {
      _ => return
    }
    let training = str_at(root, "training")
    // Collision-safe identity (#87): derive the first FREE clone id from the
    // current plans list so cloning the same reference twice never overwrites the
    // seeded plan (whose id IS the reference's case_id) or a prior clone. Shares
    // the exact clone_suffix policy used by duplicate_plan, including failing
    // CLOSED on a failed occupancy probe — surface the error, never POST a
    // potentially colliding id (planstore.Create has no server-side guard).
    api_get(plans_path(), fn(pok, ps, pbody) {
      if (!pok) || body_has_error(pbody) {
        set_html("reference-error", error_html(ps, pbody))
        return
      }
      let base = read_case_id(training)
      let cloned = if base == "" {
        training
      } else {
        clone_yaml_identity(training, clone_suffix(pbody, base))
      }
      api_post(plans_path(), cloned, fn(ok2, status2, body2) {
        if (!ok2) || body_has_error(body2) {
          set_html("reference-error", error_html(status2, body2))
          return
        }
        let r2 = try {
          @json.parse(body2)
        } catch {
          _ => return
        }
        let new_id = str_at(r2, "id")
        if new_id == "" {
          set_html("reference-error", error_html(0, body2))
          return
        }
        attach_template_overlay(template_id, new_id)
      })
    })
  })
}

// create_guided_draft: create a new plan from a guided-draft starter (#75 slice
// 3). Same collision-safe/fail-closed clone chain as use_template, plus it applies
// the user-entered #draft-name to the created plan's meta.name (so the name field
// is not decorative — #86 dead-field guard). The id stays collision-safe; only the
// name is user-set.
fn create_guided_draft(template_id : String) -> Unit {
  let draft_name = get_value("draft-name")
  api_get(template_path(template_id), fn(ok, status, body) {
    if (!ok) || body_has_error(body) {
      set_html("reference-error", error_html(status, body))
      return
    }
    let root = try {
      @json.parse(body)
    } catch {
      _ => return
    }
    let training = str_at(root, "training")
    // Fail CLOSED on a failed occupancy probe (never POST a colliding id).
    api_get(plans_path(), fn(pok, ps, pbody) {
      if (!pok) || body_has_error(pbody) {
        set_html("reference-error", error_html(ps, pbody))
        return
      }
      let base = read_case_id(training)
      let id_safe = if base == "" {
        training
      } else {
        clone_yaml_identity(training, clone_suffix(pbody, base))
      }
      // Apply the user's name to meta.name (overriding the clone's "(copy)"
      // suffix); the id from clone_yaml_identity stays collision-safe.
      let cloned = set_meta_name(id_safe, draft_name)
      api_post(plans_path(), cloned, fn(ok2, status2, body2) {
        if (!ok2) || body_has_error(body2) {
          set_html("reference-error", error_html(status2, body2))
          return
        }
        let r2 = try {
          @json.parse(body2)
        } catch {
          _ => return
        }
        let new_id = str_at(r2, "id")
        if new_id == "" {
          set_html("reference-error", error_html(0, body2))
          return
        }
        attach_template_overlay(template_id, new_id)
      })
    })
  })
}
