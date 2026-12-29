/* v0.18.0: draft compatibility screen, not a win predictor. */
(function(root){
"use strict";
const ROLES=["Clash Lane","Jungle","Mid Lane","Farm Lane"];
const ANCHORS=new Set(["Dun","Lian Po","Ata","Flowborn (Tank)","Bai Qi","Xiang Yu","Liu Bang","Zhang Fei","Dunshan"]);
const KNOWN_DIVE=new Set(["Lam","Jing","Han Xin","Butterfly","Nakoruru","Wukong","Arke","Sima Yi","Gao Changgong","Li Bai","Zilong"]);
const PATCH_DATE="2026-10-21";
const OFFICIAL_SOURCE="https://www.honorofkings.com/global-en/news-detail.html?content_id=aca43154a906da4284abe1ea47fe9521f856&father_content_id=aca43154a906da4284abe1ea47fe9521f856&sid=576";
const PATCH={
 "Sun Ce":{direction:"Buff",impact:"Reassess Clash/Jungle engage and damage"},
 "Yuhuan":{direction:"Buff",impact:"Reassess sustain and conditional Roam viability"},
 "Lady Sun":{direction:"Buff",impact:"Reassess Farm Lane damage and protection needs"},
 "Arke":{direction:"Buff",impact:"Reassess assassin dive threats and Jungle priority"},
 "Zilong":{direction:"Adjusted",impact:"Recheck engage, damage and Jungle reliability"},
 "Lian Po":{direction:"Adjusted",impact:"Recheck frontline reliability"},
 "Dun":{direction:"Adjusted",impact:"Recheck Clash/Roam initiation and durability"},
 "Dunshan":{direction:"New hero · HoK Hub S-tier",impact:"Vanguard Tank Roam; provisional post-release evaluation, validate projectile block, displacement and tower protection"}
};
const has=(h,t)=>(h.traits||[]).includes(t);
 const profileOf=h=>{
  if(h?.profile&&h.profile.frontlineClass)return h.profile;
  if(root.HOKHeroProfiles?.get)return root.HOKHeroProfiles.get(h);
  const frontlineClass=h?.frontlineClass||(has(h,"frontline")?(/Tank/.test(h?.archetype||"")?"anchor":"secondary"):"none");
  return {frontlineClass,frontlineAnchor:frontlineClass==="anchor",secondaryFrontline:frontlineClass==="secondary",hardCC:false};
 };
 const numberWith=(a,t)=>a.filter(x=>has(x,t)).length;
function roleCoverage(allies){
 const aa=(allies||[]).filter(Boolean);
 if(aa.length>4)return{status:"invalid",reason:"Five allied entries are present. For a Roam pick, enter only the other four teammates; leave your own hero unentered.",assignments:[]};
 if(new Set(aa.map(x=>x.name)).size!==aa.length)return{status:"invalid",reason:"Duplicate teammates cannot satisfy different lane assignments.",assignments:[]};
 if(aa.length<4)return{status:"incomplete",reason:aa.length+"/4 teammates entered. Cannot confirm full Clash/Jungle/Mid/Farm coverage.",assignments:[]};
 const solutions=[];
 function match(i,used,entries){
   if(i===aa.length){solutions.push(entries);return}
   const h=aa[i],lanes=Array.isArray(h.lanes)&&h.lanes.length?h.lanes:[h.lane];
   for(const lane of ROLES){
     if(!used.has(lane)&&lanes.includes(lane)){
       match(i+1,new Set([...used,lane]),[...entries,{name:h.name,lane,primary:h.lane===lane}]);
     }
   }
 }
 match(0,new Set(),[]);
 if(!solutions.length)return{status:"invalid",reason:"The four entered heroes cannot fill Clash, Jungle, Mid, and Farm using documented roles. Check teammate lane assignments.",assignments:[]};
 const primary=solutions.find(x=>x.every(y=>y.primary));
 if(primary)return{status:"primary",reason:"All four teammate lanes can be filled using primary roles (assignments not independently confirmed).",assignments:primary};
 const best=[...solutions].sort((x,y)=>y.filter(e=>e.primary).length-x.filter(e=>e.primary).length)[0];
 return{status:"flex-unconfirmed",reason:"Lane coverage depends on unconfirmed flex-role assignments: "+best.filter(e=>!e.primary).map(e=>e.name+" → "+e.lane).join(", ")+".",assignments:best};
}
function safety(candidate,allies,enemies,{blind=false,hardCounter=false}={}){
  const cs=candidate?.traits||[],candidateProfile=profileOf(candidate);
  if(candidateProfile.frontlineClass==="anchor")return{status:"frontline",reasons:["Frontline anchor Roamer; ordinary draft ranking applies (not a win guarantee)."],complete:false,anchor:true};
  const aa=(allies||[]).filter(Boolean),ee=blind?[]:(enemies||[]).filter(Boolean);
  const role=roleCoverage(aa),reasons=[],n=t=>numberWith(aa,t);
  const anchor=aa.filter(h=>profileOf(h).frontlineClass==="anchor").length;
  const secondary=aa.filter(h=>profileOf(h).frontlineClass==="secondary").length;
  const dive=ee.filter(h=>has(h,"assassin")||KNOWN_DIVE.has(h.name)).length;
  const cc=n("cc")+(cs.includes("cc")?1:0),peel=n("peel")+(cs.includes("peel")?1:0);
  const damage=aa.filter(h=>["DPS Marksman","Nimble Marksman","Artillery Marksman","Control Mage","Artillery Mage","Formation Mage","Ambush Mage","Burst Assassin","Roving Assassin","Assassin Fighter","Duelist Fighter","Heavy Fighter","Berserker","Charger"].includes(h.archetype)||has(h,"damage")||has(h,"dps")||has(h,"burst")).length;
  const physical=aa.some(h=>h.lane==="Farm Lane"&&/Marksman/.test(h.archetype)||["Assassin Fighter","Heavy Fighter","Berserker","Roving Assassin","Burst Assassin"].includes(h.archetype));
  const magic=aa.some(h=>/Mage/.test(h.archetype));
  const complete=role.status==="primary"&&!blind&&ee.length===5;
  const info={role,complete,anchor,secondary,dive,reasons,candidateFrontlineClass:candidateProfile.frontlineClass};
  if(role.status==="invalid"){reasons.push(role.reason);return{...info,status:"rejected"}}
  if(role.status==="incomplete"){reasons.push(role.reason,"Insufficient information for an automatic non-tank Roam recommendation.");return{...info,status:"insufficient"}}
  if(role.status==="flex-unconfirmed"){reasons.push(role.reason,"Confirm the teammate's assigned flex lane before considering a non-anchor Roamer.");return{...info,status:"manual-review"}}
  const issues=[];
  if(anchor<1)issues.push("No verified durable frontline anchor.");
  if(secondary>0&&anchor<1)issues.push("Bruiser durability is present, but secondary frontline heroes do not replace a dedicated tank anchor.");
  if(n("engage")<1)issues.push("Allied initiation is too weak for this team-dependent Roam pick.");
  if(cc<2)issues.push("Insufficient reliable crowd control across allies and proposed Roamer.");
  if(damage<2||!physical||!magic)issues.push("Damage distribution requires review; viable physical/magic pressure has not been established.");
  if(peel<1)issues.push("No identified ally protection or disengagement for vulnerable carries.");
  if(dive>=2&&anchor<2)issues.push("Heavy enemy dive with only one frontline anchor; the Roam pick needs specialist review.");
  if(hardCounter)issues.push("Known counter or matchup warnings against the proposed Roamer.");
  if(issues.length){reasons.push(...issues);return{...info,status:"rejected"}}
  reasons.push(role.reason);
  if(anchor===1)reasons.push("One frontline anchor: limited margin for positioning mistakes or concentrated enemy damage.");
  else reasons.push("Multiple frontline anchors are present.");
  if(secondary>0)reasons.push("Secondary frontline presence is tracked separately from the tank anchor.");
  if(blind)reasons.push("Enemy composition is hidden; only ally structure can be screened.");
  else if(ee.length<5)reasons.push("Enemy lineup incomplete ("+ee.length+"/5). Counter exposure unknown.");
  else reasons.push("Enemy champions are visible, but hero-specific matchup data remain provisional.");
  reasons.push("Composition screening is advisory and cannot guarantee match outcomes.");
  if(blind)return{...info,status:"ally-compatible"};
  if(!complete)return{...info,status:"conditional"};
  return{...info,status:"recommended"};
 }
root.HOKDraftSafety=Object.freeze({safety,roleCoverage,PATCH,PATCH_DATE,OFFICIAL_SOURCE});
})(typeof window!=="undefined"?window:globalThis);
