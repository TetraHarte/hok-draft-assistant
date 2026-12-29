"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");

const root=path.resolve(__dirname,"..");
const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
const safety=fs.readFileSync(path.join(root,"draft-safety.js"),"utf8");
const profiles=fs.readFileSync(path.join(root,"hero-profiles.js"),"utf8");
const profiles=fs.readFileSync(path.join(root,"hero-profiles.js"),"utf8");
const comp=fs.readFileSync(path.join(root,"compDetector.js"),"utf8");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const sw=fs.readFileSync(path.join(root,"sw.js"),"utf8");
const readme=fs.readFileSync(path.join(root,"README.md"),"utf8");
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
vm.runInContext(comp,context);
vm.runInContext(safety,context);
vm.runInContext(app.slice(0,bootstrap)+
 "\nglobalThis.testApi={HEROES,state,hero,campNameToLocal,heroPlaysLane,searchable,genericBuild,quickPool,scoreBreakdown};",context);
const api=context.testApi;
const da=api.hero("Da Qiao");
const meowsen=api.hero("Meowsen");

test("the 121-hero catalogue remains unique and includes Da Qiao plus Meowsen",()=>{
 assert.equal(api.HEROES.length,121);
 assert.equal(new Set(api.HEROES.map(h=>h.n)).size,121);
 assert.ok(da);
 assert.ok(meowsen);
});
test("Da Qiao resolves common alternate spellings without creating a duplicate",()=>{
 for(const alias of ["Da Qiao","Diao Qiao","DiaoQiao","大乔","diao qiao"]){
  assert.equal(api.hero(alias)?.n,"Da Qiao",alias);
  assert.equal(api.campNameToLocal(alias),"Da Qiao",alias);
  assert.ok(api.searchable(da).toLowerCase().includes(alias.toLowerCase())||alias==="Da Qiao");
 }
 assert.equal(da.lane,"Roam");
 assert.deepEqual(Array.from(da.secondaryLanes),["Mid Lane"]);
});
test("Meowsen resolves CatBoom, Katboom and his Chinese-server name",()=>{
 for(const alias of ["Meowsen","CatBoom","Catboom","Katboom","Shen Mengxi","沈梦溪"]){
  assert.equal(api.hero(alias)?.n,"Meowsen",alias);
  assert.equal(api.campNameToLocal(alias),"Meowsen",alias);
  assert.ok(api.searchable(meowsen).toLowerCase().includes(alias.toLowerCase())||alias==="Meowsen");
 }
 assert.equal(meowsen.lane,"Mid Lane");
 assert.equal(meowsen.archetype,"Artillery Mage");
 assert.equal(meowsen.tier,"B");
 assert.deepEqual(Array.from(meowsen.secondaryLanes||[]),[]);
});
test("Meowsen is draft-eligible in Mid Lane, not Roam, with a complete fallback mage build",()=>{
 api.state.accounts[0].owned=["Meowsen"];
 api.state.role="Mid Lane";
 api.state.rank="Platinum";
 assert.equal(api.heroPlaysLane(meowsen,"Mid Lane"),true);
 assert.equal(api.heroPlaysLane(meowsen,"Roam"),false);
 assert.ok(api.quickPool().some(x=>x.h.n==="Meowsen"));
 assert.ok(Number.isFinite(api.scoreBreakdown(meowsen).total));
 const build=api.genericBuild(meowsen);
 assert.equal(build.items.length,6);
 assert.equal(new Set(build.items).size,6);
 assert.equal(build.source,"Archetype fallback");
 api.state.role="Roam";
 assert.equal(api.quickPool().some(x=>x.h.n==="Meowsen"),false);
});
test("Da Qiao and Meowsen receive Team Composition Detector profiles",()=>{
 const profiles=context.window.HOKCompDetector.getProfiles();
 assert.ok(profiles["Da Qiao"]);
 assert.ok(profiles["Meowsen"]);
 assert.equal(profiles["Da Qiao"].source,"archetype estimate");
 assert.equal(profiles["Meowsen"].source,"archetype estimate");
 const result=context.window.HOKCompDetector.evaluateTeamComposition(["Da Qiao","Meowsen"]);
 assert.deepEqual(Array.from(result.unknown),[]);
});
test("v0.19.2 app, README and offline PWA shell are synchronized",()=>{
 assert.ok(html.includes("v0.23.0 • Canonical Hero Profiles"));
 assert.match(html,/app\.js\?v=0230-canonical-profiles/);
 assert.match(sw,/solo-draft-v0230-canonical-profiles/);
 assert.match(sw,/app\.js\?v=0230-canonical-profiles/);
 assert.match(readme,/v0\.19\.2 — Da Qiao aliases and Meowsen roster/);
});
