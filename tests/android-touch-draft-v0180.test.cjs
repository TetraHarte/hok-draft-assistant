"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");

const root=path.resolve(__dirname,"..");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
const sw=fs.readFileSync(path.join(root,"sw.js"),"utf8");

test("Samsung draft UI provides tap-first My Slot, Allies, Enemies and Bans controls",()=>{
  assert.match(html,/id="touchDraftPanel"/);
  for(const mode of ["myPick","allies","enemies","bans"])assert.match(html,new RegExp('data-touch-mode="'+mode+'"'));
  assert.match(html,/id="touchDraftCards"/);
  assert.match(html,/id="touchDraftFilters"/);
  assert.match(html,/id="touchDraftPrev"/);
  assert.match(html,/id="touchDraftNext"/);
  assert.match(html,/id="clearMyPick"/);
  assert.match(html,/Tap-to-Select Draft/);
  assert.match(html,/Choose a hero card below\. No typing required/);
});

test("slot taps route into the touch panel; card taps select heroes without keyboard search",()=>{
  assert.match(app,/function openSlotEntry\(group,index\)/);
  assert.match(app,/if\(PHONE_DEVICE\)\{[\s\S]*touchDraftMode=group;touchDraftTarget=\{group,index\}[\s\S]*touchDraftPanel"\)\?\.scrollIntoView/);
  assert.match(app,/desktopPickerGroup=group;desktopPickerIndex=index/);
  assert.match(app,/desktopHeroPicker"\)\?\.scrollIntoView/);
  assert.match(app,/function touchSelectHero\(name\)/);
  assert.match(app,/data-touch-pick/);
  assert.match(app,/data-touch-hero/);
  assert.match(app,/function touchNextTarget\(group\)/);
  assert.match(app,/function renderTouchDraftPanel\(\)/);
  assert.match(html,/Optional keyboard fallback/);
});

test("My Slot selection is per-account and old backups remain compatible",()=>{
  assert.match(app,/myPick:state\.myPick\|\|null/);
  assert.match(app,/state\.myPick=w\.myPick\|\|null/);
  assert.match(app,/state\.myPick=activeProfile\.workspace\.myPick\|\|null/);
  assert.match(app,/if\(typeof a\.workspace\.myPick!==\"string\"\)a\.workspace\.myPick=null/);
  assert.match(app,/state\.myPick=null/);
  assert.match(app,/const DATA_SCHEMA_VERSION=161/);
});

test("touch UI is sized for direct tapping and offline shell cache refreshes",()=>{
  assert.match(html,/touch-action:manipulation/);
  assert.match(html,/min-height:48px/);
  assert.match(sw,/solo-draft-v0189-collapsible-draft-advantage/);
  assert.match(html,/id="touchDraftPanel"/);
});
