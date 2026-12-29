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

test("Solo Queue recommendations render as compact two-line cards with #1 highlighted",()=>{
  assert.match(html,/#recommendationPanel\{scroll-margin-top:78px\}/);
  assert.ok(html.includes("html{scroll-padding-top:90px}"));
  assert.match(html,/\.rec-top-pick\{border-left:3px solid #6cb4ff/);
  assert.match(html,/id="recommendationPanel"/);
  assert.match(app,/class="rec rec-compact /);
  assert.match(app,/class="rec-summary-top"/);
  assert.match(app,/class="rec-rationale-line"/);
  assert.match(app,/class="rec-role-tier"/);
  assert.match(app,/class="rec-quick-traits"/);
});

test("the #1 card opens by default and multiple recommendation drawers remain independently openable",()=>{
  assert.match(app,/let expandedRecommendationNames=new Set\(\),recommendationExpansionInitialized=false/);
  assert.match(app,/if\(pool\.length&&!recommendationExpansionInitialized\)\{expandedRecommendationNames\.add\(pool\[0\]\.h\.n\);recommendationExpansionInitialized=true;\}/);
  assert.match(app,/data-rec-toggle=/);
  assert.match(app,/aria-expanded=/);
  assert.match(app,/expandedRecommendationNames\.add\(name\)/);
  assert.match(app,/expandedRecommendationNames\.delete\(name\)/);
  assert.match(app,/class="rec-details"/);
  assert.match(html,/\.rec-details\[hidden\]\{display:none!important\}/);
});

test("every top-five card contains the score breakdown and its own adaptive build, swaps, spell and Arcana",()=>{
  assert.match(app,/detailTags\(h,b\)\+safetyNotice\(h\)\+patchNotice\(h\)\+renderBuildPreview\(h\)/);
  assert.match(html,/\.rec-details \.breakdown/);
  assert.match(app,/Spell:.*Arcana:/);
  assert.doesNotMatch(app,/i<3\?renderBuildPreview\(h\)/);
});

test("each card has a one-click Pick action that saves My Slot and refreshes the visible draft summary",()=>{
  assert.ok(app.includes('function selectRecommendation(name,source="Solo Queue Recommendations")'));
  assert.match(app,/state\.myPick=h\.n;save\(\);renderDraftSummary\(\);renderTeamCompositionCards\(\);renderTouchDraftPanel\(\)/);
  assert.match(app,/data-rec-pick=/);
  assert.match(app,/\$\("recommendations"\)\.addEventListener\("click",e=>\{[\s\S]*data-rec-pick[\s\S]*data-rec-toggle/);
  assert.match(app,/setStatus\(displayName\(h\)\+" set as My Slot from "\+source\+"\."\)/);
});

test("Hero Power appears once as the numeric account badge, not again in rationale",()=>{
  assert.match(app,/formatPower\(b\.comfort\.current\).*Hero Power/);
  assert.match(app,/high account familiarity/);
  assert.doesNotMatch(app,/strong account comfort at/);
  assert.doesNotMatch(app,/account familiarity boost from/);
});

test("v0.18.6 version and service-worker cache are synchronized",()=>{
  assert.ok(html.includes("v0.18.9"));
  assert.match(html,/app\.js\?v=0231-versatile-role-assignment/);
  assert.match(sw,/solo-draft-v0231-versatile-role-assignment/);
  assert.match(sw,/app\.js\?v=0231-versatile-role-assignment/);
  assert.match(readme,/v0\.18\.6 — Compact controls and faster blind-pick actions/);
});
