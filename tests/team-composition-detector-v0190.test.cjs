"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
require("../hero-profiles.js");
const detector=require("../compDetector.js");
const root=path.resolve(__dirname,"..");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
const sw=fs.readFileSync(path.join(root,"sw.js"),"utf8");

const catalogue=[
 {n:"Biron",archetype:"Heavy Fighter",lane:"Clash Lane"},
 {n:"Sun Ce",archetype:"Charger",lane:"Clash Lane"},
 {n:"Dun",archetype:"Guardian Tank",lane:"Clash Lane"},
 {n:"Angela",archetype:"Artillery Mage",lane:"Mid Lane"},
 {n:"Diaochan",archetype:"Formation Mage",lane:"Mid Lane"},
 {n:"Shi",archetype:"Control Mage",lane:"Mid Lane"},
 {n:"Hou Yi",archetype:"DPS Marksman",lane:"Farm Lane"},
 {n:"Chicha",archetype:"Charger",lane:"Clash Lane"},
 {n:"Zhang Fei",archetype:"Defensive Support",lane:"Roam"}
];
test("Team Composition Detector initializes curated profiles and archetype fallbacks",()=>{
 const result=detector.initialize(catalogue);
 assert.equal(result.heroCount,catalogue.length);
 assert.equal(result.profiled,catalogue.length);
 const p=detector.getProfiles();
 assert.equal(p["Dun"].dmgWeight,.6);
 assert.equal(p["Angela"].damageType,"magical");
 assert.equal(p["Shi"].source,"curated");
 assert.equal(p["Hou Yi"].source,"curated");
});

test("Partial drafts can surface identities once two heroes share a tag",()=>{
 const result=detector.evaluateTeamComposition(["Biron","Sun Ce"]);
 assert.equal(result.count,2);
 assert.ok(result.archetypes.includes("Early-Game"));
 assert.ok(result.archetypes.includes("Mid-Game / Snowball"));
 assert.ok(result.archetypes.length<=2);
});

test("The same team evaluator independently classifies three, four and five picks",()=>{
 for(const picks of [
  ["Biron","Sun Ce","Hou Yi"],
  ["Biron","Sun Ce","Hou Yi","Angela"],
  ["Biron","Sun Ce","Hou Yi","Angela","Han Xin"]
 ]){
  const result=detector.evaluateTeamComposition(picks);
  assert.equal(result.count,picks.length);
  assert.ok(result.archetypes.length<=2);
 }
});

test("Weighted damage reduces tank contribution and supports hybrid damage splits",()=>{
 const tankWeighted=detector.evaluateTeamComposition(["Dun","Angela","Hou Yi"]);
 assert.equal(tankWeighted.physicalPct,62);
 assert.equal(tankWeighted.magicalPct,38);
 const hybrid=detector.evaluateTeamComposition(["Chicha","Angela","Hou Yi"]);
 assert.equal(hybrid.physicalPct,53);
 assert.equal(hybrid.magicalPct,47);
});

test("Structural warnings are independent from primary archetype labels",()=>{
 const noFront=detector.evaluateTeamComposition(["Angela","Diaochan","Shi"]);
 assert.ok(noFront.warnings.some(x=>x.key==="no-frontline"));
 assert.ok(noFront.warnings.some(x=>x.key==="magical-skew"));
 const thinFront=detector.evaluateTeamComposition(["Biron","Angela","Hou Yi"]);
 assert.ok(thinFront.warnings.some(x=>x.key==="no-frontline"),"secondary bruiser durability does not satisfy the anchor requirement");
 assert.equal(thinFront.frontlineAnchors,0);
 assert.equal(thinFront.secondaryFrontlineCount,1);
});

test("All-Around Balanced requires frontline, mixed damage and engage or control",()=>{
 const result=detector.evaluateTeamComposition(["Dun","Angela","Hou Yi","Zhang Fei"]);
 assert.equal(result.balanced,true);
 assert.ok(result.archetypes.includes("All-Around Balanced"));
 assert.equal(result.warnings.length,0);
});

test("Composition rendering creates separate Ally and Enemy cards and respects Blind Pick",()=>{
 const nodes={"ally-comp-card":{innerHTML:""},"enemy-comp-card":{innerHTML:""}};
 const doc={getElementById:id=>nodes[id]||null};
 const ranked=detector.render({document:doc,allyPicks:["Biron","Sun Ce"],enemyPicks:["Angela","Diaochan"]});
 assert.equal(ranked.ally.count,2);
 assert.equal(ranked.enemy.count,2);
 assert.match(nodes["ally-comp-card"].innerHTML,/Ally Composition/);
 assert.match(nodes["enemy-comp-card"].innerHTML,/Enemy Composition/);
 detector.render({document:doc,allyPicks:["Biron","Sun Ce"],enemyPicks:[],blindPick:true});
 assert.match(nodes["enemy-comp-card"].innerHTML,/Enemy hidden/);
 assert.match(nodes["enemy-comp-card"].innerHTML,/unavailable in Blind Pick/);
});

test("Draft UI, app wiring and service-worker cache include the standalone offline module",()=>{
 assert.match(html,/id="team-comp-detector"/);
 assert.ok(html.indexOf('id="enemySlots"')<html.indexOf('id="team-comp-detector"'));
 assert.match(html,/compDetector\.js\?v=0230-canonical-profiles/);
 assert.match(app,/HOKCompDetector\.initialize\(HEROES\)/);
 assert.match(app,/function renderTeamCompositionCards\(\)/);
 assert.match(app,/state\.myPick=h\.n;save\(\);renderDraftSummary\(\);renderTeamCompositionCards\(\);renderTouchDraftPanel\(\)/);
 assert.match(app,/allyPicks\.push\(state\.myPick\)/);
 assert.match(sw,/compDetector\.js\?v=0230-canonical-profiles/);
 assert.match(sw,/solo-draft-v0231-versatile-role-assignment/);
});
