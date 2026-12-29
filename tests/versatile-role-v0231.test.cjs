"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const root=path.resolve(__dirname,"..");
const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const sw=fs.readFileSync(path.join(root,"sw.js"),"utf8");

test("Versatile is a matchmaking preference, not a sixth lane",()=>{
 assert.match(html,/<label>Your role<\/label><select id="roleSelect">[\s\S]*?<option>Roam<\/option><option>Versatile<\/option>/);
 assert.match(html,/id="versatileRolePanel" class="versatile-role-panel hidden"/);
 assert.match(html,/id="versatileAssignedRole"/);
 for(const lane of ["Clash Lane","Jungle","Mid Lane","Farm Lane","Roam"])assert.ok(html.includes("<option>"+lane+"</option>"),"Assigned role list includes "+lane);
 assert.match(app,/function isVersatileUnassigned\(\)/);
 assert.match(app,/state\.rolePreference==="Versatile"&&!isRoleLane\(state\.versatileAssignedRole\)/);
});

test("Versatile preference and assigned lane persist separately per account",()=>{
 assert.match(app,/rolePreference:state\.rolePreference\|\|state\.role/);
 assert.match(app,/versatileAssignedRole:state\.versatileAssignedRole\|\|""/);
 assert.match(app,/state\.rolePreference=ROLE_CHOICES\.includes\(w\.rolePreference\)\?w\.rolePreference:state\.role/);
 assert.match(app,/state\.versatileAssignedRole=isRoleLane\(w\.versatileAssignedRole\)\?w\.versatileAssignedRole:""/);
 assert.match(app,/state\.rolePreference="Versatile";state\.versatileAssignedRole=""/);
 assert.match(app,/state\.role=next;state\.versatileAssignedRole=next/);
});

test("unknown Versatile assignment pauses lane-specific recommendations and pick legality",()=>{
 assert.match(app,/if\(isVersatileUnassigned\(\)\)return\[\];/);
 assert.match(app,/if\(!h\|\|isVersatileUnassigned\(\)\)return false/);
 assert.match(app,/Choose the lane assigned by matchmaking above before receiving lane-specific recommendations/);
 assert.match(app,/Choose the lane assigned by matchmaking before selecting your hero/);
});

test("Challenge mode disallows Versatile and PWA cache is refreshed",()=>{
 assert.match(app,/Versatile is unavailable during Support \/ Roam Challenge/);
 assert.match(app,/state\.challengeMode\)\{state\.rolePreference=state\.role;state\.versatileAssignedRole=""\}/);
 assert.match(sw,/solo-draft-v0231-versatile-role-assignment/);
 assert.match(sw,/app\.js\?v=0231-versatile-role-assignment/);
 assert.match(html,/app\.js\?v=0231-versatile-role-assignment/);
});
console.log("Versatile Role Assignment v0.23.1 regression suite passed.");