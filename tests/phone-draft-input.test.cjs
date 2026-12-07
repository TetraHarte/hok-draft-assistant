const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");

test("tap-to-select is hidden by default and enabled by phone detection", () => {
  assert.match(html, /iPhone|iPod/i);
  assert.match(html, /Android/i);
  assert.match(html, /userAgentData\?\.mobile/);
  assert.match(html, /classList\.add\("phone-device"\)/);
  assert.match(html, /\.touch-draft-panel\{display:none;/);
  assert.match(html, /html\.phone-device \.touch-draft-panel\{display:block\}/);
  assert.match(app, /const PHONE_DEVICE = typeof document!=="undefined"/);
});

test("phone draft slots use tap selection while desktop slots use typed search", () => {
  assert.match(app, /if\(PHONE_DEVICE\)\{[\s\S]*renderTouchDraftPanel\(\);[\s\S]*return;/);
  assert.match(app, /desktopPickerGroup=group;desktopPickerIndex=index/);
  assert.match(app, /desktopHeroPicker"\)\?\.scrollIntoView/);
  assert.match(app, /function renderSlotMatches\(\)/);
  assert.match(app, /data-slot-hero/);
});

test("desktop retains a typed My Pick control including owned-roster off-meta search", () => {
  assert.match(app, /function openMyPickEntry\(\)/);
  assert.match(app, /id="editMyPick"/);
  assert.match(app, /picker\.group==="myPick"/);
  assert.match(app, /acct\(\)\.owned\.includes\(h\.n\)/);
  assert.match(app, /state\.offMetaLaneMode/);
});

test("desktop restores the always-visible Hero Picker without requiring a slot click", () => {
  assert.match(html, /id="desktopHeroPicker"/);
  assert.match(html, /id="heroSearch" type="search"/);
  assert.match(html, /id="modeButtons"/);
  assert.match(html, /id="pickerLaneFilters"/);
  assert.match(html, /id="pickerOwnedToggle"/);
  assert.match(html, /html:not\(\.phone-device\) \.desktop-hero-picker\{display:block!important\}/);
  assert.match(html, /\.desktop-hero-picker\{display:none!important\}/);
  assert.match(app, /function renderDesktopHeroPicker\(\)/);
  assert.match(app, /function renderDesktopPickerList\(\)/);
  assert.match(app, /function selectDesktopHero\(name\)/);
  assert.match(app, /desktopPickerIndex=firstEmptyDesktopSlot\(group\)/);
});

test("desktop group selection supports allies, enemies, bans and owned My Slot", () => {
  assert.match(app, /const groups=isBlindRank\(\)\?\["allies","myPick"\]:\["allies","enemies","bans","myPick"\]/);
  assert.match(app, /if\(myPickMode&&!owned\.has\(h\.n\)\)return false/);
  assert.match(app, /if\(myPickMode&&!\(heroPlaysLane\(h,state\.role\)\|\|state\.offMetaLaneMode\)\)return false/);
  assert.match(app, /data-desktop-mode/);
  assert.match(app, /data-desktop-hero/);
});
