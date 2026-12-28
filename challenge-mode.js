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
  const ROAM_SYNERGY_LIMIT = 5;
  const ROAM_SYNERGY_POINTS = Object.freeze({ kit: 9, camp: 6, role: 4 });
  const ROAM_SYNERGY_PROFILES = Object.freeze(Object.fromEntries(Object.entries({
  "Annette": [
    {
      "partner": "Hou Yi",
      "type": "Backline protection",
      "reason": "Annette's shield and Hurricane Wall give a stationary, low-mobility marksman space to keep firing.",
      "basis": "kit"
    },
    {
      "partner": "Consort Yu",
      "type": "Protected wind-up",
      "reason": "Annette can shield Consort Yu through the wind-up on Oak Bolt and disrupt divers before they reach her.",
      "basis": "kit"
    },
    {
      "partner": "Huang Zhong",
      "type": "Siege protection",
      "reason": "Her knockback and shield help Huang Zhong hold his firing position when opponents dive his turret stance.",
      "basis": "role"
    },
    {
      "partner": "Lady Sun",
      "type": "Peel for mobile carry",
      "reason": "Annette can slow pursuers and knock enemies away while Lady Sun repositions for another attack window.",
      "basis": "role"
    }
  ],
  "Cai Yan": [
    {
      "partner": "Hou Yi",
      "type": "Sustain for immobile carry",
      "reason": "Cai Yan's healing and defense help Hou Yi keep attacking despite having limited escape tools.",
      "basis": "kit"
    },
    {
      "partner": "Gao",
      "type": "Sustain for deep diver",
      "reason": "Her healing and defensive Ultimate help Gao survive after committing into the enemy formation.",
      "basis": "kit"
    },
    {
      "partner": "Huang Zhong",
      "type": "Stationary carry protection",
      "reason": "Repeated healing and defense help Huang Zhong remain in turret stance instead of abandoning his firing position.",
      "basis": "role"
    },
    {
      "partner": "Allain",
      "type": "Bruiser sustain",
      "reason": "Healing and damage reduction help Allain stay in extended melee fights where he cannot easily recover on his own.",
      "basis": "role"
    }
  ],
  "Da Qiao": [
    {
      "partner": "Di Renjie",
      "type": "Teleport follow-up",
      "reason": "Da Qiao can bring teammates into a fight around Di Renjie's defense-shredding control, increasing the value of the collapse.",
      "basis": "kit"
    },
    {
      "partner": "Mulan",
      "type": "Control-chain setup",
      "reason": "Da Qiao's slow helps Mulan finish her approach and maintain pressure while building toward her heavy-sword control.",
      "basis": "kit"
    },
    {
      "partner": "Arli",
      "type": "Mobile rotation",
      "reason": "Their frequent pairing supports a mobile side-lane rotation and rapid regrouping around Da Qiao's teleport.",
      "basis": "camp"
    },
    {
      "partner": "Fuzi",
      "type": "Side-lane pick and regroup",
      "reason": "Da Qiao can reinforce Fuzi's isolated catches and help him regroup after a side-lane pick.",
      "basis": "role"
    },
    {
      "partner": "Sun Ce",
      "type": "Cross-map engagement",
      "reason": "Da Qiao's relocation tools complement Sun Ce's long-range entry and let the team reinforce a developing fight.",
      "basis": "role"
    }
  ],
  "Dolia": [
    {
      "partner": "Lu Bu",
      "type": "Ultimate reset",
      "reason": "Celestial Melody can refresh Lu Bu's high-impact area-engage Ultimate, giving him another opportunity to initiate or disengage.",
      "basis": "kit"
    },
    {
      "partner": "Shangguan",
      "type": "Combo reset",
      "reason": "Dolia can refresh Shangguan's long-cooldown dash-chain Ultimate after a completed burst sequence.",
      "basis": "kit"
    },
    {
      "partner": "Heino",
      "type": "Ultimate interaction",
      "reason": "Dolia's reset can extend Heino's time-reversal and control sequence; at high levels their Ultimates have an additional interaction.",
      "basis": "kit"
    },
    {
      "partner": "Ao'yin",
      "type": "Long-cooldown Ultimate reset",
      "reason": "Ao'yin's high-impact aerial Ultimate can be a valuable reset target when a second cast can change an objective fight.",
      "basis": "role"
    },
    {
      "partner": "Allain",
      "type": "Bruiser Ultimate reset",
      "reason": "Allain's 45/40/35-second Death at Sunset can be refreshed, potentially giving him a second dive or an allied-shield landing in a prolonged fight.",
      "basis": "kit"
    }
  ],
  "Donghuang": [
    {
      "partner": "Angela",
      "type": "Suppression into channel",
      "reason": "Forsaken Contract holds a target still long enough for Angela to complete her sustained beam damage.",
      "basis": "kit"
    },
    {
      "partner": "Guiguzi",
      "type": "Camouflaged pick",
      "reason": "Guiguzi's team camouflage helps Donghuang reach suppression range before the enemy can peel him away.",
      "basis": "kit"
    },
    {
      "partner": "Daji",
      "type": "Guaranteed burst follow-up",
      "reason": "Donghuang's suppression creates a predictable window for Daji to land her control and burst sequence.",
      "basis": "role"
    },
    {
      "partner": "Gao",
      "type": "Suppression for dive",
      "reason": "Donghuang can pin a priority target while Gao commits to the backline or finishes a coordinated pick.",
      "basis": "role"
    }
  ],
  "Dunshan": [
    {
      "partner": "Hou Yi",
      "type": "Shielded backline",
      "reason": "Dunshan's shield and ranged slow help Hou Yi keep firing while denying divers a clean approach.",
      "basis": "kit"
    },
    {
      "partner": "Lady Zhen",
      "type": "Knockback into freeze",
      "reason": "Dunshan's displacement and slow make it harder for enemies to escape Lady Zhen's delayed crowd-control setup.",
      "basis": "role"
    },
    {
      "partner": "Huang Zhong",
      "type": "Protected siege stance",
      "reason": "Dunshan can shield and screen for Huang Zhong while he commits to stationary turret damage.",
      "basis": "role"
    },
    {
      "partner": "Garo",
      "type": "Immobile carry protection",
      "reason": "Dunshan's defensive tools help Garo survive while she maintains long-range basic-attack pressure.",
      "basis": "role"
    }
  ],
  "Dyadia": [
    {
      "partner": "Lady Sun",
      "type": "Immobilize into burst",
      "reason": "Dyadia's mark-and-snare setup helps Lady Sun connect her delayed follow-up damage.",
      "basis": "kit"
    },
    {
      "partner": "Jing",
      "type": "Control for multi-angle dive",
      "reason": "Dyadia can immobilize a target while Jing attacks from multiple angles and converts the control window into a reset opportunity.",
      "basis": "kit"
    },
    {
      "partner": "Arli",
      "type": "Mobile carry support",
      "reason": "Dyadia can follow Arli's movement, sustain her through trades and immobilize targets for repeated basic attacks.",
      "basis": "camp"
    },
    {
      "partner": "Ao'yin",
      "type": "Carry sustain and lockdown",
      "reason": "Her healing and immobilize help Ao'yin hold a safe firing window and punish a target caught out of position.",
      "basis": "camp"
    },
    {
      "partner": "Feyd",
      "type": "Gank follow-up",
      "reason": "Dyadia's mobility and immobilize let her accompany Feyd's ganks and help secure the initial pick.",
      "basis": "camp"
    }
  ],
  "Flowborn (Roamer)": [
    {
      "partner": "Huang Zhong",
      "type": "Stationary-platform protection",
      "reason": "Flowborn's platform and recovery let Huang Zhong maintain his stationary firing stance with extra protection.",
      "basis": "kit"
    },
    {
      "partner": "Lady Zhen",
      "type": "Slow into follow-up damage",
      "reason": "Lady Zhen's launch and heavy slow make it harder for enemies to leave Flowborn's stream of sound waves.",
      "basis": "kit"
    },
    {
      "partner": "Hou Yi",
      "type": "Sustain for immobile carry",
      "reason": "Flowborn's healing and defensive utility help Hou Yi keep attacking when divers close the gap.",
      "basis": "role"
    },
    {
      "partner": "Shouyue",
      "type": "Long-range zone control",
      "reason": "Flowborn's platform and recovery support a patient ranged setup while Shouyue controls approach lanes.",
      "basis": "role"
    }
  ],
  "Guiguzi": [
    {
      "partner": "Gao",
      "type": "Camouflage and pull setup",
      "reason": "Guiguzi's pull and stun cluster targets so Gao can land his close-range damage on a controlled group.",
      "basis": "kit"
    },
    {
      "partner": "Angela",
      "type": "Group control into beam",
      "reason": "Guiguzi's pull and stun hold targets in Angela's sustained beam and area damage.",
      "basis": "kit"
    },
    {
      "partner": "Lam",
      "type": "Camouflage dive",
      "reason": "Guiguzi can conceal the approach and group targets for Lam's fast dive and follow-up.",
      "basis": "role"
    },
    {
      "partner": "Huang Zhong",
      "type": "Pull into turret zone",
      "reason": "Guiguzi can pull enemies into the area Huang Zhong is already controlling with turret fire.",
      "basis": "role"
    },
    {
      "partner": "Lady Sun",
      "type": "Group control into burst",
      "reason": "A clustered target group gives Lady Sun a more reliable window to land her follow-up damage.",
      "basis": "role"
    }
  ],
  "Kui": [
    {
      "partner": "Huang Zhong",
      "type": "Hook into turret",
      "reason": "Kui can pull a target into Huang Zhong's turret range and keep them there with his stun.",
      "basis": "kit"
    },
    {
      "partner": "Lady Sun",
      "type": "Hook into burst",
      "reason": "Kui's hook and stun hold a target still for Lady Sun's delayed Ultimate damage.",
      "basis": "kit"
    },
    {
      "partner": "Angela",
      "type": "Hook into beam",
      "reason": "Kui's pull and control give Angela a predictable target for her sustained damage.",
      "basis": "kit"
    },
    {
      "partner": "Daji",
      "type": "Pick into burst",
      "reason": "Kui can isolate a target so Daji can land her stun and complete her burst combo.",
      "basis": "role"
    },
    {
      "partner": "Hou Yi",
      "type": "Hook into ranged follow-up",
      "reason": "A hooked target is easier for Hou Yi to hit with his follow-up arrows and sustained attacks.",
      "basis": "role"
    }
  ],
  "Liang": [
    {
      "partner": "Ming",
      "type": "Defense shred during suppression",
      "reason": "Ming can apply defense reduction to a target held by Liang, increasing the team's damage during the lockdown window.",
      "basis": "kit"
    },
    {
      "partner": "Yaria",
      "type": "Channel protection",
      "reason": "Yaria's shield and protection help Liang survive while maintaining his suppression channel.",
      "basis": "kit"
    },
    {
      "partner": "Arke",
      "type": "Suppression for assassin finish",
      "reason": "Liang's lockdown holds a priority target in place for Arke to commit and finish the pick.",
      "basis": "role"
    },
    {
      "partner": "Allain",
      "type": "Lockdown for bruiser engage",
      "reason": "Liang can pin a dangerous target while Allain closes the distance and commits his melee sequence.",
      "basis": "role"
    },
    {
      "partner": "Hou Yi",
      "type": "Safe ranged follow-up",
      "reason": "Liang's suppression gives Hou Yi a stable target and a short window to concentrate his damage.",
      "basis": "role"
    }
  ],
  "Liu Shan": [
    {
      "partner": "Garo",
      "type": "Stun into delayed shot",
      "reason": "Liu Shan's stun holds a target in place for Garo's delayed Silent Arrow detonation.",
      "basis": "kit"
    },
    {
      "partner": "Hou Yi",
      "type": "Tower siege",
      "reason": "Both heroes can pressure structures, and Liu Shan's crowd control helps Hou Yi maintain the siege.",
      "basis": "kit"
    },
    {
      "partner": "Milady",
      "type": "Siege and structure pressure",
      "reason": "Liu Shan's tower control and Milady's summoned minions create a strong structure-taking sequence.",
      "basis": "camp"
    },
    {
      "partner": "Fang",
      "type": "Pick and tower pressure",
      "reason": "Liu Shan can lock down targets during Fang's follow-up and help convert a pick into objective pressure.",
      "basis": "camp"
    },
    {
      "partner": "Di Renjie",
      "type": "Stun into ranged follow-up",
      "reason": "Liu Shan's control gives Di Renjie a reliable window to land his ranged damage and control.",
      "basis": "role"
    }
  ],
  "Ming": [
    {
      "partner": "Garo",
      "type": "Attack-speed amplification",
      "reason": "Ming's link increases Garo's attack speed, helping her reach stronger basic-attack pressure sooner.",
      "basis": "kit"
    },
    {
      "partner": "Arli",
      "type": "Basic-attack amplification",
      "reason": "Ming's attack-speed boost accelerates Arli's basic-attack stacks and helps her complete damage cycles.",
      "basis": "kit"
    },
    {
      "partner": "Lady Sun",
      "type": "Attack-speed and damage support",
      "reason": "Ming's link improves Lady Sun's repeated basic-attack pressure while adding sustain.",
      "basis": "role"
    },
    {
      "partner": "Hou Yi",
      "type": "Sustained-fire amplification",
      "reason": "Ming's attack-speed link and defense reduction support Hou Yi's uninterrupted damage output.",
      "basis": "role"
    },
    {
      "partner": "Ao'yin",
      "type": "Carry amplification",
      "reason": "The link adds attack speed and sustain to Ao'yin's extended ranged damage windows.",
      "basis": "role"
    }
  ],
  "Mozi": [
    {
      "partner": "Guiguzi",
      "type": "Pull into barrier",
      "reason": "Guiguzi groups enemies into Mozi's self-centered barrier, making its repeated stuns harder to avoid.",
      "basis": "kit"
    },
    {
      "partner": "Dyadia",
      "type": "Immobilize into skill shot",
      "reason": "Dyadia's snares hold targets in place so Mozi can land Cannon Blast more reliably.",
      "basis": "kit"
    },
    {
      "partner": "Shouyue",
      "type": "Long-range stun setup",
      "reason": "Mozi's long-range stun creates a stable target for Shouyue's aimed shots.",
      "basis": "role"
    },
    {
      "partner": "Hou Yi",
      "type": "Control into sustained fire",
      "reason": "Mozi's stun and barrier give Hou Yi time to maintain attacks without being forced off his firing line.",
      "basis": "role"
    },
    {
      "partner": "Lady Zhen",
      "type": "Layered crowd control",
      "reason": "Mozi can hold targets in Lady Zhen's area control and help her trigger repeated crowd-control effects.",
      "basis": "role"
    }
  ],
  "Sakeer": [
    {
      "partner": "Luban No.7",
      "type": "Launch into scattershot",
      "reason": "Sakeer's launch holds enemies in the straight-line path of Luban No.7's scattershot.",
      "basis": "kit"
    },
    {
      "partner": "Bai Qi",
      "type": "Healing for frontline",
      "reason": "Bai Qi amplifies incoming healing, so Sakeer's fireflies provide stronger recovery to the frontline tank.",
      "basis": "kit"
    },
    {
      "partner": "Hou Yi",
      "type": "Sustain for immobile carry",
      "reason": "Sakeer's repeated healing helps Hou Yi survive while he maintains sustained fire.",
      "basis": "role"
    },
    {
      "partner": "Di Renjie",
      "type": "Control into ranged damage",
      "reason": "Sakeer's control gives Di Renjie time to land his ranged follow-up on a predictable target.",
      "basis": "role"
    },
    {
      "partner": "Lady Sun",
      "type": "Launch into burst",
      "reason": "Sakeer's launch creates a short window for Lady Sun to connect her delayed damage.",
      "basis": "role"
    }
  ],
  "Shi": [
    {
      "partner": "Guiguzi",
      "type": "Camouflage into pick",
      "reason": "Guiguzi's camouflage helps Shi approach unseen and land a long-range pull before the enemy can reposition.",
      "basis": "kit"
    },
    {
      "partner": "Huang Zhong",
      "type": "Pull into turret fire",
      "reason": "Shi can drag enemies into the center of Huang Zhong's turret firing area.",
      "basis": "kit"
    },
    {
      "partner": "Lady Sun",
      "type": "Pull into burst",
      "reason": "Shi's pull holds a target in place for Lady Sun's delayed area damage.",
      "basis": "role"
    },
    {
      "partner": "Hou Yi",
      "type": "Pick into sustained fire",
      "reason": "Shi's long-range catch gives Hou Yi a safe window to concentrate attacks on one target.",
      "basis": "role"
    }
  ],
  "Sun Bin": [
    {
      "partner": "Lady Sun",
      "type": "Slow for repeated attacks",
      "reason": "Sun Bin's slow keeps enemies in Lady Sun's attack range while she builds pressure through repeated basic attacks.",
      "basis": "kit"
    },
    {
      "partner": "Luban No.7",
      "type": "Slow into scattershot",
      "reason": "Sun Bin's slow holds targets in the line of Luban No.7's scattershot.",
      "basis": "kit"
    },
    {
      "partner": "Bai Qi",
      "type": "Engage acceleration",
      "reason": "Sun Bin's speed boost helps Bai Qi reach his initiation range and his healing supports longer fights.",
      "basis": "role"
    },
    {
      "partner": "Dun",
      "type": "Frontline acceleration",
      "reason": "Movement speed and recovery help Dun reach the enemy backline and stay active through a prolonged engage.",
      "basis": "role"
    },
    {
      "partner": "Lu Bu",
      "type": "Dive acceleration",
      "reason": "Sun Bin's movement-speed field helps Lu Bu reach or exit a teamfight while the delayed field slows pursuit.",
      "basis": "role"
    }
  ],
  "Yaria": [
    {
      "partner": "Marco Polo",
      "type": "Attached dive",
      "reason": "Marco Polo's Ultimate carries an attached Yaria into the enemy team and places her Skill 2 in range.",
      "basis": "kit"
    },
    {
      "partner": "Cirrus",
      "type": "Wall-crossing gank",
      "reason": "Yaria can ride with Cirrus through his airborne wall-crossing route and arrive with the gank.",
      "basis": "kit"
    },
    {
      "partner": "Arli",
      "type": "Mobile carry attachment",
      "reason": "Yaria can stay attached to Arli's mobile attack pattern and shield her when the enemy focuses her.",
      "basis": "camp"
    },
    {
      "partner": "Butterfly",
      "type": "Dive follow-up",
      "reason": "Yaria's shield and control protection help Butterfly stay alive during a committed reset chain.",
      "basis": "role"
    },
    {
      "partner": "Lady Sun",
      "type": "Mobile carry protection",
      "reason": "Yaria can protect Lady Sun through a forward roll and help her survive the counter-engage.",
      "basis": "role"
    }
  ],
  "Yuhuan": [
    {
      "partner": "Bai Qi",
      "type": "Amplified healing",
      "reason": "Bai Qi's healing amplification increases the value of Yuhuan's Peace-melody recovery.",
      "basis": "kit"
    },
    {
      "partner": "Sun Bin",
      "type": "Slow-field layering",
      "reason": "Yuhuan's slow helps keep enemies inside Sun Bin's delayed Time Lapse field.",
      "basis": "kit"
    },
    {
      "partner": "Lu Bu",
      "type": "Frontline sustain",
      "reason": "Yuhuan's healing and repeated slows support Lu Bu through extended teamfights.",
      "basis": "role"
    },
    {
      "partner": "Allain",
      "type": "Bruiser sustain",
      "reason": "Yuhuan's healing and control help Allain sustain a longer melee engagement.",
      "basis": "role"
    }
  ],
  "Zhang Fei": [
    {
      "partner": "Garo",
      "type": "Backline bodyguard",
      "reason": "Zhang Fei can stand between Garo and divers, shielding her and knocking threats away.",
      "basis": "kit"
    },
    {
      "partner": "Lady Sun",
      "type": "Forward-roll protection",
      "reason": "Zhang Fei can leap to Lady Sun's forward position and shield her after she rolls into attack range.",
      "basis": "kit"
    },
    {
      "partner": "Hou Yi",
      "type": "Immobile carry protection",
      "reason": "His shield, knockback and transformed Ultimate protect Hou Yi while he keeps firing.",
      "basis": "role"
    },
    {
      "partner": "Huang Zhong",
      "type": "Turret-stance protection",
      "reason": "Zhang Fei can shield Huang Zhong's setup and disrupt enemies trying to enter his firing zone.",
      "basis": "role"
    },
    {
      "partner": "Marco Polo",
      "type": "Dive follow-up and peel",
      "reason": "Zhang Fei can shield Marco Polo's forward Ultimate and then disrupt the enemy counter-engage.",
      "basis": "role"
    }
  ],
  "Zhuangzi": [
    {
      "partner": "Lady Sun",
      "type": "Crowd-control immunity for mobile carry",
      "reason": "Zhuangzi's Ultimate can remove control and provide immunity while Lady Sun continues attacking around her roll.",
      "basis": "kit"
    },
    {
      "partner": "Marco Polo",
      "type": "Ultimate channel protection",
      "reason": "Zhuangzi's cleanse and control immunity help Marco Polo continue his close-range Ultimate.",
      "basis": "kit"
    },
    {
      "partner": "Hou Yi",
      "type": "Carry cleanse",
      "reason": "Zhuangzi can remove incoming crowd control that would otherwise interrupt Hou Yi's sustained attacks.",
      "basis": "role"
    },
    {
      "partner": "Garo",
      "type": "Backline protection",
      "reason": "His cleanse helps Garo keep firing when the enemy tries to lock her down.",
      "basis": "role"
    },
    {
      "partner": "Di Renjie",
      "type": "Follow-up after cleanse",
      "reason": "Zhuangzi's team-wide protection helps Di Renjie keep attacking through crowd-control-heavy engagements.",
      "basis": "role"
    }
  ],
  "Angela": [
    {
      "partner": "Kui",
      "type": "Pull into beam",
      "reason": "Kui's pull and stun group targets and hold them in Angela's sustained area damage.",
      "basis": "kit"
    },
    {
      "partner": "Bai Qi",
      "type": "Grouped target follow-up",
      "reason": "Bai Qi can gather enemies together so Angela can hit several targets with her area combo.",
      "basis": "kit"
    },
    {
      "partner": "Musashi",
      "type": "Burst follow-up",
      "reason": "Musashi can dive onto a target Angela has controlled and finish the pick before it escapes.",
      "basis": "role"
    },
    {
      "partner": "Lady Sun",
      "type": "Burst follow-up",
      "reason": "Lady Sun can quickly finish a target caught by Angela's crowd control.",
      "basis": "role"
    },
    {
      "partner": "Daji",
      "type": "Layered control",
      "reason": "Daji's reliable stun gives Angela a predictable window to land her own skill sequence.",
      "basis": "role"
    }
  ],
  "Garuda": [
    {
      "partner": "Dolia",
      "type": "Sustain and utility",
      "reason": "Dolia's healing and cooldown reset add sustain and another cast window to Garuda's area-control pressure.",
      "basis": "role"
    },
    {
      "partner": "Lu Bu",
      "type": "Frontline engage",
      "reason": "Lu Bu can occupy the frontline and force enemies to remain in Garuda's slow and area-damage zones.",
      "basis": "role"
    },
    {
      "partner": "Allain",
      "type": "Bruiser frontline",
      "reason": "Allain can contest the frontline while Garuda slows and pressures enemies from behind.",
      "basis": "role"
    },
    {
      "partner": "Dun",
      "type": "Durable control pairing",
      "reason": "Dun supplies reliable frontline presence while Garuda adds ranged slow and area pressure.",
      "basis": "role"
    }
  ],
  "Lady Zhen": [
    {
      "partner": "Zhang Fei",
      "type": "Knockback into freeze",
      "reason": "Zhang Fei's knockback and stun hold enemies in range for Lady Zhen to stack her crowd-control effects.",
      "basis": "kit"
    },
    {
      "partner": "Sun Bin",
      "type": "Delayed field control",
      "reason": "Lady Zhen's icicles and slows make it harder for enemies to leave Sun Bin's delayed field.",
      "basis": "kit"
    },
    {
      "partner": "Marco Polo",
      "type": "Area-control follow-up",
      "reason": "Lady Zhen's control helps keep enemies inside Marco Polo's close-range area damage.",
      "basis": "camp"
    },
    {
      "partner": "Yaria",
      "type": "Protected control mage",
      "reason": "Yaria's shield and protection help Lady Zhen survive while setting up her area-control sequence.",
      "basis": "camp"
    },
    {
      "partner": "Lam",
      "type": "Control into dive",
      "reason": "Lady Zhen's freeze gives Lam a more predictable target for a fast dive and finish.",
      "basis": "role"
    }
  ],
  "Gao Changgong": [
    {
      "partner": "Guiguzi",
      "type": "Camouflage and pick",
      "reason": "Guiguzi's pull and stun create a controlled target for Gao Changgong's stealth-assisted burst.",
      "basis": "kit"
    },
    {
      "partner": "Zhang Fei",
      "type": "Shielded dive",
      "reason": "Zhang Fei shields Gao's approach and adds control as he lands on the enemy formation.",
      "basis": "kit"
    },
    {
      "partner": "Zhuangzi",
      "type": "Dive protection",
      "reason": "Zhuangzi's cleanse and control immunity help Gao continue a committed approach when the enemy tries to stop him.",
      "basis": "role"
    },
    {
      "partner": "Cai Yan",
      "type": "Sustain for diver",
      "reason": "Cai Yan's healing and defense help Gao survive after committing to a backline target.",
      "basis": "role"
    },
    {
      "partner": "Sun Bin",
      "type": "Approach and retreat speed",
      "reason": "Sun Bin's movement-speed boost helps Gao reach a target and disengage after the pick.",
      "basis": "role"
    }
  ],
  "Milady": [
    {
      "partner": "Sun Bin",
      "type": "Mobility and slow setup",
      "reason": "Sun Bin speeds Milady into range and slows targets so her mark and summoned minions can keep pressure on them.",
      "basis": "kit"
    },
    {
      "partner": "Zhang Fei",
      "type": "Protection for stationary casting",
      "reason": "Zhang Fei's shield and knockback help Milady hold position while her mark and minions deal damage.",
      "basis": "kit"
    },
    {
      "partner": "Liu Shan",
      "type": "Siege pressure",
      "reason": "Liu Shan's tower control combines with Milady's minions to increase structure-taking pressure.",
      "basis": "camp"
    },
    {
      "partner": "Fang",
      "type": "Sustained ranged follow-up",
      "reason": "Fang benefits from the space and zone pressure Milady creates while attacking from range.",
      "basis": "camp"
    },
    {
      "partner": "Consort Yu",
      "type": "Protected ranged pressure",
      "reason": "Consort Yu can capitalize on Milady's slow and zone control while keeping a safer firing distance.",
      "basis": "role"
    }
  ]
}).map(([name, entries]) => [
    name, Object.freeze(entries.map(entry => Object.freeze(entry)))
  ])));
  const VALID_BANDS = new Set(["auto", "gold-platinum", "diamond-low", "diamond-high", "master-grandmaster"]);
  const EXCLUDED_CHALLENGE_HEROES = new Set(["Liu Bang", "Wang Zhaojun", "Ziya"]);

  function canonicalName(hero) {
    const name = typeof hero === "string" ? hero : String(hero?.n || hero?.name || hero?.canonicalName || "");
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

  function roamSynergyProfile(hero) {
    return ROAM_SYNERGY_PROFILES[canonicalName(hero)] || [];
  }

  function matchRoamSynergies(hero, allies = []) {
    const names = new Set((Array.isArray(allies) ? allies : []).filter(Boolean).map(canonicalName));
    return roamSynergyProfile(hero)
      .filter(entry => names.has(canonicalName(entry.partner)))
      .map(entry => ({ ...entry, score: ROAM_SYNERGY_POINTS[entry.basis] || ROAM_SYNERGY_POINTS.role }))
      .sort((a, b) => b.score - a.score);
  }

  function scoreRoamSynergies(hero, allies = []) {
    const matches = matchRoamSynergies(hero, allies);
    return { matches, score: Math.min(18, matches.reduce((sum, entry) => sum + entry.score, 0)) };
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
    CHALLENGE_MID_UTILITY_PROFILES, OFF_META_CHALLENGE_ROAMER_PROFILES, ROAM_SYNERGY_LIMIT, ROAM_SYNERGY_PROFILES, heroClasses, heroLanes,
    challengeMidUtilityProfile, isChallengeMidUtilityPick, roamSynergyProfile, matchRoamSynergies, scoreRoamSynergies,
    offMetaChallengeRoamerProfile, isOffMetaChallengeRoamer,
    isChallengeClassLegal, isHeroLegalForChallenge, resolveRankBand, scoreChallengePick
  });
});
