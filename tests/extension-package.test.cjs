const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..", "..");
const dir = path.join(root, "chrome-extension-v0161");
const manifest = JSON.parse(fs.readFileSync(path.join(dir, "manifest.json"), "utf8"));
const html = fs.readFileSync(path.join(dir, "app.html"), "utf8");
const app = fs.readFileSync(path.join(dir, "app.js"), "utf8");
const background = fs.readFileSync(path.join(dir, "background.js"), "utf8");

test("extension manifest identifies the published v0.17.5 release", () => {
  assert.equal(manifest.manifest_version, 3);
  assert.equal(manifest.name, "HoK Solo Draft Assistant");
  assert.equal(manifest.version, "0.17.5");
  assert.deepEqual([...manifest.permissions].sort(), ["downloads", "storage", "tabs"]);
  assert.equal(manifest.background.service_worker, "background.js");
});

test("extension page references local app assets and shows v0.17.5", () => {
  assert.match(html, /HoK Solo Draft Assistant v0\.17\.5/);
  assert.match(html, /v0\.17\.5 • Chrome Extension/);
  assert.match(html, /app\.js\?v=0175-flex-lanes/);
  assert.doesNotMatch(html, /game-switch\.js|game-switch\.css|manifest\.webmanifest/);
  assert.doesNotMatch(html, /v0\.16\.2/);
});

test("current HoK engine and extension bridge are present", () => {
  assert.match(app, /v0\.17\.5 ready/);
  assert.match(app, /function extensionAvailable\(\)/);
  assert.match(app, /hokPendingCampPayload/);
  assert.match(app, /42 multi-lane heroes configured/);
  assert.match(background, /chrome\.action\.onClicked/);
  assert.match(background, /chrome\.tabs\.create/);
});

test("every local extension asset referenced by app.html exists", () => {
  const refs = [...html.matchAll(/(?:src|href)=["'](\.[^"'?#]+)(?:\?[^"']*)?["']/g)].map(m => m[1]);
  for (const ref of refs) {
    assert.ok(fs.existsSync(path.join(dir, ref.replace(/^\.\//, ""))), `missing local asset: ${ref}`);
  }
});
