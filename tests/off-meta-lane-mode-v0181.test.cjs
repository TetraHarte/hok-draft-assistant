"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");

const root=path.join(__dirname,"..");
const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
const safety=fs.readFileSync(path.join(root,"draft-safety.js"),"utf8");
const profiles=fs.readFileSync(path.join(root,"hero-profiles.js"),"utf8");
const profiles=fs.readFileSync(path.join(root,"hero-profiles.js"),"utf8");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const sw=fs.readFileSync(path.join(root,"sw.js"),"utf8");
const bootstrap=app.lastIndexOf("\ntry{applyUiScale(initialUiScale());renderThemeSwitcher();wireEvents();");
assert.ok(bootstrap>0,"App bootstrap anchor present");
const context={
 localStorage:{getItem(){return null},setItem(){}},
 window:{innerWidth:1280,addEventListener(){}},
 document:{getElementById(){return null}},
 navigator:{},
 structuredClone:value=>JSON.parse(JSON.stringify(value))
};
vm.createContext(context);
vm.runInContext(profiles,context);
vm.runInContext(safety,context);
vm.runInContext(app.slice(0,bootstrap)+
 "\nglobalThis.testApi={HEROES,state,hero,heroPlaysLane,eligibleOwnedPool,recommendationPool,candidateTier,candidateStats,scoreBreakdown,confidenceInfo,adaptiveBuild,isOffMetaPick,draftLaneLabel,pickType,snapshotWorkspace,DATA_SCHEMA_VERSION};",context);
const a=context.testApi;
a.state.active=a.state.accounts[0].id;
a.state.accounts[0].owned=a.HEROES.map(h=>h.n);
a.state.accounts[0].draftIntent="ranked";
a.state.rank="Platinum";
a.state.myPick=null;
a.state.allies=[null,null,null,null,null];
a.state.enemies=[null,null,null,null,null];
a.state.bans=[null,null,null,null,null];

const examples=[
 ["Devara","Mid Lane","Clash Lane","Bruiser"],
 ["Arli","Mid Lane","Farm Lane","Nimble Marksman"],
 ["Angela","Farm Lane","Mid Lane","Artillery Mage"],
 ["Xiao Qiao","Farm Lane","Mid Lane","Artillery Mage"]
];

test("Off-Meta Mode is opt-in and leaves normal lane eligibility unchanged",()=>{
 a.state.offMetaLaneMode=false;
 for(const [name,lane] of examples){
  a.state.role=lane;
  assert.equal(a.eligibleOwnedPool().some(x=>x.h.n===name),false,name+" stays out of the standard lane pool");
 }
 assert.equal(a.state.offMetaLaneMode,false);
});

test("Devara Mid, Arli Mid, Angela Farm and Xiao Qiao Farm enter the owned draft pool when enabled",()=>{
 a.state.offMetaLaneMode=true;
 for(const [name,lane,nativeLane] of examples){
  a.state.role=lane;
  const h=a.hero(name);
  assert.ok(h,name+" exists in the roster");
  assert.equal(a.heroPlaysLane(h,lane),false,name+" is not documented for target lane");
  assert.equal(a.isOffMetaPick(h),true,name+" is flagged off-meta");
  assert.ok(a.eligibleOwnedPool().some(x=>x.h.n===name),name+" enters eligible owned pool");
  assert.ok(a.recommendationPool().some(x=>x.h.n===name),name+" enters draft recommendations");
  assert.equal(a.draftLaneLabel(h),"OFF-META → "+lane);
  assert.equal(a.pickType(h,a.scoreBreakdown(h)).label,"Off-Meta · Experimental");
  assert.equal(a.confidenceInfo(h,a.scoreBreakdown(h)).level,"Low");
  assert.ok(["B","C"].includes(a.candidateTier(h)),name+" does not inherit an S/A primary-lane tier as a validated off-meta tier");
  const stats=a.candidateStats(h);
  assert.ok(stats[0]<=4&&stats[1]<=4&&stats[2]<=3,name+" receives conservative role-stat caps");
  const build=a.adaptiveBuild(h);
  assert.equal(build.items.length,6,name+" gets a complete fallback build");
  assert.notEqual(build.spell,"Smite",name+" non-Jungle off-meta lane does not inherit Jungle spell");
  assert.doesNotMatch(build.items[0],/Rapacious Bite|Runeblade|Giant's Grip/,name+" non-Jungle off-meta lane does not inherit Jungle starter gear");
  assert.match(build.source,/Experimental .*archetype fallback/i);
  assert.match(build.source,new RegExp(lane.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")));
  assert.ok(nativeLane!==lane);
 }
});

test("Off-Meta Mode is saved per account without changing the storage schema",()=>{
 a.state.offMetaLaneMode=true;
 a.snapshotWorkspace();
 assert.equal(a.state.accounts[0].workspace.offMetaLaneMode,true);
 assert.equal(a.DATA_SCHEMA_VERSION,162);
 assert.match(app,/state\.offMetaLaneMode=!!activeProfile\.workspace\.offMetaLaneMode/);
 assert.match(app,/state\.offMetaLaneMode=!!w\.offMetaLaneMode/);
 assert.match(app,/offMetaLaneMode:false/);
});

test("Samsung and desktop My Slot can browse the complete off-meta owned pool by native lane",()=>{
 assert.match(html,/id="offMetaLaneMode"/);
 assert.match(html,/Unlocks all owned heroes for your selected role/i);
 assert.match(app,/function openMyPickEntry\(\)/);
 assert.match(app,/function renderSlotMatches\(\)/);
 assert.match(app,/myPickMode=picker\.group==="myPick"/);
 assert.match(app,/if\(state\.offMetaLaneMode&&!state\.challengeMode\)\{/);
 assert.match(app,/list=list\.filter\(x=>x\.h\.lane===touchDraftLane\)/);
 assert.match(app,/touchDraftPage\*TOUCH_PAGE_SIZE/);
 assert.match(app,/function touchSelectHero\(name\)/);
 assert.match(sw,/solo-draft-v0230-canonical-profiles/);
 assert.match(sw,/app\.js\?v=0230-canonical-profiles/);
});
