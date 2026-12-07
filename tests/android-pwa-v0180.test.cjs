const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.webmanifest"), "utf8"));
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
const guide = fs.readFileSync(path.join(root, "ANDROID_INSTALL.md"), "utf8");

test("PWA manifest is named for HoK Draft and remains standalone-installable", () => {
  assert.equal(manifest.name, "HoK Solo Draft Assistant");
  assert.equal(manifest.short_name, "HoK Draft");
  assert.equal(manifest.display, "standalone");
  assert.equal(manifest.id, "./index.html");
  assert.equal(manifest.start_url, "./index.html?source=pwa");
  assert.equal(manifest.scope, "./");
  assert.equal(manifest.prefer_related_applications, false);
  assert.ok(manifest.icons.some((icon) => icon.sizes === "192x192" && icon.purpose.includes("maskable")));
  assert.ok(manifest.icons.some((icon) => icon.sizes === "512x512" && icon.purpose.includes("maskable")));
});

test("mobile shell identifies Android, Samsung Internet and Chrome and offers a native install prompt", () => {
  assert.match(html, /Android &amp; iPhone PWA/);
  assert.match(html, /Mobile App Readiness/);
  assert.match(html, /v0\.18\.5 • Desktop search refinements \+ phone Tap-to-Select/);
  assert.match(html, /id="installPwaButton"/);
  assert.match(html, /Android \/ iPhone install/);
  assert.match(app, /function isAndroidLike\(\)/);
  assert.match(app, /function mobileBrowserName\(\)/);
  assert.match(app, /SamsungBrowser/);
  assert.match(app, /Chrome for Android/);
  assert.match(app, /beforeinstallprompt/);
  assert.match(app, /appinstalled/);
  assert.match(app, /promptPwaInstall/);
  assert.match(app, /if\(android\|\|ios\)root\.style\.display="block"/);
});

test("Android PWA keeps offline support and documents safe account backup migration", () => {
  assert.match(sw, /solo-draft-v0185-recommendation-cards/);
  assert.match(sw, /manifest\.webmanifest/);
  assert.match(sw, /draft-safety\.js\?v=0180-dunshan/);
  assert.match(sw, /app\.js\?v=0185-recommendation-cards/);
  assert.match(readme, /Android \/ Samsung Galaxy PWA/);
  assert.match(guide, /Accounts → Data Safety → Export Backup/);
  assert.match(guide, /Validate & Restore/);
  assert.match(guide, /Samsung Internet/);
  assert.match(guide, /Chrome for Android/);
  assert.match(guide, /not a separate APK/);
});
