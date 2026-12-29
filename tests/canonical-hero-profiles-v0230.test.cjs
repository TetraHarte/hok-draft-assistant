"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");

const profiles=require("../hero-profiles.js");
require("../draft-safety.js");
const safety=globalThis.HOKDraftSafety;
const root=path.resolve(__dirname,"..");
const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const sw=fs.readFileSync(path.join(root,"sw.js"),"utf8");
const match=app.match(/const HEROES=(\[.*?\]);/s);
assert.ok(match,"The canonical app hero catalogue must remain parseable");
const heroes=JSON.parse(match[1]);
profiles.initialize(heroes);

test("the canonical profile catalogue covers every hero without changing account storage",()=>{
 const audit=profiles.audit(heroes);
 assert.equal(audit.heroCount,121);
 assert.equal(audit.profiled,121);
 assert.deepEqual(audit.missing,[]);
 assert.equal(profiles.VERSION,"1.0.0");
 assert.match(app,/const DATA_SCHEMA_VERSION=162;/);
 assert.match(app,/const STORAGE="hokDraftAssistantV01";/);
});

test("frontline anchors, secondary bruisers and non-frontline supports are distinct",()=>{
 const zhang=profiles.get("Zhang Fei");
 const dun=profiles.get("Dun");
 const annette=profiles.get("Annette");
 const allain=profiles.get("Allain");
 assert.equal(zhang.frontlineClass,"anchor");
 assert.equal(dun.frontlineClass,"anchor");
 assert.equal(zhang.frontlineAnchor,true);
 assert.equal(annette.frontlineClass,"none");
 assert.equal(annette.frontlineAnchor,false);
 assert.equal(annette.secondaryFrontline,false);
 assert.ok(annette.peel);
 assert.ok(annette.disengage);
 assert.ok(annette.shield);
 assert.ok(!annette.traits.includes("frontline"));
 assert.equal(allain.frontlineClass,"secondary");
 assert.equal(allain.secondaryFrontline,true);
 assert.equal(allain.frontlineAnchor,false);
 assert.ok(allain.traits.includes("frontline"),"Secondary frontline compatibility trait remains available to legacy composition consumers");
});

test("aliases resolve to the same canonical hero profile",()=>{
 assert.equal(profiles.get("Princess Zhen").name,"Lady Zhen");
 assert.equal(profiles.get("Lanling").name,"Gao Changgong");
 assert.equal(profiles.get("Flowborn Tank").name,"Flowborn (Tank)");
});

test("Roam safety requires a true anchor and does not treat Annette or Allain as one",()=>{
 const allies=[
  {name:"Allain",lane:"Clash Lane",lanes:["Clash Lane"],archetype:"Berserker",traits:profiles.traits("Allain")},
  {name:"Musashi",lane:"Jungle",lanes:["Jungle"],archetype:"Assassin Fighter",traits:["assassin","damage","mobility"]},
  {name:"Angela",lane:"Mid Lane",lanes:["Mid Lane"],archetype:"Artillery Mage",traits:["damage","poke","waveclear"]},
  {name:"Lady Sun",lane:"Farm Lane",lanes:["Farm Lane"],archetype:"Artillery Marksman",traits:["damage","dps","objective"]}
 ];
 const annette=safety.safety({name:"Annette",archetype:"Defensive Support",traits:profiles.traits("Annette")},allies,[],{blind:true});
 const zhang=safety.safety({name:"Zhang Fei",archetype:"Defensive Support",traits:profiles.traits("Zhang Fei")},allies,[],{blind:true});
 assert.notEqual(annette.status,"frontline");
 assert.equal(annette.status,"rejected");
 assert.equal(annette.anchor,0);
 assert.equal(annette.secondary,1);
 assert.match(annette.reasons.join(" "),/frontline anchor/i);
 assert.equal(zhang.status,"frontline");
});

test("Team Composition Detector reports anchor and secondary frontline counts separately",()=>{
 const detector=require("../compDetector.js");
 detector.initialize(heroes);
 const bruisers=detector.evaluateTeamComposition(["Allain","Biron","Annette"]);
 assert.equal(bruisers.frontlineAnchors,0);
 assert.equal(bruisers.secondaryFrontlineCount,2);
 assert.ok(bruisers.warnings.some(w=>w.key==="no-frontline"));
 const tanks=detector.evaluateTeamComposition(["Zhang Fei","Allain","Annette"]);
 assert.equal(tanks.frontlineAnchors,1);
 assert.equal(tanks.secondaryFrontlineCount,1);
 assert.ok(!tanks.warnings.some(w=>w.key==="no-frontline"));
});

test("the profile module loads globally before safety, composition, and app modules",()=>{
 const profileAt=html.indexOf('hero-profiles.js?v=0230-canonical-profiles');
 assert.ok(profileAt>=0);
 assert.ok(profileAt<html.indexOf('draft-safety.js?v=0230-canonical-profiles'));
 assert.ok(profileAt<html.indexOf('compDetector.js?v=0230-canonical-profiles'));
 assert.ok(profileAt<html.indexOf('app.js?v=0231-versatile-role-assignment'));
 assert.match(sw,/hero-profiles\.js\?v=0230-canonical-profiles/);
 assert.match(sw,/solo-draft-v0231-versatile-role-assignment/);
 assert.match(app,/function heroProfile\(h\)/);
 assert.doesNotMatch(app,/const TYPE_TRAITS=/);
});
console.log("Canonical Hero Profiles v0.23.0 regression suite passed ("+heroes.length+" heroes).");
