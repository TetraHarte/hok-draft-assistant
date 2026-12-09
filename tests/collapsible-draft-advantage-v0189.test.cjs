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

test("Draft advantage is a full-width 42px disclosure bar",()=>{
 assert.match(app,/data-draft-advantage-toggle/);
 assert.ok(app.includes("aria-expanded=\"'+isDraftAdvantageOpen+'\"></button>")===false);
 assert.ok(app.includes("aria-expanded=\"'+isDraftAdvantageOpen+\""));
 assert.ok(app.includes('aria-controls="draftAdvantageContent"'));
 assert.ok(app.includes('isDraftAdvantageOpen?"▾":"▸"'));
 assert.match(html,/\.di-adv-toggle\{[^}]*height:42px;min-height:42px/);
 assert.match(html,/\.di-adv-toggle\{[^}]*width:100%/);
});

test("Draft advantage defaults closed in Blind Pick and when there are no enemy picks",()=>{
 assert.ok(app.includes('const advantageMode=isBlindRank()?"blind":enemyNames.length?"enemies":"empty"'));
 assert.ok(app.includes('isDraftAdvantageOpen=advantageMode==="enemies"'));
 assert.ok(app.includes('const advantageBadge=isBlindRank()?"Enemy hidden"'));
 assert.ok(app.includes('"No enemy picks"'));
});

test("Draft advantage uses a dynamic pill for counters, flex options or enemy picks",()=>{
 assert.match(app,/counter\.length\?\(counter\.length\+" counter"/);
 assert.match(app,/flexNames\.length\?\(flexNames\.length\+" flex"/);
 assert.match(app,/enemyNames\.length\?\(enemyNames\.length\+" enemy pick"/);
});

test("Clicking the top bar toggles only Draft advantage content",()=>{
 assert.ok(app.includes('if(advantage){isDraftAdvantageOpen=!isDraftAdvantageOpen;renderDraftIntelligence();return}'));
 assert.ok(app.includes('id="draftAdvantageContent"'+(isDraftAdvantageOpen?"":" hidden"))===false);
 assert.ok(html.includes('.di-adv-content[hidden]{display:none!important}'));
 const map=app.indexOf('class="di-map"');
 const content=app.indexOf('id="draftAdvantageContent"');
 const macro=app.indexOf('class="di-warning"');
 assert.ok(map>=0&&map<content);
 assert.ok(content>=0&&content<macro);
});

test("The map and Macro / Roam note remain outside the collapsible content",()=>{
 const content=app.indexOf('id="draftAdvantageContent"');
 const macro=app.indexOf('class="di-warning"');
 assert.ok(content>=0&&content<macro);
 assert.match(app,/class="di-warning"><strong>Macro \/ Roam note<\/strong>/);
});

test("v0.18.9 PWA app and service-worker assets are synchronized",()=>{
 assert.match(html,/v0\.18\.9/);
 assert.match(html,/app\.js\?v=0189-collapsible-draft-advantage/);
 assert.match(sw,/solo-draft-v0189-collapsible-draft-advantage/);
 assert.match(sw,/app\.js\?v=0189-collapsible-draft-advantage/);
 assert.match(readme,/v0\.18\.9 — Collapsible Draft advantage/);
});
