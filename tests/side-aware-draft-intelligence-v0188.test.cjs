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
test("Draft Intelligence has a side selector and mirrored map orientation",()=>{
 assert.match(html,/id="draftIntelligence"/);
 assert.match(html,/\.di-map/);
 assert.match(app,/function renderDraftIntelligence\(\)/);
 assert.match(app,/const start=isRed\?"Top-right":"Bottom-left"/);
 assert.match(app,/isRed\?"↙":"↗"/);
 assert.match(app,/push=isRed\?"Bottom-left":"Top-right"/);
 assert.match(app,/data-draft-side/);
});
test("Draft Intelligence uses current matchup evidence and owned candidates",()=>{
 assert.match(app,/const pool=isBlindRank\(\)\?\[\]:recommendationPool\(\)/);
 assert.match(app,/x\.b\.match\.laneStrong\.length\|\|x\.b\.match\.strong\.length/);
 assert.match(app,/candidateTraits\(x\.h\)/);
 assert.match(app,/heroLanes\(h\)\.length>1/);
 assert.match(app,/knownEarly/);
});
test("Blind Pick does not claim access to hidden enemy picks",()=>{
 assert.match(app,/const enemyNames=isBlindRank\(\)\?\[\]:state\.enemies\.filter\(Boolean\)/);
 assert.match(app,/Blind Pick: enemy picks are hidden, so counter-draft signals are intentionally suppressed/);
});
test("Draft side persists per account and legacy workspaces default safely",()=>{
 assert.match(app,/draftSide:state\.draftSide==="blue"\?"blue":"red"/);
 assert.match(app,/state\.draftSide=w\.draftSide==="blue"\?"blue":"red"/);
 assert.match(app,/a\.workspace\.draftSide="red"/);
 assert.match(app,/draftSide:"red"/);
});
test("v0.18.9 app and service-worker assets are synchronized",()=>{
 assert.match(html,/v0\.18\.8/);
 assert.match(html,/app\.js\?v=0189-collapsible-draft-advantage/);
 assert.match(sw,/solo-draft-v0189-collapsible-draft-advantage/);
 assert.match(sw,/app\.js\?v=0189-collapsible-draft-advantage/);
 assert.match(readme,/v0\.18\.8 — Side-aware Draft Intelligence/);
});
