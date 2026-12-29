"use strict";
(function(root,factory){
  const api=factory();
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  root.HOKHeroProfiles=api;
})(typeof window!=="undefined"?window:globalThis,function(){
  const VERSION="1.0.0";
  const FRONTLINE_CLASSES=Object.freeze(["anchor","secondary","none"]);
  const ARCHETYPES=Object.freeze({
    "Vanguard Tank":{frontlineClass:"anchor",traits:["frontline","cc","engage","durable"]},
    "Guardian Tank":{frontlineClass:"anchor",traits:["frontline","peel","cc","durable"]},
    "Heavy Fighter":{frontlineClass:"secondary",traits:["frontline","sustain","damage","duelist"]},
    "Duelist Fighter":{frontlineClass:"none",traits:["damage","duelist","mobility"]},
    "Charger":{frontlineClass:"none",traits:["engage","mobility","cc","damage"]},
    "Berserker":{frontlineClass:"secondary",traits:["frontline","sustain","damage","duelist"]},
    "Assassin Fighter":{frontlineClass:"none",traits:["damage","mobility","duelist"]},
    "Roving Assassin":{frontlineClass:"none",traits:["assassin","mobility","damage","splitpush"]},
    "Burst Assassin":{frontlineClass:"none",traits:["assassin","burst","mobility"]},
    "Ambush Mage":{frontlineClass:"none",traits:["burst","mobility","damage"]},
    "Artillery Mage":{frontlineClass:"none",traits:["poke","waveclear","damage"]},
    "Formation Mage":{frontlineClass:"none",traits:["zone","waveclear","damage"]},
    "Control Mage":{frontlineClass:"none",traits:["cc","zone","waveclear","damage"]},
    "DPS Marksman":{frontlineClass:"none",traits:["damage","dps","objective","scaling"]},
    "Nimble Marksman":{frontlineClass:"none",traits:["damage","dps","mobility","objective"]},
    "Artillery Marksman":{frontlineClass:"none",traits:["damage","poke","objective"]},
    "Buff Support":{frontlineClass:"none",traits:["support","utility","sustain","peel"]},
    "Tactical Support":{frontlineClass:"none",traits:["support","utility","peel"]},
    "Offensive Support":{frontlineClass:"none",traits:["support","cc","engage"]},
    "Defensive Support":{frontlineClass:"none",traits:["support","peel","cc"]},
    "Tank Marksman":{frontlineClass:"secondary",traits:["frontline","sustain","objective","utility"]},
    "Flexible":{frontlineClass:"none",traits:["damage"]}
  });

  // Hero-specific corrections are deliberately separate from archetype estimates.
  // These describe tactical functions, not win rates or a claim that every pick is meta.
  const HERO_OVERRIDES=Object.freeze({
    "Zhang Fei":{frontlineClass:"anchor",addTraits:["frontline","engage","cc","durable","peel","support"],hardCC:true,disengage:true,shield:true,antiDive:true},
    "Dun":{frontlineClass:"anchor",addTraits:["frontline","cc","engage","durable","peel","sustain"],hardCC:true},
    "Dunshan":{frontlineClass:"anchor",addTraits:["frontline","cc","engage","durable","peel"],hardCC:true,disengage:true,shield:true,antiDive:true},
    "Ata":{frontlineClass:"anchor",addTraits:["frontline","cc","engage","durable","zone","peel"],hardCC:true},
    "Lian Po":{frontlineClass:"anchor",addTraits:["frontline","cc","engage","durable","peel"],hardCC:true},
    "Bai Qi":{frontlineClass:"anchor",addTraits:["frontline","cc","engage","durable"],hardCC:true},
    "Xiang Yu":{frontlineClass:"anchor",addTraits:["frontline","cc","engage","durable","peel"],hardCC:true,disengage:true},
    "Flowborn (Tank)":{frontlineClass:"anchor",addTraits:["frontline","cc","engage","durable","peel"],hardCC:true},
    "Liu Shan":{frontlineClass:"anchor",addTraits:["frontline","cc","engage","durable","peel","support"],hardCC:true},
    "Liu Bang":{frontlineClass:"anchor",addTraits:["frontline","peel","durable","utility","sustain"],shield:true,disengage:true},
    "Annette":{frontlineClass:"none",removeTraits:["frontline","durable"],addTraits:["support","utility","peel","cc"],hardCC:true,disengage:true,shield:true,antiDive:true},
    "Zhuangzi":{frontlineClass:"secondary",addTraits:["frontline","support","utility","peel","sustain"],removeTraits:["durable"],disengage:true,antiDive:true},
    "Donghuang":{frontlineClass:"secondary",addTraits:["frontline","support","cc","engage","durable"],hardCC:true},
    "Kui":{frontlineClass:"secondary",addTraits:["frontline","support","cc","engage"],hardCC:true},
    "Guiguzi":{frontlineClass:"none",removeTraits:["frontline","durable"],addTraits:["support","utility","engage","cc"],hardCC:true},
    "Dolia":{frontlineClass:"none",removeTraits:["frontline","durable"],addTraits:["support","utility","sustain","peel"],shield:true,disengage:true},
    "Cai Yan":{frontlineClass:"none",removeTraits:["frontline","durable"],addTraits:["support","utility","sustain","peel"],shield:true},
    "Yaria":{frontlineClass:"none",removeTraits:["frontline","durable"],addTraits:["support","utility","peel"],shield:true},
    "Ming":{frontlineClass:"none",removeTraits:["frontline","durable"],addTraits:["support","utility","sustain"],shield:true},
    "Sun Bin":{frontlineClass:"none",removeTraits:["frontline","durable"],addTraits:["support","utility","peel"],disengage:true,antiDive:true},
    "Sakeer":{frontlineClass:"none",removeTraits:["frontline","durable"],addTraits:["support","utility","sustain","peel"],shield:true},
    "Da Qiao":{frontlineClass:"none",removeTraits:["frontline","durable"],addTraits:["support","utility","peel"],disengage:true,shield:true},
    "Yuhuan":{frontlineClass:"none",removeTraits:["frontline","durable"],addTraits:["support","utility","sustain","peel"],disengage:true},
    "Mozi":{frontlineClass:"none",addTraits:["cc","poke","zone","utility","peel"],hardCC:true,antiDive:true},
    "Shi":{frontlineClass:"none",addTraits:["cc","peel","zone","utility"],hardCC:true,antiDive:true},
    "Liang":{frontlineClass:"none",addTraits:["cc","peel","zone","utility"],hardCC:true},
    "Dharma":{frontlineClass:"secondary",addTraits:["frontline","cc","engage","mobility","damage"],hardCC:true},
    "Guan Yu":{frontlineClass:"secondary",addTraits:["frontline","cc","engage","mobility","damage"],hardCC:true},
    "Sun Ce":{frontlineClass:"secondary",addTraits:["frontline","cc","engage","mobility","damage"],hardCC:true},
    "Arthur":{frontlineClass:"secondary",addTraits:["frontline","cc","engage","durable"],hardCC:true},
    "Allain":{frontlineClass:"secondary",addTraits:["frontline","sustain","damage","duelist"]},
    "Biron":{frontlineClass:"secondary",addTraits:["frontline","sustain","damage","duelist"]},
    "Kaizer":{frontlineClass:"secondary",addTraits:["frontline","sustain","damage","duelist"]},
    "Augran":{frontlineClass:"secondary",addTraits:["frontline","sustain","damage","mobility"]},
    "Lu Bu":{frontlineClass:"secondary",addTraits:["frontline","sustain","damage","duelist"]},
    "Devara":{frontlineClass:"secondary",addTraits:["frontline","sustain","damage","duelist"]},
    "Fatih":{frontlineClass:"secondary",addTraits:["frontline","sustain","damage","duelist"]},
    "Chicha":{frontlineClass:"secondary",addTraits:["frontline","sustain","damage","mobility"]},
    "Charlotte":{frontlineClass:"secondary",addTraits:["frontline","damage","mobility","duelist"]},
    "Umbrosa":{frontlineClass:"secondary",addTraits:["frontline","sustain","damage","duelist"]},
    "Lapulapu":{frontlineClass:"secondary",addTraits:["frontline","sustain","damage","cc","peel"],hardCC:true},
    "Agudo":{frontlineClass:"secondary",addTraits:["frontline","durable","cc","engage"],hardCC:true}
  });

  const EXTRA_ALIASES=Object.freeze({
    "Flowborn Tank":"Flowborn (Tank)","Flowborn Support":"Flowborn (Roamer)",
    "Princess Frost":"Wang Zhaojun","Lapu-Lapu":"Lapulapu",
    "Princess Zhen":"Lady Zhen","Lanling":"Gao Changgong"
  });
  let catalogue=[],byName=new Map(),aliases=new Map();
  const nameOf=h=>typeof h==="string"?h:String(h?.n||h?.name||h?.heroName||"");
  function canonicalName(value){
    const raw=nameOf(value).trim();
    if(!raw)return "";
    const key=raw.toLowerCase();
    return aliases.get(key)||Object.keys(EXTRA_ALIASES).find(k=>k.toLowerCase()===key)?(aliases.get(key)||EXTRA_ALIASES[Object.keys(EXTRA_ALIASES).find(k=>k.toLowerCase()===key)]):raw;
  }
  function initialize(heroes=[]){
    catalogue=Array.isArray(heroes)?heroes.slice():[];
    byName=new Map(catalogue.map(h=>[h.n,h]));
    aliases=new Map();
    for(const h of catalogue)for(const alias of h.aliases||[])aliases.set(String(alias).toLowerCase(),h.n);
    for(const [alias,name] of Object.entries(EXTRA_ALIASES))aliases.set(alias.toLowerCase(),name);
    return audit(catalogue);
  }
  function get(input){
    const name=canonicalName(input),source=typeof input==="object"&&input?input:(byName.get(name)||{n:name});
    const archetype=source.archetype||byName.get(name)?.archetype||"Flexible";
    const base=ARCHETYPES[archetype]||ARCHETYPES.Flexible,override=HERO_OVERRIDES[name]||{};
    const set=new Set(base.traits||[]);
    for(const t of override.removeTraits||[])set.delete(t);
    for(const t of override.addTraits||[])set.add(t);
    const frontlineClass=FRONTLINE_CLASSES.includes(override.frontlineClass)?override.frontlineClass:base.frontlineClass;
    set.delete("frontline");
    if(frontlineClass!=="none")set.add("frontline");
    const traits=[...set];
    const hardCC=override.hardCC===true;
    const softCC=traits.includes("cc")&&!hardCC;
    return Object.freeze({
      name,archetype,frontlineClass,frontlineAnchor:frontlineClass==="anchor",
      secondaryFrontline:frontlineClass==="secondary",traits:Object.freeze(traits),
      engage:traits.includes("engage"),hardCC,softCC,crowdControl:traits.includes("cc"),
      peel:traits.includes("peel"),disengage:override.disengage===true,
      antiDive:override.antiDive===true,shield:override.shield===true,
      sustain:traits.includes("sustain"),durable:traits.includes("durable"),
      support:traits.includes("support"),utility:traits.includes("utility"),
      damage:traits.includes("damage")||traits.includes("burst")||traits.includes("dps"),
      poke:traits.includes("poke"),waveclear:traits.includes("waveclear"),
      mobility:traits.includes("mobility"),splitpush:traits.includes("splitpush"),
      evidence:Object.hasOwn(HERO_OVERRIDES,name)?"hero-specific override":"archetype estimate"
    });
  }
  function traits(input){return [...get(input).traits]}
  function frontlineClass(input){return get(input).frontlineClass}
  function audit(heroes=catalogue){
    const list=(Array.isArray(heroes)?heroes:[]).map(h=>get(h));
    return {version:VERSION,heroCount:list.length,profiled:list.length,
      anchorCount:list.filter(p=>p.frontlineAnchor).length,
      secondaryFrontlineCount:list.filter(p=>p.secondaryFrontline).length,
      archetypeEstimateCount:list.filter(p=>p.evidence==="archetype estimate").length,
      heroSpecificCount:list.filter(p=>p.evidence==="hero-specific override").length,
      missing:list.filter(p=>!p.name||!ARCHETYPES[p.archetype]).map(p=>p.name||"(unnamed)")};
  }
  return Object.freeze({VERSION,FRONTLINE_CLASSES,ARCHETYPES,HERO_OVERRIDES,initialize,get,traits,frontlineClass,canonicalName,audit});
});
