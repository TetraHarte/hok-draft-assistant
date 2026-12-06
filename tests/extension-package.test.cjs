"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const dir = path.join(root, "chrome-extension-v0161");
const manifest = JSON.parse(fs.readFileSync(path.join(dir, "manifest.json"), "utf8"));
const html = fs.readFileSync(path.join(dir, "app.html"), "utf8");
const webHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");
const app = fs.readFileSync(path.join(dir, "app.js"), "utf8");
const webApp = fs.readFileSync(path.join(root, "app.js"), "utf8");
const safety = fs.readFileSync(path.join(dir, "draft-safety.js"), "utf8");
const webSafety = fs.readFileSync(path.join(root, "draft-safety.js"), "utf8");
const background = fs.readFileSync(path.join(dir, "background.js"), "utf8");

test("extension manifest is the v0.18.1 Manifest V3 build with unchanged permissions", () => {
  assert.equal(manifest.manifest_version, 3);
  assert.equal(manifest.name, "HoK Solo Draft Assistant");
  assert.equal(manifest.version, "0.18.1");
  assert.deepEqual([...manifest.permissions].sort(), ["downloads", "storage", "tabs"]);
  assert.equal(manifest.background.service_worker, "background.js");
  assert.match(manifest.description, /off-meta lane mode/i);
});

test("extension shell contains current v0.18.1 Draft controls and does not load PWA or MLBB assets", () => {
  assert.match(html, /HoK Solo Draft Assistant v0\.18\.1 — Chrome Extension/);
  assert.match(html, /v0\.18\.1 • Chrome Extension/);
  assert.match(html, /id="offMetaLaneMode"/);
  assert.match(html, /id="touchDraftPanel"/);
  assert.match(html, /id="touchDraftCards"/);
  assert.match(html, /id="heroExplorer"/);
  assert.match(html, /draft-safety\.js\?v=0180-dunshan/);
  assert.match(html, /app\.js\?v=0181-offmeta/);
  assert.doesNotMatch(html, /manifest\.webmanifest|game-switch\.js|game-switch\.css|v0\.17\.6/);
  assert.match(webHtml, /id="offMetaLaneMode"/);
  assert.match(webHtml, /id="touchDraftPanel"/);
});

test("extension app engine and draft-safety module exactly match the canonical web app", () => {
  assert.equal(app, webApp, "extension app.js must be copied from the canonical app.js");
  assert.equal(safety, webSafety, "extension draft-safety.js must match the canonical safety module");
  assert.match(app, /v0\.18\.1 off-meta lane preview/);
  assert.match(app, /offMetaLaneMode/);
  assert.match(app, /touchDraftPanel/);
  assert.match(background, /chrome\.action\.onClicked/);
  assert.match(background, /chrome\.tabs\.create/);
});

test("extension ships the complete 120-hero roster including Dunshan", () => {
  const match = app.match(/const HEROES=(\[[\s\S]*?\]);\s*const META_SNAPSHOT/);
  assert.ok(match, "canonical hero roster must be available");
  const roster = JSON.parse(match[1]);
  assert.equal(roster.length, 120);
  assert.deepEqual(roster.find((hero) => hero.n === "Dunshan"), {
    n: "Dunshan",
    lane: "Roam",
    tier: "S",
    archetype: "Vanguard Tank",
    aliases: ["Shield Eternal", "盾山"]
  });
});

test("extension includes every local script or asset referenced by app.html", () => {
  const refs = [...html.matchAll(/(?:src|href)=[\"'](\.[^\"'?#]+)(?:\?[^\\"']*)?[\"']/g)].map((m) => m[1]);
  for (const ref of refs) {
    assert.ok(fs.existsSync(path.join(dir, ref.replace(/^\.\//, ""))), "missing local asset: " + ref);
  }
  assert.doesNotMatch(html, /href=["']\.\/icons\//);
});
