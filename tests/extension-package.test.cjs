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
const background = fs.readFileSync(path.join(dir, "background.js"), "utf8");

test("extension manifest identifies the v0.17.6 release", () => {
  assert.equal(manifest.manifest_version, 3);
  assert.equal(manifest.name, "HoK Solo Draft Assistant");
  assert.equal(manifest.version, "0.17.6");
  assert.deepEqual([...manifest.permissions].sort(), ["downloads", "storage", "tabs"]);
  assert.equal(manifest.background.service_worker, "background.js");
  assert.match(manifest.description, /120-hero/);
});

test("web and extension pages show v0.17.6 and the 120-hero roster count", () => {
  assert.match(html, /HoK Solo Draft Assistant v0\.17\.6/);
  assert.match(html, /v0\.17\.6 • Chrome Extension • 120-hero multi-lane roster/);
  assert.match(html, /app\.js\?v=0176-dunshan/);
  assert.match(html, /id="ownedCount"><\/span> \/ 120/);
  assert.match(webHtml, /v0\.17\.6 • Desktop web \+ iPhone PWA/);
  assert.match(webHtml, /id="ownedCount"><\/span> \/ 120/);
  assert.doesNotMatch(html, /game-switch\.js|game-switch\.css|manifest\.webmanifest/);
  assert.doesNotMatch(html, /v0\.17\.5|v0\.16\.2/);
});

test("web and extension engines are synchronized and preserve the Camp bridge", () => {
  assert.equal(app, webApp, "the extension app must be copied from the canonical web app");
  assert.match(app, /v0\.17\.6 ready/);
  assert.match(app, /function extensionAvailable\(\)/);
  assert.match(app, /hokPendingCampPayload/);
  assert.match(app, /42 multi-lane heroes configured/);
  assert.match(background, /chrome\.action\.onClicked/);
  assert.match(background, /chrome\.tabs\.create/);
});

test("the 120-hero roster includes Dunshan as a Roam defensive support", () => {
  const readRoster = (source) => {
    const match = source.match(/const HEROES=(\[[\s\S]*?\]);\s*const META_SNAPSHOT/);
    assert.ok(match, "hero roster data must be present");
    return JSON.parse(match[1]);
  };

  const extensionRoster = readRoster(app);
  const webRoster = readRoster(webApp);
  assert.equal(extensionRoster.length, 120);
  assert.deepEqual(extensionRoster, webRoster);
  assert.deepEqual(extensionRoster.find((hero) => hero.n === "Dunshan"), {
    n: "Dunshan",
    lane: "Roam",
    tier: "S",
    archetype: "Vanguard Tank",
    aliases: ["Shield Eternal", "盾山"]
  });
});

test("every local extension asset referenced by app.html exists", () => {
  const refs = [...html.matchAll(/(?:src|href)=["'](\.[^"'?#]+)(?:\?[^"']*)?["']/g)].map((m) => m[1]);
  for (const ref of refs) {
    assert.ok(fs.existsSync(path.join(dir, ref.replace(/^\.\//, ""))), "missing local asset: " + ref);
  }
});
