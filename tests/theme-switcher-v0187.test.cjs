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

test("the top navigation has a compact, accessible Device / Light / Dark segmented switch",()=>{
  assert.match(html,/<div class="theme-switch" id="themeSwitch" role="group" aria-label="Color theme">/);
  for(const mode of ["device","light","dark"])assert.match(html,new RegExp('data-theme-choice="'+mode+'"'));
  assert.match(html,/theme-choice-label">Device/);
  assert.match(html,/theme-choice-label">Light/);
  assert.match(html,/theme-choice-label">Dark/);
  assert.match(html,/Follow device appearance/);
  assert.match(html,/Use light theme/);
  assert.match(html,/Use dark theme/);
  assert.match(html,/viewBox="0 0 24 24"/);
});

test("Device is the default and the early bootstrap applies the OS theme before CSS paints",()=>{
  const boot=html.indexOf("hokDraftThemeMode");
  assert.ok(boot>0&&boot<html.indexOf("<style>"));
  assert.match(html,/let mode="device"/);
  assert.match(html,/window\.matchMedia\("\(prefers-color-scheme: dark\)"\)/);
  assert.match(html,/media\.matches\?"dark":"light"/);
  assert.match(html,/root\.dataset\.theme=theme/);
  assert.match(html,/root\.dataset\.themeMode=mode/);
  assert.match(html,/meta\.content=theme==="light"\?"#f1f5f9":"#08101d"/);
});

test("Device follows OS appearance changes live, with a compatibility fallback for older browsers",()=>{
  assert.match(html,/const onChange=\(\)=>\{if\(mode==="device"\)apply\(\)\}/);
  assert.match(html,/media\.addEventListener\("change",onChange\)/);
  assert.match(html,/media\.addListener\(onChange\)/);
  assert.match(html,/window\.hokThemeManager=\{get mode\(\)\{return mode\},setMode,apply,media\}/);
});

test("Light and Dark overrides persist independently of account and draft data",()=>{
  assert.match(html,/localStorage\.getItem\(KEY\)/);
  assert.match(html,/localStorage\.setItem\(KEY,mode\)/);
  assert.match(html,/const KEY="hokDraftThemeMode"/);
  assert.match(app,/const STORAGE="hokDraftAssistantV01"/);
  assert.doesNotMatch(app,/hokDraftThemeMode/);
  assert.match(html,/content="light dark"/);
});

test("the app updates the selected segmented pill and accepts all three theme choices",()=>{
  assert.match(app,/function renderThemeSwitcher\(\)/);
  assert.match(app,/button\.classList\.toggle\("selected",selected\)/);
  assert.match(app,/button\.setAttribute\("aria-pressed",String\(selected\)\)/);
  assert.match(app,/\$\("themeSwitch"\)\.addEventListener\("click"/);
  assert.match(app,/window\.hokThemeManager\?\.setMode\(mode\)/);
  assert.match(app,/renderThemeSwitcher\(\);/);
  assert.match(app,/mode==="device"\?"Theme follows your device appearance\."/);
});

test("the night palette uses the requested midnight canvas, slate cards, blue selection and emerald score tokens",()=>{
  assert.match(html,/:root\{--bg:#08101d;--panel:#0d1829;--line:#1e2d45;--text:#e6edf7/);
  assert.match(html,/--accent:#6cb4ff;--good:#34d399/);
  assert.match(html,/html\[data-theme="dark"\] body\{background:#08101d;color:#e6edf7\}/);
});

test("the daylight palette uses slate canvas, white cards, ink text, royal blue and forest emerald",()=>{
  assert.match(html,/html\[data-theme="light"\]\{[\s\S]*?--bg:#f1f5f9;--panel:#ffffff;--line:#cbd5e1;--text:#0f172a/);
  assert.match(html,/--accent:#1d4ed8;--good:#047857/);
  assert.match(html,/html\[data-theme="light"\] \.panel,[\s\S]*?background:#fff;border-color:#cbd5e1;color:#0f172a/);
  assert.match(html,/html\[data-theme="light"\] \.score,[\s\S]*?color:#047857/);
  assert.match(html,/html\[data-theme="light"\] select,[\s\S]*?background:#fff!important;color:#0f172a!important/);
});

test("theme switcher stays compact on phones and keeps visible icon hit targets",()=>{
  assert.match(html,/@media\(max-width:600px\)\{\.theme-choice-label\{display:none\}/);
  assert.match(html,/\.theme-choice svg\{width:15px;height:15px\}/);
  assert.match(html,/\.theme-choice:focus-visible/);
});

test("the PWA cache, app asset and changelog are synchronized to v0.18.9",()=>{
  assert.match(html,/v0\.18\.7/);
  assert.match(html,/app\.js\?v=0189-collapsible-draft-advantage/);
  assert.match(sw,/solo-draft-v0189-collapsible-draft-advantage/);
  assert.match(sw,/app\.js\?v=0189-collapsible-draft-advantage/);
  assert.match(readme,/v0\.18\.7 — Device, Light and Dark themes/);
});
