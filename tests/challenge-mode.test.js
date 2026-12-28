"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const classesApi = require("../hero-classes.js");
const challenge = require("../challenge-mode.js");

const app = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
const match = app.match(/const HEROES=(\[.*?\]);/s);
assert.ok(match, "HEROES catalogue must remain parseable JSON");
const heroes = JSON.parse(match[1]);
const byName = new Map(heroes.map(hero => [hero.n, hero]));
const hero = name => {
  const found = byName.get(name) || heroes.find(entry => (entry.aliases || []).some(alias => alias.toLowerCase() === name.toLowerCase()));
  assert.ok(found, "Expected hero exists: " + name);
  return found;
};

const metadata = classesApi.apply(heroes);
assert.equal(metadata.assigned, heroes.length);
assert.deepEqual(metadata.missing, []);
assert.equal(heroes.length, 121);
assert.ok(hero("Princess Zhen"), "Princess Zhen alias resolves to Lady Zhen");
assert.ok(hero("Lanling"), "Lanling alias resolves to Gao Changgong");
for (const entry of heroes) {
  assert.ok(Array.isArray(entry.classes) && entry.classes.length > 0, "Missing classes: " + entry.n);
  assert.ok(entry.classes.length <= 3, "Unexpected class depth: " + entry.n);
}

for (const name of [
  "Donghuang", "Dunshan", "Liu Shan", "Zhang Fei", "Zhuangzi",
  "Da Qiao", "Annette", "Dolia", "Dyadia", "Kui", "Sakeer", "Sun Bin",
  "Cai Yan", "Yaria", "Guiguzi", "Ming", "Flowborn (Roamer)"
]) assert.equal(challenge.isHeroLegalForChallenge(hero(name), "Roam"), true, name + " should be Roam-legal");

for (const name of ["Liang", "Mozi", "Shi", "Yuhuan"]) {
  assert.equal(challenge.isHeroLegalForChallenge(hero(name), "Roam"), true, name + " should be a Mage/Roam pick");
}
for (const name of ["Da Qiao", "Annette", "Dolia", "Sakeer", "Sun Bin", "Shi", "Liang", "Mozi", "Yuhuan", "Dyadia"]) {
  assert.equal(challenge.isHeroLegalForChallenge(hero(name), "Mid Lane"), true, name + " should be on the Mid shortlist");
}
for (const name of ["Lapulapu", "Arthur", "Ata", "Lian Po", "Xiang Yu", "Bai Qi", "Dharma", "Guan Yu", "Flowborn (Tank)"]) {
  assert.equal(challenge.isHeroLegalForChallenge(hero(name), "Roam"), false, name + " must be excluded by class/lane legality");
}
assert.deepEqual(hero("Lapulapu").classes, ["Fighter", "Tank", "Support"]);
assert.deepEqual(hero("Liu Bang").classes, ["Mage", "Tank"], "Liu Bang class order must place Mage before Tank");
assert.equal(challenge.isChallengeClassLegal(hero("Lapulapu")), false, "Tertiary Support must not qualify");

// Liu Bang is explicitly excluded from this challenge despite the Mage + Roam class rule.
assert.equal(challenge.isHeroLegalForChallenge(hero("Liu Bang"), "Roam"), false);
assert.ok(challenge.EXCLUDED_CHALLENGE_HEROES.has("Liu Bang"));
const offMetaRoamers = ["Angela", "Garuda", "Lady Zhen", "Gao Changgong", "Milady"];
for (const name of offMetaRoamers) {
  assert.equal(challenge.isChallengeClassLegal(hero(name)), false, name + " must not qualify through standard class rules");
  assert.equal(challenge.isOffMetaChallengeRoamer(hero(name)), true, name + " must be marked as an off-meta Roam experiment");
  assert.ok(challenge.offMetaChallengeRoamerProfile(hero(name)), name + " must have an explicit challenge profile");
  assert.equal(challenge.isHeroLegalForChallenge(hero(name), "Roam"), true, name + " should be legal in the challenge Roam queue");
  assert.equal(challenge.isHeroLegalForChallenge(hero(name), "Mid Lane"), false, name + " must not be added to the Mid shortlist");
}
assert.equal(challenge.isOffMetaChallengeRoamer(hero("Princess Zhen")), true);
assert.equal(challenge.isOffMetaChallengeRoamer(hero("Lanling")), true);
assert.ok(challenge.scoreChallengePick(hero("Angela"), { role: "Roam", rank: "Master" }).tags.includes("Off-Meta Roam · CC / utility experiment"));
assert.equal(challenge.isOffMetaChallengeRoamer(hero("Dyadia")), false, "Dyadia remains a standard Support Roam pick");
assert.equal(challenge.isHeroLegalForChallenge(hero("Dyadia"), "Roam"), true, "Dyadia remains eligible as a standard Support Roam pick");
assert.equal(challenge.isChallengeMidUtilityPick(hero("Dyadia")), true, "Dyadia also receives a separate experimental Utility Mid classification");
assert.deepEqual(challenge.challengeMidUtilityProfile(hero("Dyadia")).traits, ["cc", "utility", "peel", "sustain"]);
assert.equal(challenge.challengeMidUtilityProfile(hero("Dyadia")).tier, "C");
assert.equal(challenge.isHeroLegalForChallenge(hero("Dyadia"), "Mid Lane"), true, "Dyadia is eligible in the challenge Mid queue");
assert.ok(challenge.scoreChallengePick(hero("Dyadia"), { role: "Mid Lane", rank: "Platinum" }).tags.includes("Utility Mid · Experimental (CC / sustain)"));
for (const name of ["Wang Zhaojun", "Ziya"]) {
  assert.equal(challenge.isHeroLegalForChallenge(hero(name), "Roam"), false, name + " is explicitly excluded from Roam");
  assert.equal(challenge.isHeroLegalForChallenge(hero(name), "Mid Lane"), false, name + " is explicitly excluded from Mid");
  assert.ok(challenge.EXCLUDED_CHALLENGE_HEROES.has(name));
}
assert.equal(challenge.isHeroLegalForChallenge({ name: "Princess Frost", classes: ["Mage"], lanes: ["Mid Lane", "Roam"] }, "Roam"), false,
  "Princess Frost alias must resolve to the Wang Zhaojun exclusion");
assert.equal(challenge.isHeroLegalForChallenge({ name: "Princess Frost", classes: ["Mage"], lanes: ["Mid Lane", "Roam"] }, "Mid Lane"), false,
  "Princess Frost alias must remain excluded from Mid");
// Support class is sufficient for the Roam queue even when lane metadata differs.
assert.equal(challenge.isHeroLegalForChallenge({ name: "Support Flex", classes: ["Support"], lanes: ["Mid Lane"] }, "Roam"), true);
// Mage eligibility still requires the Roam lane designation.
assert.equal(challenge.isHeroLegalForChallenge({ name: "Mage without Roam", classes: ["Mage"], lanes: ["Mid Lane"] }, "Roam"), false);

for (const role of ["Clash Lane", "Jungle", "Farm Lane"]) {
  for (const entry of heroes) assert.equal(challenge.isHeroLegalForChallenge(entry, role), false);
}
assert.equal(challenge.isHeroLegalForChallenge(hero("Arthur"), "Clash Lane", false), true);
assert.equal(challenge.isHeroLegalForChallenge({ name: "Princess Frost", classes: ["Mage"], lanes: ["Mid Lane", "Roam"] }, "Mid"), false);

assert.equal(challenge.resolveRankBand("Gold", "auto"), "gold-platinum");
assert.equal(challenge.resolveRankBand("Platinum", "auto"), "gold-platinum");
assert.equal(challenge.resolveRankBand("Diamond", "auto"), "diamond-low");
assert.equal(challenge.resolveRankBand("Grandmaster", "auto"), "master-grandmaster");
assert.equal(challenge.scoreChallengePick(hero("Liang"), { role: "Mid Lane", rank: "Gold" }).score, 26);
assert.equal(challenge.scoreChallengePick(hero("Dyadia"), { role: "Roam", rank: "Master" }).score, 18);
assert.ok(challenge.scoreChallengePick(hero("Dunshan"), { role: "Roam", rank: "Diamond", allies: [hero("Liang")] }).tags.includes("Needed frontline"));


const challengeRoamers = heroes.filter(entry => challenge.isHeroLegalForChallenge(entry, "Roam"));
assert.equal(challenge.ROAM_SYNERGY_LIMIT, 5, "Each Roamer has a finite five-partner catalogue");
assert.equal(challengeRoamers.length, 26, "The legal Challenge Roam pool contains 26 heroes");
assert.equal(Object.keys(challenge.ROAM_SYNERGY_PROFILES).length, challengeRoamers.length,
  "Every legal standard and off-meta Roamer has a synergy profile");
assert.equal(Object.values(challenge.ROAM_SYNERGY_PROFILES).reduce((total, profile) => total + profile.length, 0), 122,
  "The complete Roam catalogue contains 122 teammate pairings");
for (const entry of challengeRoamers) {
  const profile = challenge.roamSynergyProfile(entry);
  assert.ok(profile.length >= 2 && profile.length <= challenge.ROAM_SYNERGY_LIMIT,
    entry.n + " must have multiple partners within the finite cap");
  assert.equal(new Set(profile.map(pair => pair.partner)).size, profile.length,
    entry.n + " must not contain duplicate partners");
  for (const pair of profile) {
    assert.ok(byName.has(pair.partner), entry.n + " partner must exist in the hero catalogue: " + pair.partner);
    assert.ok(pair.type && pair.reason && ["kit", "camp", "role"].includes(pair.basis),
      entry.n + " partner needs an explained synergy and evidence category");
  }
}
const doliaAllain = challenge.scoreRoamSynergies(hero("Dolia"), [hero("Allain")]);
assert.equal(doliaAllain.matches.length, 1, "Dolia should recognize Allain as an ally synergy");
assert.equal(doliaAllain.matches[0].type, "Bruiser Ultimate reset");
assert.equal(doliaAllain.matches[0].score, 9, "Kit-based synergies receive the strongest evidence weight");
assert.equal(challenge.scoreRoamSynergies(hero("Dolia"), ["Allain"]).score, doliaAllain.score,
  "Partner matching must work from names and must not depend on account ownership");
const offMetaMatch = challenge.scoreRoamSynergies(hero("Princess Zhen"), ["Zhang Fei"]);
assert.equal(offMetaMatch.matches[0].partner, "Zhang Fei",
  "Off-meta Roam profiles must use their partner catalogue");
assert.equal(challenge.roamSynergyProfile(hero("Dyadia")).length, 5,
  "Dyadia's standard Support Roam profile must have multiple partner options");
assert.ok(app.includes("scoreRoamSynergies"), "The live recommendation scorer must consume the Roam synergy catalogue");
assert.ok(app.includes("partnerMatches"), "Recommendation cards must expose matched partner-specific explanations");

console.log("Support / Roam Challenge regression passed (" + heroes.length + " heroes).");
