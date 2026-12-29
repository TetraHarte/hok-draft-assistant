"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");

const root=path.resolve(__dirname,"..");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
const sw=fs.readFileSync(path.join(root,"sw.js"),"utf8");
const readme=fs.readFileSync(path.join(root,"README.md"),"utf8");

test("Blind Pick is a compact status banner with an accessible expandable scoring explainer",()=>{
  assert.match(html,/class="blind-panel blind-status-panel" id="blindPickPanel"/);
  assert.match(html,/Gold–Platinum Blind Pick Mode/);
  assert.match(html,/No bans, blind enemy draft/);
  assert.match(html,/<details class="blind-explainer">/);
  assert.match(html,/aria-label="How Blind Pick scoring works"/);
  assert.match(html,/1\. Role fit/);
  assert.match(html,/2\. Team repair/);
  assert.match(html,/3\. Solo safety/);
  assert.match(html,/id="rankModeNote"/);
});

test("Off-Meta Lane Mode is a high-visibility Lab Mode switch with an expandable caveat",()=>{
  assert.match(html,/id="offMetaControl"/);
  assert.match(html,/Lab Mode/);
  assert.match(html,/role="switch"/);
  assert.match(html,/Unlocks all owned heroes for your selected role with experimental archetype builds/);
  assert.match(html,/<details class="offmeta-details">/);
  assert.match(html,/lane performance is unverified/);
  assert.match(app,/function updateOffMetaLaneUI\(\)/);
  assert.match(app,/root\.classList\.toggle\("is-active",!!input\.checked&&!state\.challengeMode\)/);
  assert.match(app,/updateOffMetaLaneUI\(\);if\(!state\.offMetaLaneMode&&wasOffMeta\)/);
});

test("Quick Decision candidates are buttons that directly assign My Slot",()=>{
  assert.match(app,/data-quick-pick=/);
  assert.match(app,/class="quick-card[\s\S]*?data-quick-pick=/);
  assert.match(app,/\$\("quickChoices"\)\.addEventListener\("click",e=>\{const b=e\.target\.closest\("\[data-quick-pick\]"\);if\(b\)selectRecommendation\(b\.dataset\.quickPick,"Quick Decision"\)\}\)/);
  assert.match(app,/function selectRecommendation\(name,source="Solo Queue Recommendations"\)/);
  assert.match(app,/renderQuickDecision\(\);/);
});

test("selected teammate slots show inferred primary-role labels and role tints",()=>{
  assert.match(app,/function teammateRoleMeta\(h\)/);
  for(const lane of ['"Clash Lane"','"Jungle"','"Mid Lane"','"Farm Lane"','"Roam"'])assert.ok(app.includes(lane));
  assert.match(app,/class="slot-role-tag role-tag-\$\{meta\.key\}"/);
  for(const role of ["clash","jungle","mid","farm","roam"])assert.match(html,new RegExp("role-tag-"+role));
});

test("account selector removes the raw UID while Accounts retains its full value",()=>{
  assert.match(app,/a\.id==="main"\?"Main":esc\(\(a\.workspace\|\|\{\}\)\.rank\|\|"Account"\)/);
  assert.doesNotMatch(app,/\$\("accountSelect"\)\.innerHTML=state\.accounts\.map\(a=>[^;]*a\.uid/);
  assert.match(app,/value="\$\{esc\(a\.uid\|\|""\)\}"/);
  assert.ok(app.includes('a.uid?"UID "+esc(a.uid)'));
});

test("Draft top controls receive padding and a scroll offset for sticky navigation",()=>{
  assert.match(html,/#draftTab\{padding-top:10px;scroll-margin-top:90px\}/);
  assert.match(html,/html\{scroll-padding-top:90px\}/);
});

test("Quick Decision replaces the duplicate Hero Picker helper with a direct-pick hint",()=>{
  assert.match(app,/allySectionHint/);
  assert.match(app,/Tap a Quick Decision card to set My Slot directly/);
  assert.doesNotMatch(app,/note\.textContent="Use the always-visible Hero Picker to enter teammates/);
  assert.match(html,/id="quickEntryNote">Tap a recommendation card to set My Slot directly\./);
});

test("v0.18.6 release labels and the service-worker cache are synchronized",()=>{
  assert.ok(html.includes("v0.18.9"));
  assert.match(html,/app\.js\?v=0231-versatile-role-assignment/);
  assert.match(sw,/solo-draft-v0231-versatile-role-assignment/);
  assert.match(sw,/app\.js\?v=0231-versatile-role-assignment/);
  assert.match(readme,/v0\.18\.6 — Compact controls and faster blind-pick actions/);
});
