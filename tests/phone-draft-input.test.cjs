const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");

test("tap-to-select is hidden by default and enabled by phone detection", () => {
  assert.match(html, /iPhone\\|iPod/i);
  assert.match(html, /Android/i);
  assert.match(html, /userAgentData\\?\\.mobile/);
  assert.match(html, /classList\\.add\\("phone-device"\\)/);
  assert.match(html, /\\.touch-draft-panel\\{display:none;/);
  assert.match(html, /html\\.phone-device \\.touch-draft-panel\\{display:block\\}/);
  assert.match(app, /const PHONE_DEVICE = document\\.documentElement\\.classList\\.contains\\("phone-device"\\)/);
});

test("phone draft slots use tap selection while desktop slots use typed search", () => {
  assert.match(app, /if\\(PHONE_DEVICE\\)\\{[\\s\\S]*renderTouchDraftPanel\\(\\);[\\s\\S]*return;/);
  assert.match(app, /slotEntryPanel"\\)\\.classList\\.remove\\("hidden"\\)/);
  assert.match(app, /function renderSlotMatches\\(\\)/);
  assert.match(app, /data-slot-hero/);
});

test("desktop retains a typed My Pick control including owned-roster off-meta search", () => {
  assert.match(app, /function openMyPickEntry\\(\\)/);
  assert.match(app, /id="editMyPick"/);
  assert.match(app, /picker\\.group==="myPick"/);
  assert.match(app, /acct\\(\\)\\.owned\\.includes\\(h\\.n\\)/);
  assert.match(app, /state\\.offMetaLaneMode/);
});
