"use strict";
(function(root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.HOKChallenge = api;
})(typeof globalThis !== "undefined" ? globalThis : window, function() {
  const ALLOWED_QUEUE_ROLES = Object.freeze(["Roam", "Mid Lane"]);
  const MID_LEGAL_HEROES = Object.freeze([
    "Da Qiao", "Annette", "Dolia", "Sakeer", "Sun Bin",
    "Shi", "Liang", "Mozi", "Yuhuan", "Dyadia"
  ]);
  const MID_LEGAL_SET = new Set(MID_LEGAL_HEROES);
  const CHALLENGE_MID_UTILITY_PROFILES = Object.freeze({
    "Dyadia": Object.freeze({ tier: "C", stats: Object.freeze([3, 2, 4]), traits: Object.freeze(["cc", "utility", "peel", "sustain"]), focus: "Mid-lane ally sustain, crowd control and team utility" })
  });
  const CHALLENGE_MID_UTILITY_SET = new Set(Object.keys(CHALLENGE_MID_UTILITY_PROFILES));
  const OFF_META_CHALLENGE_ROAMER_PROFILES = Object.freeze({
    "Angela": Object.freeze({ tier: "C", stats: Object.freeze([3, 2, 3]), traits: Object.freeze(["cc", "utility", "peel"]), focus: "Ranged CC and utility" }),
    "Garuda": Object.freeze({ tier: "C", stats: Object.freeze([3, 2, 3]), traits: Object.freeze(["cc", "utility", "poke"]), focus: "Ranged control and utility" }),
    "Lady Zhen": Object.freeze({ tier: "C", stats: Object.freeze([3, 2, 3]), traits: Object.freeze(["cc", "utility", "zone"]), focus: "Control and zone denial" }),
    "Gao Changgong": Object.freeze({ tier: "C", stats: Object.freeze([2, 3, 2]), traits: Object.freeze(["cc", "utility", "mobility", "assassin"]), focus: "Mobile pick pressure and utility" }),
    "Milady": Object.freeze({ tier: "C", stats: Object.freeze([3, 2, 3]), traits: Object.freeze(["cc", "utility", "zone"]), focus: "Control, zone denial and utility" })
  });
  const OFF_META_CHALLENGE_ROAMER_SET = new Set(Object.keys(OFF_META_CHALLENGE_ROAMER_PROFILES));
  const MID_TEMPO_PRIORITY = new Set(["Liang", "Mozi", "Shi", "Da Qiao"]);
  const ROAM_MACRO_PRIORITY = new Set(["Dyadia", "Da Qiao", "Shi", "Annette", "Zhang Fei", "Donghuang"]);
  const VALID_BANDS = new Set(["auto", "gold-platinum", "diamond-low", "diamond-high", "master-grandmaster"]);
  const EXCLUDED_CHALLENGE_HEROES = new Set(["Liu Bang", "Wang Zhaojun", "Ziya"]);

  function canonicalName(hero) {
    const name = String(hero?.n || hero?.name || hero?.canonicalName || "");
    const aliases = {
      "Princess Frost": "Wang Zhaojun",
      "Princess Zhen": "Lady Zhen",
      "Lanling": "Gao Changgong",
      "Prince of Lanling": "Gao Changgong"
    };
    return aliases[name] || name;
  }

  function heroClasses(hero) {
    return Array.isArray(hero?.classes) ? hero.classes.filter(tag => typeof tag === "string") : [];
  }

  function heroLanes(hero) {
    if (Array.isArray(hero?.lanes)) return hero.lanes;
    return [hero?.lane, ...(Array.isArray(hero?.secondaryLanes) ? hero.secondaryLanes : [])].filter(Boolean);
  }

  function challengeMidUtilityProfile(hero) {
    return CHALLENGE_MID_UTILITY_PROFILES[canonicalName(hero)] || null;
  }

  function isChallengeMidUtilityPick(hero) {
    return CHALLENGE_MID_UTILITY_SET.has(canonicalName(hero));
  }

  function offMetaChallengeRoamerProfile(hero) {
    return OFF_META_CHALLENGE_ROAMER_PROFILES[canonicalName(hero)] || null;
  }

  function isOffMetaChallengeRoamer(hero) {
    return OFF_META_CHALLENGE_ROAMER_SET.has(canonicalName(hero));
  }

  function isChallengeClassLegal(hero) {
    if (!hero) return false;
    const coreClasses = heroClasses(hero).slice(0, 2);
    return coreClasses.includes("Support") ||
      (coreClasses.includes("Mage") && heroLanes(hero).includes("Roam"));
  }

  function normalizeRole(role) {
    return role === "Mid" ? "Mid Lane" : role;
  }

  function isHeroLegalForChallenge(hero, targetRole, enabled = true) {
    if (!enabled) return true;
    const role = normalizeRole(targetRole);
    if (!ALLOWED_QUEUE_ROLES.includes(role) || EXCLUDED_CHALLENGE_HEROES.has(canonicalName(hero))) return false;
    if (role === "Roam" && isOffMetaChallengeRoamer(hero)) return true;
    if (!isChallengeClassLegal(hero)) return false;
    const lanes = heroLanes(hero);
    if (role === "Roam") return true;
    return MID_LEGAL_SET.has(canonicalName(hero));
  }

  function resolveRankBand(rank, selected = "auto") {
    const choice = VALID_BANDS.has(selected) ? selected : "auto";
    if (choice !== "auto") return choice;
    if (rank === "Gold" || rank === "Platinum") return "gold-platinum";
    if (rank === "Master" || rank === "Grandmaster") return "master-grandmaster";
    // The app stores Diamond as a single tier; default to V–III until the user selects II–I.
    return "diamond-low";
  }

  function scoreChallengePick(hero, context = {}) {
    const role = normalizeRole(context.role);
    const rankBand = resolveRankBand(context.rank, context.rankBand);
    const name = canonicalName(hero);
    const lanes = heroLanes(hero);
    const coreClasses = heroClasses(hero).slice(0, 2);
    const allies = Array.isArray(context.allies) ? context.allies.filter(Boolean) : [];
    let score = 0;
    const tags = [];

    if (role === "Mid Lane" && ["gold-platinum", "diamond-low"].includes(rankBand) && MID_TEMPO_PRIORITY.has(name)) {
      score += 18;
      tags.push("Mid tempo priority");
    }
    if (role === "Mid Lane" && isChallengeMidUtilityPick(hero)) tags.push("Utility Mid · Experimental (CC / sustain)");
    if (role === "Roam" && isOffMetaChallengeRoamer(hero)) tags.push("Off-Meta Roam · CC / utility experiment");
    if (role === "Roam" && ["diamond-high", "master-grandmaster"].includes(rankBand) && ROAM_MACRO_PRIORITY.has(name)) {
      score += 18;
      tags.push("Macro Roam priority");
    }
    if (lanes.includes("Roam") && lanes.includes("Mid Lane")) {
      score += 8;
      tags.push("Mid/Roam flex");
    }

    const teamHasFrontline = allies.some(ally => heroClasses(ally).slice(0, 2).includes("Tank"));
    if (role === "Roam" && allies.length > 0 && !teamHasFrontline && coreClasses.includes("Tank")) {
      score += 15;
      tags.push("Needed frontline");
    }
    return { score, tags, rankBand };
  }

  return Object.freeze({
    ALLOWED_QUEUE_ROLES, MID_LEGAL_HEROES, EXCLUDED_CHALLENGE_HEROES,
    CHALLENGE_MID_UTILITY_PROFILES, OFF_META_CHALLENGE_ROAMER_PROFILES, heroClasses, heroLanes,
    challengeMidUtilityProfile, isChallengeMidUtilityPick,
    offMetaChallengeRoamerProfile, isOffMetaChallengeRoamer,
    isChallengeClassLegal, isHeroLegalForChallenge, resolveRankBand, scoreChallengePick
  });
});
