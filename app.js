
"use strict";
const ROLE_LANES=["Clash Lane","Jungle","Mid Lane","Farm Lane","Roam"];
const ROLE_CHOICES=[...ROLE_LANES,"Versatile"];
const isRoleLane=value=>ROLE_LANES.includes(value);
const CAMP_BRIDGE_BOOKMARKLET="javascript:(()=>{if(window.__HOK_DRAFT_SYNC_BRIDGE){alert(\"HoK Sync is already armed on this Camp page.\");return}window.__HOK_DRAFT_SYNC_BRIDGE=1;const END=\"/api/game/user/getprofileherolist\";const qs=new URLSearchParams((location.hash.split(\"?\")[1]||\"\"));const uid=qs.get(\"visitor_id\")||prompt(\"Enter the HoK UID to sync:\");if(!uid){window.__HOK_DRAFT_SYNC_BRIDGE=0;return}const safe=j=>{const d=j&&j.data;if(!d||!Array.isArray(d.heroList))return null;return{version:1,source:\"camp-bridge\",capturedAt:Date.now(),uid:String((d.userBasicInfo&&d.userBasicInfo.uid)||uid),characName:String((d.userBasicInfo&&d.userBasicInfo.characName)||\"\"),heroList:d.heroList.map(x=>({heroId:x.heroId,heroName:x.heroName,fightValue:x.fightValue,fightChange:x.fightChange,totalCnt:x.totalCnt,winRate:x.winRate,score:x.score,skilledLevel:x.skilledLevel,honorTitle:x.honorTitle,branchType:x.branchType}))}};const finish=j=>{if(window.__HOK_DRAFT_SYNC_DONE)return;const s=safe(j);if(!s)return;window.__HOK_DRAFT_SYNC_DONE=1;let sent=false;try{if(window.opener&&!window.opener.closed){window.opener.postMessage({type:\"HOK_CAMP_BRIDGE\",payload:s},\"*\");sent=true}}catch(e){}if(!sent){try{const b=new Blob([JSON.stringify(s,null,2)],{type:\"application/json\"}),a=document.createElement(\"a\");a.href=URL.createObjectURL(b);a.download=\"hok-camp-sync-\"+s.uid+\".json\";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}catch(e){}}alert(\"HoK Sync captured \"+s.heroList.length+\" hero records. \"+(sent?\"Return to the Draft Assistant tab.\":\"A small sync JSON file was downloaded; import it in the Power tab.\"))};const F=window.fetch;window.fetch=function(...a){return F.apply(this,a).then(r=>{try{const z=String((a[0]&&a[0].url)||a[0]||r.url||\"\");if(z.includes(END))r.clone().json().then(finish).catch(()=>{})}catch(e){}return r})};const O=XMLHttpRequest.prototype.open,S=XMLHttpRequest.prototype.send;XMLHttpRequest.prototype.open=function(m,z,...r){this.__hokDraftSyncUrl=String(z||\"\");return O.call(this,m,z,...r)};XMLHttpRequest.prototype.send=function(...a){if((this.__hokDraftSyncUrl||\"\").includes(END))this.addEventListener(\"load\",()=>{try{finish(JSON.parse(this.responseText))}catch(e){}},{once:true});return S.apply(this,a)};const dst=\"#/settings/personal-homepage?userType=3&visitor_id=\"+encodeURIComponent(uid);if(location.hash===dst){location.hash=\"#/battle-record?tab=battle\";setTimeout(()=>{location.hash=dst},800)}else{location.hash=dst}alert(\"HoK Sync is armed. Camp will open your profile. If it does not capture automatically, open your profile / hero-stats view without refreshing the page.\")})()";
const HEROES=[{"n":"Agudo","lane":"Jungle","tier":"C","archetype":"Tank Marksman","aliases":[]},{"n":"Alessio","lane":"Farm Lane","tier":"B","archetype":"Nimble Marksman","aliases":[]},{"n":"Allain","lane":"Clash Lane","tier":"C","archetype":"Berserker","aliases":[]},{"n":"Angela","lane":"Mid Lane","tier":"S","archetype":"Artillery Mage","aliases":[]},{"n":"Annette","lane":"Roam","tier":"C","archetype":"Defensive Support","aliases":[]},{"n":"Ao'yin","lane":"Farm Lane","tier":"S","archetype":"Artillery Marksman","aliases":["Loong","Ao Yin"]},{"n":"Arke","lane":"Jungle","tier":"B","archetype":"Burst Assassin","aliases":[]},{"n":"Arli","lane":"Farm Lane","tier":"B","archetype":"Nimble Marksman","aliases":["Gongsun Li"]},{"n":"Arthur","lane":"Clash Lane","tier":"B","archetype":"Charger","aliases":[],"secondaryLanes":["Jungle"]},{"n":"Ata","lane":"Clash Lane","tier":"C","archetype":"Vanguard Tank","aliases":[],"secondaryLanes":["Roam","Jungle"]},{"n":"Athena","lane":"Jungle","tier":"C","archetype":"Assassin Fighter","aliases":[]},{"n":"Augran","lane":"Jungle","tier":"S","archetype":"Assassin Fighter","aliases":[],"secondaryLanes":["Clash Lane"]},{"n":"Bai Qi","lane":"Clash Lane","tier":"C","archetype":"Vanguard Tank","aliases":[],"secondaryLanes":["Roam"]},{"n":"Biron","lane":"Clash Lane","tier":"B","archetype":"Heavy Fighter","aliases":[]},{"n":"Butterfly","lane":"Jungle","tier":"C","archetype":"Assassin Fighter","aliases":[]},{"n":"Cai Yan","lane":"Roam","tier":"S","archetype":"Buff Support","aliases":[]},{"n":"Chano","lane":"Farm Lane","tier":"B","archetype":"Artillery Marksman","aliases":[],"secondaryLanes":["Jungle"]},{"n":"Charlotte","lane":"Clash Lane","tier":"B","archetype":"Charger","aliases":[],"secondaryLanes":["Jungle"]},{"n":"Chicha","lane":"Clash Lane","tier":"A","archetype":"Charger","aliases":[],"secondaryLanes":["Jungle","Farm Lane"]},{"n":"Cirrus","lane":"Jungle","tier":"C","archetype":"Burst Assassin","aliases":[]},{"n":"Consort Yu","lane":"Farm Lane","tier":"A","archetype":"DPS Marksman","aliases":[]},{"n":"Da Qiao","lane":"Roam","tier":"A","archetype":"Tactical Support","aliases":["Diao Qiao","DiaoQiao","大乔"],"secondaryLanes":["Mid Lane"]},{"n":"Daji","lane":"Mid Lane","tier":"S","archetype":"Artillery Mage","aliases":[]},{"n":"Devara","lane":"Clash Lane","tier":"B","archetype":"Berserker","aliases":[]},{"n":"Dharma","lane":"Clash Lane","tier":"C","archetype":"Charger","aliases":[],"secondaryLanes":["Roam","Jungle"]},{"n":"Di Renjie","lane":"Farm Lane","tier":"B","archetype":"DPS Marksman","aliases":[]},{"n":"Dian Wei","lane":"Jungle","tier":"B","archetype":"Berserker","aliases":[]},{"n":"Diaochan","lane":"Mid Lane","tier":"B","archetype":"Formation Mage","aliases":[],"secondaryLanes":["Clash Lane"]},{"n":"Dolia","lane":"Roam","tier":"S","archetype":"Buff Support","aliases":[]},{"n":"Donghuang","lane":"Roam","tier":"A","archetype":"Offensive Support","aliases":[],"secondaryLanes":["Clash Lane"]},{"n":"Dr Bian","lane":"Mid Lane","tier":"C","archetype":"Formation Mage","aliases":[]},{"n":"Dun","lane":"Clash Lane","tier":"A","archetype":"Guardian Tank","aliases":[],"secondaryLanes":["Roam"]},{"n":"Dunshan","lane":"Roam","tier":"S","archetype":"Vanguard Tank","aliases":["Shield Eternal","盾山"]},{"n":"Dyadia","lane":"Roam","tier":"A","archetype":"Buff Support","aliases":[]},{"n":"Erin","lane":"Farm Lane","tier":"A","archetype":"Nimble Marksman","aliases":[]},{"n":"Fang","lane":"Farm Lane","tier":"B","archetype":"Artillery Marksman","aliases":[],"secondaryLanes":["Jungle"]},{"n":"Fatih","lane":"Clash Lane","tier":"C","archetype":"Berserker","aliases":[],"secondaryLanes":["Jungle"]},{"n":"Feyd","lane":"Jungle","tier":"B","archetype":"Roving Assassin","aliases":[]},{"n":"Florentino","lane":"Clash Lane","tier":"A","archetype":"Duelist Fighter","aliases":[]},{"n":"Flowborn (Assassin)","lane":"Jungle","tier":"A","archetype":"Roving Assassin","aliases":["Flowborn Assassin"]},{"n":"Flowborn (Mage)","lane":"Mid Lane","tier":"C","archetype":"Artillery Mage","aliases":["Flowborn Mage"]},{"n":"Flowborn (Marksman)","lane":"Farm Lane","tier":"B","archetype":"Nimble Marksman","aliases":["Flowborn Marksman"]},{"n":"Flowborn (Roamer)","lane":"Roam","tier":"B","archetype":"Buff Support","aliases":["Flowborn Support","Flowborn Roam"]},{"n":"Flowborn (Tank)","lane":"Clash Lane","tier":"C","archetype":"Vanguard Tank","aliases":["Flowborn Tank"],"secondaryLanes":["Roam","Jungle"]},{"n":"Fuzi","lane":"Clash Lane","tier":"C","archetype":"Berserker","aliases":[]},{"n":"Gan & Mo","lane":"Mid Lane","tier":"C","archetype":"Artillery Mage","aliases":[]},{"n":"Gao","lane":"Mid Lane","tier":"C","archetype":"Formation Mage","aliases":[]},{"n":"Gao Changgong","lane":"Jungle","tier":"A","archetype":"Burst Assassin","aliases":["Prince of Lanling","Lanling"]},{"n":"Garo","lane":"Farm Lane","tier":"A","archetype":"DPS Marksman","aliases":[]},{"n":"Garuda","lane":"Mid Lane","tier":"B","archetype":"Artillery Mage","aliases":[]},{"n":"Guan Yu","lane":"Clash Lane","tier":"C","archetype":"Charger","aliases":[],"secondaryLanes":["Roam"]},{"n":"Guiguzi","lane":"Roam","tier":"C","archetype":"Offensive Support","aliases":[]},{"n":"Han Xin","lane":"Jungle","tier":"C","archetype":"Roving Assassin","aliases":[]},{"n":"Haya","lane":"Mid Lane","tier":"S","archetype":"Artillery Mage","aliases":[]},{"n":"Heino","lane":"Mid Lane","tier":"B","archetype":"Formation Mage","aliases":[],"secondaryLanes":["Clash Lane"]},{"n":"Hou Yi","lane":"Farm Lane","tier":"S","archetype":"DPS Marksman","aliases":[]},{"n":"Huang Zhong","lane":"Farm Lane","tier":"C","archetype":"DPS Marksman","aliases":[]},{"n":"Jing","lane":"Jungle","tier":"C","archetype":"Roving Assassin","aliases":[]},{"n":"Kaizer","lane":"Clash Lane","tier":"A","archetype":"Assassin Fighter","aliases":["Kai"],"secondaryLanes":["Jungle"]},{"n":"Kongming","lane":"Mid Lane","tier":"A","archetype":"Ambush Mage","aliases":["Kong Ming"],"secondaryLanes":["Jungle"]},{"n":"Kui","lane":"Roam","tier":"B","archetype":"Offensive Support","aliases":[]},{"n":"Lady Sun","lane":"Farm Lane","tier":"A","archetype":"Artillery Marksman","aliases":[]},{"n":"Lady Zhen","lane":"Mid Lane","tier":"B","archetype":"Control Mage","aliases":["Princess Zhen"]},{"n":"Lam","lane":"Jungle","tier":"A","archetype":"Roving Assassin","aliases":[]},{"n":"Lapulapu","lane":"Roam","tier":"C","archetype":"Defensive Support","aliases":[],"secondaryLanes":["Clash Lane"]},{"n":"Li Bai","lane":"Jungle","tier":"C","archetype":"Roving Assassin","aliases":[]},{"n":"Li Xin","lane":"Clash Lane","tier":"S","archetype":"Berserker","aliases":[]},{"n":"Lian Po","lane":"Clash Lane","tier":"B","archetype":"Vanguard Tank","aliases":[],"secondaryLanes":["Roam"]},{"n":"Liang","lane":"Mid Lane","tier":"S","archetype":"Control Mage","aliases":[],"secondaryLanes":["Roam"]},{"n":"Liu Bang","lane":"Clash Lane","tier":"C","archetype":"Guardian Tank","aliases":[],"secondaryLanes":["Roam"]},{"n":"Liu Bei","lane":"Jungle","tier":"C","archetype":"Berserker","aliases":[]},{"n":"Liu Shan","lane":"Roam","tier":"B","archetype":"Tactical Support","aliases":[]},{"n":"Lorion","lane":"Mid Lane","tier":"C","archetype":"Formation Mage","aliases":[]},{"n":"Lu Bu","lane":"Clash Lane","tier":"B","archetype":"Heavy Fighter","aliases":[]},{"n":"Luara","lane":"Farm Lane","tier":"A","archetype":"DPS Marksman","aliases":[]},{"n":"Luban No.7","lane":"Farm Lane","tier":"A","archetype":"DPS Marksman","aliases":[]},{"n":"Luna","lane":"Jungle","tier":"C","archetype":"Charger","aliases":[]},{"n":"Mai Shiranui","lane":"Mid Lane","tier":"B","archetype":"Ambush Mage","aliases":[]},{"n":"Marco Polo","lane":"Farm Lane","tier":"A","archetype":"Nimble Marksman","aliases":[]},{"n":"Mayene","lane":"Clash Lane","tier":"C","archetype":"Charger","aliases":[],"secondaryLanes":["Jungle"]},{"n":"Meng Ya","lane":"Farm Lane","tier":"C","archetype":"DPS Marksman","aliases":[]},{"n":"Menki","lane":"Jungle","tier":"C","archetype":"Formation Mage","aliases":[],"secondaryLanes":["Clash Lane"]},{"n":"Meowsen","lane":"Mid Lane","tier":"B","archetype":"Artillery Mage","aliases":["CatBoom","Catboom","Katboom","Shen Mengxi","沈梦溪"]},{"n":"Mi Yue","lane":"Clash Lane","tier":"B","archetype":"Formation Mage","aliases":[],"secondaryLanes":["Jungle"]},{"n":"Milady","lane":"Mid Lane","tier":"S","archetype":"Formation Mage","aliases":[]},{"n":"Ming","lane":"Roam","tier":"C","archetype":"Buff Support","aliases":[]},{"n":"Mozi","lane":"Mid Lane","tier":"A","archetype":"Control Mage","aliases":[],"secondaryLanes":["Roam"]},{"n":"Mulan","lane":"Clash Lane","tier":"C","archetype":"Assassin Fighter","aliases":[]},{"n":"Musashi","lane":"Jungle","tier":"B","archetype":"Assassin Fighter","aliases":[],"secondaryLanes":["Clash Lane"]},{"n":"Nakoruru","lane":"Jungle","tier":"C","archetype":"Burst Assassin","aliases":[]},{"n":"Nezha","lane":"Clash Lane","tier":"C","archetype":"Charger","aliases":[]},{"n":"Nuwa","lane":"Mid Lane","tier":"A","archetype":"Artillery Mage","aliases":[]},{"n":"Pei","lane":"Jungle","tier":"C","archetype":"Roving Assassin","aliases":[]},{"n":"Sakeer","lane":"Roam","tier":"C","archetype":"Buff Support","aliases":[]},{"n":"Shangguan","lane":"Mid Lane","tier":"C","archetype":"Ambush Mage","aliases":[]},{"n":"Shi","lane":"Mid Lane","tier":"B","archetype":"Control Mage","aliases":[],"secondaryLanes":["Roam"]},{"n":"Shouyue","lane":"Farm Lane","tier":"B","archetype":"Artillery Marksman","aliases":[]},{"n":"Sima Yi","lane":"Jungle","tier":"C","archetype":"Burst Assassin","aliases":[],"secondaryLanes":["Mid Lane"]},{"n":"Sun Bin","lane":"Roam","tier":"C","archetype":"Tactical Support","aliases":[]},{"n":"Sun Ce","lane":"Clash Lane","tier":"B","archetype":"Charger","aliases":[],"secondaryLanes":["Jungle"]},{"n":"Ukyo Tachibana","lane":"Jungle","tier":"C","archetype":"Assassin Fighter","aliases":[],"secondaryLanes":["Clash Lane"]},{"n":"Umbrosa","lane":"Clash Lane","tier":"B","archetype":"Charger","aliases":["Umbrossa"],"secondaryLanes":["Jungle"]},{"n":"Wang Wei","lane":"Mid Lane","tier":"B","archetype":"Control Mage","aliases":["Mist Sage","Wangwei","王维","王維"]},{"n":"Wang Zhaojun","lane":"Mid Lane","tier":"A","archetype":"Control Mage","aliases":["Princess Frost"],"secondaryLanes":["Roam"]},{"n":"Wukong","lane":"Jungle","tier":"A","archetype":"Burst Assassin","aliases":[]},{"n":"Wuyan","lane":"Clash Lane","tier":"C","archetype":"Heavy Fighter","aliases":[],"secondaryLanes":["Jungle"]},{"n":"Xiang Yu","lane":"Clash Lane","tier":"B","archetype":"Guardian Tank","aliases":[],"secondaryLanes":["Roam"]},{"n":"Xiao Qiao","lane":"Mid Lane","tier":"A","archetype":"Artillery Mage","aliases":[]},{"n":"Xuance","lane":"Jungle","tier":"B","archetype":"Roving Assassin","aliases":[]},{"n":"Yang Jian","lane":"Clash Lane","tier":"C","archetype":"Assassin Fighter","aliases":[],"secondaryLanes":["Jungle"]},{"n":"Yango","lane":"Clash Lane","tier":"C","archetype":"Roving Assassin","aliases":[],"secondaryLanes":["Jungle"]},{"n":"Yao","lane":"Jungle","tier":"C","archetype":"Assassin Fighter","aliases":[],"secondaryLanes":["Clash Lane"]},{"n":"Yaria","lane":"Roam","tier":"A","archetype":"Buff Support","aliases":[]},{"n":"Ying","lane":"Jungle","tier":"C","archetype":"Assassin Fighter","aliases":[]},{"n":"Yixing","lane":"Mid Lane","tier":"B","archetype":"Formation Mage","aliases":[]},{"n":"Yuhuan","lane":"Mid Lane","tier":"C","archetype":"Formation Mage","aliases":[],"secondaryLanes":["Roam"]},{"n":"Zhang Fei","lane":"Roam","tier":"B","archetype":"Defensive Support","aliases":[]},{"n":"Zhou Yu","lane":"Mid Lane","tier":"C","archetype":"Formation Mage","aliases":[]},{"n":"Zhuangzi","lane":"Roam","tier":"B","archetype":"Defensive Support","aliases":[],"secondaryLanes":["Clash Lane"]},{"n":"Zilong","lane":"Jungle","tier":"B","archetype":"Assassin Fighter","aliases":[]},{"n":"Ziya","lane":"Mid Lane","tier":"C","archetype":"Artillery Mage","aliases":[],"secondaryLanes":["Roam"]}];
if(window.HOKHeroClasses){const classAudit=window.HOKHeroClasses.apply(HEROES);if(classAudit.missing.length)console.warn("Challenge class metadata missing:",classAudit.missing)}
const META_SNAPSHOT="2026-12-25";
const STORAGE="hokDraftAssistantV01";
const DATA_SCHEMA_VERSION=162;
const RECOVERY_KEY="hokDraftAssistantRecoveryV162";
const PRE_MIGRATION_KEY="hokDraftAssistantPreMigrationV162";
const DIAG_LIMIT=80;
let extensionSyncState={state:"READY",updatedAt:Date.now(),message:"Ready"};
const DEFAULT_OWNED=["Dun","Allain","Lian Po","Kaizer","Marco Polo","Hou Yi","Lady Sun","Angela","Daji","Wang Zhaojun","Lam","Zhang Fei","Biron","Sun Ce"];
let state;
try{state=JSON.parse(localStorage.getItem(STORAGE)||"null")}catch(e){state=null}
if(!state||!Array.isArray(state.accounts)||!state.accounts.length)state={accounts:[{id:"main",name:"Main Account",owned:[...DEFAULT_OWNED]}],active:"main",role:"Clash Lane",rolePreference:"Clash Lane",versatileAssignedRole:"",rank:"Platinum",myPick:null,offMetaLaneMode:false,allies:[null,null,null,null,null],enemies:[null,null,null,null,null],bans:[null,null,null,null,null]};
if(!state.rank)state.rank="Platinum";
if(!["red","blue"].includes(state.draftSide))state.draftSide="red";
for(const k of ["allies","enemies","bans"]){if(!Array.isArray(state[k])||state[k].length!==5)state[k]=[null,null,null,null,null];state[k]=state[k].map(x=>x==="Princess Frost"?"Wang Zhaojun":x)}
for(const a of state.accounts){
  if(!Array.isArray(a.owned))a.owned=[];
  a.owned=a.owned.map(x=>x==="Princess Frost"?"Wang Zhaojun":x).filter((x,i,arr)=>arr.indexOf(x)===i);
  if(typeof a.uid!=="string")a.uid="";
  if(!a.heroPower||typeof a.heroPower!=="object")a.heroPower={};
  if(!Array.isArray(a.syncHistory))a.syncHistory=[];
  if(!a.workspace||typeof a.workspace!=="object"){
    const legacyActive=a.id===state.active;
    a.workspace={rank:legacyActive?state.rank:"Platinum",role:legacyActive?(state.role||"Clash Lane"):"Clash Lane",rolePreference:legacyActive?(state.role||"Clash Lane"):"Clash Lane",versatileAssignedRole:"",myPick:legacyActive?(state.myPick||null):null,allies:legacyActive?[...state.allies]:[null,null,null,null,null],enemies:legacyActive?[...state.enemies]:[null,null,null,null,null],bans:legacyActive?[...state.bans]:[null,null,null,null,null],offMetaLaneMode:legacyActive?!!state.offMetaLaneMode:false,challengeMode:false,challengeRankBand:"auto",draftSide:"red"};
  }
  if(!["Gold","Platinum","Diamond","Master","Grandmaster"].includes(a.workspace.rank))a.workspace.rank="Platinum";
  if(!isRoleLane(a.workspace.role))a.workspace.role="Clash Lane";
   if(!ROLE_CHOICES.includes(a.workspace.rolePreference))a.workspace.rolePreference=a.workspace.role;
   if(a.workspace.rolePreference==="Versatile"){
     if(!isRoleLane(a.workspace.versatileAssignedRole))a.workspace.versatileAssignedRole="";
     else a.workspace.role=a.workspace.versatileAssignedRole;
   }else{a.workspace.rolePreference=a.workspace.role;a.workspace.versatileAssignedRole="";}
  if(typeof a.workspace.offMetaLaneMode!=="boolean")a.workspace.offMetaLaneMode=false;
  if(typeof a.workspace.challengeMode!=="boolean")a.workspace.challengeMode=false;
   if(a.workspace.challengeMode&&a.workspace.rolePreference==="Versatile"){
     a.workspace.role=isRoleLane(a.workspace.versatileAssignedRole)&&["Roam","Mid Lane"].includes(a.workspace.versatileAssignedRole)?a.workspace.versatileAssignedRole:"Roam";
     a.workspace.rolePreference=a.workspace.role;a.workspace.versatileAssignedRole="";
   }
  if(!["auto","gold-platinum","diamond-low","diamond-high","master-grandmaster"].includes(a.workspace.challengeRankBand))a.workspace.challengeRankBand="auto";
   if(!["red","blue"].includes(a.workspace.draftSide))a.workspace.draftSide="red";
  for(const k of ["allies","enemies","bans"]){if(!Array.isArray(a.workspace[k])||a.workspace[k].length!==5)a.workspace[k]=[null,null,null,null,null];}
  if(typeof a.workspace.myPick!=="string")a.workspace.myPick=null;
}
{const activeProfile=state.accounts.find(a=>a.id===state.active)||state.accounts[0];state.active=activeProfile.id;state.rank=activeProfile.workspace.rank;state.role=activeProfile.workspace.role;state.rolePreference=activeProfile.workspace.rolePreference||state.role;state.versatileAssignedRole=activeProfile.workspace.versatileAssignedRole||"";if(state.rolePreference==="Versatile"&&isRoleLane(state.versatileAssignedRole))state.role=state.versatileAssignedRole;state.myPick=activeProfile.workspace.myPick||null;state.offMetaLaneMode=!!activeProfile.workspace.offMetaLaneMode;state.challengeMode=!!activeProfile.workspace.challengeMode;state.challengeRankBand=activeProfile.workspace.challengeRankBand||"auto";if(state.challengeMode&&!["Roam","Mid Lane"].includes(state.role)){state.role="Roam";state.rolePreference="Roam";state.versatileAssignedRole=""}state.draftSide=activeProfile.workspace.draftSide==="blue"?"blue":"red";state.allies=[...activeProfile.workspace.allies];state.enemies=[...activeProfile.workspace.enemies];state.bans=[...activeProfile.workspace.bans];}
if(Number(state.schemaVersion||0)<DATA_SCHEMA_VERSION){
  try{localStorage.setItem(PRE_MIGRATION_KEY,JSON.stringify({savedAt:Date.now(),fromVersion:Number(state.schemaVersion||0),state}))}catch(e){}
  state.schemaVersion=DATA_SCHEMA_VERSION;
}
for(const a of state.accounts){
  if(!a.powerDetails||typeof a.powerDetails!=="object")a.powerDetails={};
  if(!a.rankingTargets||typeof a.rankingTargets!=="object")a.rankingTargets={};
  if(!Array.isArray(a.extendedCaptures))a.extendedCaptures=[];
  if(!Array.isArray(a.diagnostics))a.diagnostics=[];
  if(!Array.isArray(a.syncHistory))a.syncHistory=[];
  if(!a.lastGoodSnapshot||typeof a.lastGoodSnapshot!=="object")a.lastGoodSnapshot=null;
}

const PHONE_DEVICE = typeof document!=="undefined" && !!document.documentElement?.classList?.contains("phone-device");
let isDraftAdvantageOpen=false,draftAdvantageModeKey="";
let picker={group:"allies",index:0},rosterFilter="All",powerLaneFilter="All",powerSort="highest";
let desktopPickerGroup="allies",desktopPickerIndex=0,desktopPickerLaneFilter="All",desktopPickerOwnedOnly=false,desktopPickerPage=1;
const DESKTOP_PICKER_PAGE_SIZE=18;
let touchDraftMode="myPick",touchDraftLane="All",touchDraftPage=0,touchDraftTarget=null;
const PHASES={intention:{seconds:20,total:"Pre-ban: ~15–20s",label:"intention",title:"Intention — decide your likely role/hero pool",text:"Use this window to set your role, confirm your account roster, and identify 2–3 safe candidates before bans begin."},ban:{seconds:30,total:"Ban phase: ~60–90s total",label:"ban turn",title:"Ban Turn — remove the biggest draft threat",text:"Use the enemy/ally context already entered. A ban turn is short, so prioritize high-impact threats rather than searching the full roster."},pick:{seconds:20,total:"Pick phase: up to ~200s total",label:"pick turn",title:"Pick Turn — make the decision, not the whole analysis",text:"Enter visible picks continuously. When your turn starts, the assistant should already have your best owned options ranked."},adjustment:{seconds:20,total:"Adjustment: 20s",label:"adjustment",title:"Adjustment — finalize the loadout and swaps",text:"Use the final window for teammate swaps, Arcana, and Challenger Spell checks. Hero recommendations are effectively locked at this point."}};
function isBlindRank(){return state.rank==="Gold"||state.rank==="Platinum"}
function isDraftRank(){return !isBlindRank()}
function isVersatileUnassigned(){return state.rolePreference==="Versatile"&&!isRoleLane(state.versatileAssignedRole)}
function visibleAllies(){return isBlindRank()?state.allies.slice(0,4):state.allies}

let draftPhase="pick",timerRemaining=20,timerRunning=false,timerHandle=null;
// Blind Pick's own 30-second decision clock; Date.now avoids background-tab timer drift.
let quickSeconds=30,quickDeadline=0,quickRunning=false,quickInterval=null,quickHeldNames=null;
function quickRemaining(){return quickRunning?Math.max(0,Math.ceil((quickDeadline-Date.now())/1000)):quickSeconds}
function quickReset(){quickSeconds=30;quickRunning=false;quickDeadline=0;quickHeldNames=null;if(quickInterval){clearInterval(quickInterval);quickInterval=null}renderQuickDecision()}
function quickTick(){if(!quickRunning)return;const sec=quickRemaining();if(sec<=10&&!quickHeldNames)holdQuickShortlist();if(sec===0){quickSeconds=0;quickRunning=false;if(quickInterval){clearInterval(quickInterval);quickInterval=null}}renderQuickDecision()}
function quickStartPause(){if(!isBlindRank())return;if(quickRunning){quickSeconds=quickRemaining();quickRunning=false;if(quickInterval){clearInterval(quickInterval);quickInterval=null}}else{if(quickSeconds<=0){quickSeconds=30;quickHeldNames=null}quickDeadline=Date.now()+quickSeconds*1000;quickRunning=true;quickInterval=setInterval(quickTick,250)}renderQuickDecision()}

const $=id=>document.getElementById(id);
const UI_SCALE_KEY="hokDraftUiScale";
function initialUiScale(){
  let saved=null;
  try{saved=localStorage.getItem(UI_SCALE_KEY)}catch(e){}
  if(saved&&["100","115","125","135"].includes(saved))return saved;
  return window.innerWidth>=801?"125":"100";
}
function applyUiScale(value){
  const v=["100","115","125","135"].includes(String(value))?String(value):"125";
  document.body.dataset.uiScale=v;
  const el=$("uiScale");if(el)el.value=v;
  try{localStorage.setItem(UI_SCALE_KEY,v)}catch(e){}
}
function renderThemeSwitcher(){
  const mode=window.hokThemeManager?.mode||"device";
  document.querySelectorAll("[data-theme-choice]").forEach(button=>{
    const selected=button.dataset.themeChoice===mode;
    button.classList.toggle("selected",selected);
    button.setAttribute("aria-pressed",String(selected));
  });
}
const acct=()=>state.accounts.find(a=>a.id===state.active)||state.accounts[0];
function snapshotWorkspace(){const a=acct();if(!a)return;a.workspace={rank:state.rank,role:state.role,rolePreference:state.rolePreference||state.role,versatileAssignedRole:state.versatileAssignedRole||"",myPick:state.myPick||null,offMetaLaneMode:!!state.offMetaLaneMode,challengeMode:!!state.challengeMode,challengeRankBand:state.challengeRankBand||"auto",draftSide:state.draftSide==="blue"?"blue":"red",allies:[...state.allies],enemies:[...state.enemies],bans:[...state.bans]}}
function loadWorkspace(a){if(!a)return;if(typeof quickReset==="function")quickReset();const w=a.workspace||{};state.rank=w.rank||"Platinum";state.role=w.role||"Clash Lane";state.rolePreference=ROLE_CHOICES.includes(w.rolePreference)?w.rolePreference:state.role;state.versatileAssignedRole=isRoleLane(w.versatileAssignedRole)?w.versatileAssignedRole:"";if(state.rolePreference==="Versatile"&&state.versatileAssignedRole)state.role=state.versatileAssignedRole;else if(state.rolePreference!=="Versatile"){state.rolePreference=state.role;state.versatileAssignedRole=""}state.myPick=w.myPick||null;state.offMetaLaneMode=!!w.offMetaLaneMode;state.challengeMode=!!w.challengeMode;state.challengeRankBand=w.challengeRankBand||"auto";if(state.challengeMode&&!["Roam","Mid Lane"].includes(state.role))state.role="Roam";if(state.challengeMode){state.rolePreference=state.role;state.versatileAssignedRole=""}if(state.challengeMode&&state.myPick&&!isMyPickRoleLegal(hero(state.myPick)))state.myPick=null;state.draftSide=w.draftSide==="blue"?"blue":"red";state.allies=Array.isArray(w.allies)?[...w.allies]:[null,null,null,null,null];state.enemies=Array.isArray(w.enemies)?[...w.enemies]:[null,null,null,null,null];state.bans=Array.isArray(w.bans)?[...w.bans]:[null,null,null,null,null];touchDraftMode="myPick";touchDraftTarget=null;touchDraftLane="All";touchDraftPage=0}
const save=()=>{snapshotWorkspace();try{localStorage.setItem(STORAGE,JSON.stringify(state))}catch(e){}};
function pushDiag(type,message,extra={}){
  const a=acct?.(); if(!a)return;
  if(!Array.isArray(a.diagnostics))a.diagnostics=[];
  a.diagnostics.push({ts:Date.now(),type:String(type||"info"),message:String(message||""),...extra});
  a.diagnostics=a.diagnostics.slice(-DIAG_LIMIT);
}
function extensionAvailable(){return typeof chrome!=="undefined"&&!!chrome.runtime?.id}
function safeNumber(v,min=-Infinity,max=Infinity){const n=Number(v);return Number.isFinite(n)&&n>=min&&n<=max?n:null}
function sanitizeUid(v){return String(v??"").replace(/[^\d]/g,"").slice(0,32)}
function makeSyncHash(heroList){return heroList.map(x=>`${x.heroId??x.heroName}:${Number(x.fightValue)||0}`).sort().join("|")}
function downloadJsonFile(name,obj){
  const blob=new Blob([JSON.stringify(obj,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob);
  if(extensionAvailable()&&chrome.downloads?.download){
    chrome.downloads.download({url,filename:name,saveAs:true},()=>setTimeout(()=>URL.revokeObjectURL(url),3000));
  }else{
    const a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
}
function backupPayload(){snapshotWorkspace();return{product:"HoK Solo Draft Assistant",schemaVersion:DATA_SCHEMA_VERSION,exportedAt:Date.now(),metaSnapshot:META_SNAPSHOT,state}}
function validateBackupObject(obj){
  if(!obj||typeof obj!=="object")throw new Error("Backup is not a JSON object.");
  const s=obj.state||obj;
  if(!Array.isArray(s.accounts)||!s.accounts.length)throw new Error("Backup has no account profiles.");
  if(s.accounts.length>20)throw new Error("Backup has an unexpected number of accounts.");
  for(const a of s.accounts){if(!a||typeof a!=="object"||typeof a.id!=="string"||!Array.isArray(a.owned))throw new Error("Backup account structure is invalid.");}
  return structuredClone(s);
}
function exportBackup(){downloadJsonFile(`hok-assistant-backup-${new Date().toISOString().slice(0,10)}.json`,backupPayload());$("backupStatus").textContent="Backup export prepared."}
async function restoreBackup(file){
  if(!file){$("backupStatus").textContent="Choose a backup JSON first.";return}
  try{
    const parsed=JSON.parse(await file.text()),incoming=validateBackupObject(parsed);
    const names=incoming.accounts.map(a=>a.name||a.id).join(", ");
    if(!confirm(`Restore ${incoming.accounts.length} account(s): ${names}? Your current state will be placed in the local recovery slot first.`))return;
    try{localStorage.setItem(RECOVERY_KEY,JSON.stringify({savedAt:Date.now(),state}))}catch(e){}
    incoming.schemaVersion=DATA_SCHEMA_VERSION;
    state=incoming;localStorage.setItem(STORAGE,JSON.stringify(state));location.reload();
  }catch(err){$("backupStatus").textContent="Restore rejected: "+(err?.message||String(err));}
}
function exportDiagnostics(){
  const safeAccounts=state.accounts.map(a=>({id:a.id,name:a.name,uidMasked:compactUid(a.uid),lastCampSyncAt:a.lastCampSyncAt||null,lastCampSyncCount:a.lastCampSyncCount||0,campSyncMethod:a.campSyncMethod||null,syncHistory:(a.syncHistory||[]).slice(-20),diagnostics:(a.diagnostics||[]).slice(-50),extendedEndpoints:(a.extendedCaptures||[]).slice(-20).map(x=>({ts:x.ts,endpoint:x.endpoint,kind:x.kind,keys:x.keys||[]}))}));
  downloadJsonFile(`hok-assistant-diagnostics-${new Date().toISOString().slice(0,10)}.json`,{schemaVersion:DATA_SCHEMA_VERSION,exportedAt:Date.now(),extensionSyncState,accounts:safeAccounts});
}
function syncStateLabel(s){return({READY:"Ready",OPENING_CAMP:"Opening Camp",WAITING_FOR_CAMP:"Waiting for Camp",CAPTURING_PROFILE:"Capturing Profile",CAPTURING_POWER:"Capturing Power",CAPTURING_RANKINGS:"Capturing Rankings",VALIDATING:"Validating",SAVING:"Saving",UPDATED:"Updated",LOGIN_REQUIRED:"Login Required",WRONG_ACCOUNT:"Wrong Account",TIMEOUT:"Timed Out",PARTIAL:"Partial Update",API_CHANGED:"Camp API Changed",PERMISSION_REQUIRED:"Permission Required",NETWORK_OFFLINE:"Offline",CAMP_CLOSED:"Camp Closed",FAILED:"Failed"})[s]||String(s||"Ready")}
const SYNC_STEPS=["OPENING_CAMP","WAITING_FOR_CAMP","CAPTURING_PROFILE","VALIDATING","SAVING","UPDATED"];
function renderSyncPipeline(){
  const root=$("syncPipeline");if(!root)return;
  const current=extensionSyncState?.state||"READY",fail=["LOGIN_REQUIRED","WRONG_ACCOUNT","TIMEOUT","PARTIAL","API_CHANGED","PERMISSION_REQUIRED","NETWORK_OFFLINE","CAMP_CLOSED","FAILED"].includes(current);
  const idx=SYNC_STEPS.indexOf(current);
  root.innerHTML=SYNC_STEPS.map((s,i)=>`<span class="sync-step ${fail&&i===Math.max(0,idx)?"fail":idx>=0&&i<idx?"done":s===current?"active":current==="UPDATED"?"done":""}">${esc(syncStateLabel(s))}</span>`).join("");
  const box=$("syncFailureBox");if(!box)return;
  box.innerHTML=fail?`<div class="sync-failure"><strong>${esc(syncStateLabel(current))}</strong>${esc(extensionSyncState.message||"The sync did not complete. Existing data was not erased.")}<div class="row"><button type="button" class="btn" id="retrySyncInline">Retry</button><button type="button" class="btn" id="diagInline">Export Diagnostics</button></div></div>`:"";
}
function setExtensionSyncState(s,message="",extra={}){
  extensionSyncState={...extensionSyncState,...extra,state:s,updatedAt:Date.now(),message:message||syncStateLabel(s)};
  renderCampSyncDashboard();
  if(["TIMEOUT","FAILED","CAMP_CLOSED","API_CHANGED","LOGIN_REQUIRED","PERMISSION_REQUIRED","NETWORK_OFFLINE","WRONG_ACCOUNT"].includes(s))pushDiag("sync-failure",extensionSyncState.message,{state:s});
}

const hero=n=>{const q=String(n??"").trim().toLowerCase();return HEROES.find(h=>h.n.toLowerCase()===q||(h.aliases||[]).some(a=>String(a).toLowerCase()===q))};
if(window.HOKHeroProfiles)window.HOKHeroProfiles.initialize(HEROES);
if(window.HOKCompDetector)window.HOKCompDetector.initialize(HEROES);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const BASE={"Vanguard Tank":[5,2,4],"Guardian Tank":[5,2,4],"Heavy Fighter":[5,4,4],"Duelist Fighter":[4,5,2],"Charger":[4,4,3],"Berserker":[5,4,3],"Assassin Fighter":[4,5,3],"Roving Assassin":[4,5,1],"Burst Assassin":[4,5,2],"Ambush Mage":[4,5,2],"Artillery Mage":[4,4,4],"Formation Mage":[4,4,3],"Control Mage":[4,3,4],"DPS Marksman":[3,5,4],"Nimble Marksman":[4,5,2],"Artillery Marksman":[3,5,3],"Buff Support":[3,2,4],"Tactical Support":[3,2,3],"Offensive Support":[4,2,3],"Defensive Support":[4,2,4],"Tank Marksman":[4,3,3],"Flexible":[3,3,3]};
const RANK_WEIGHT={"Gold":{solo:7,carry:5,ease:6,fit:8,meta:3},"Platinum":{solo:7,carry:5,ease:5,fit:9,meta:4},"Diamond":{solo:6,carry:5,ease:3,fit:10,meta:5},"Master":{solo:5,carry:4,ease:2,fit:11,meta:6},"Grandmaster":{solo:4,carry:4,ease:1,fit:12,meta:7}};
const TIER_SCORE={S:5,A:4,B:3,C:2};
const MATCHUP_SNAPSHOT="late September 2026";
const STRONG_AGAINST={"Alessio":["Han Xin","Mai Shiranui","Sima Yi"],"Allain":["Kongming","Milady","Yixing"],"Angela":["Augran","Diaochan","Jing"],"Arli":["Sima Yi","Zilong"],"Athena":["Da Qiao","Luna","Shi"],"Augran":["Luna","Shangguan","Zhou Yu"],"Biron":["Kongming","Shangguan","Ziya"],"Butterfly":["Heino","Gan & Mo","Diaochan"],"Cai Yan":["Arthur","Cirrus","Li Xin"],"Charlotte":["Lady Zhen","Mai Shiranui","Ziya"],"Daji":["Augran","Jing","Xuance"],"Dharma":["Heino","Mi Yue","Yixing"],"Di Renjie":["Mai Shiranui","Ukyo Tachibana","Ying"],"Dian Wei":["Zhou Yu","Yixing","Mi Yue"],"Diaochan":["Mulan","Nakoruru","Xuance"],"Dolia":["Dharma","Augran","Mozi"],"Donghuang":["Allain","Cirrus","Kaizer"],"Dr Bian":["Mai Shiranui","Diaochan"],"Dun":["Diaochan","Fang","Erin"],"Dyadia":["Dian Wei","Liu Bei","Musashi"],"Erin":["Ying","Han Xin","Lam"],"Fang":["Mai Shiranui","Nakoruru","Zilong"],"Fuzi":["Milady","Luna","Mai Shiranui"],"Gan & Mo":["Cirrus","Jing","Pei"],"Gao":["Mai Shiranui","Wukong","Xuance"],"Garo":["Nakoruru","Xuance","Li Bai"],"Guan Yu":["Daji","Mi Yue","Yixing"],"Guiguzi":["Li Xin","Mozi","Zilong"],"Han Xin":["Lu Bu","Dun","Xiang Yu"],"Haya":["Sakeer","Zilong","Milady"],"Heino":["Diaochan","Mulan","Wukong"],"Hou Yi":["Cirrus","Mulan","Xuance"],"Huang Zhong":["Xuance","Mai Shiranui","Jing"],"Jing":["Dharma","Ata","Lian Po"],"Kaizer":["Da Qiao","Diaochan","Daji"],"Kongming":["Han Xin","Jing","Ukyo Tachibana"],"Kui":["Kaizer","Xiang Yu"],"Lady Sun":["Diaochan","Nakoruru","Ying"],"Lady Zhen":["Cirrus","Nakoruru","Sima Yi"],"Lam":["Lu Bu","Wuyan","Xiang Yu"],"Li Bai":["Dun","Lian Po","Liu Shan"],"Li Xin":["Da Qiao","Liang"],"Lian Po":["Luban No.7","Marco Polo"],"Liang":["Han Xin","Lam","Mulan"],"Liu Bang":["Marco Polo","Meng Ya","Shouyue"],"Liu Bei":["Lady Zhen","Nuwa","Xiao Qiao"],"Liu Shan":["Arthur","Augran","Biron"],"Lu Bu":["Heino","Daji","Luna"],"Luara":["Diaochan","Mulan","Lam"],"Luban No.7":["Ying","Ukyo Tachibana","Lam"],"Luna":["Yuhuan","Lady Zhen","Heino"],"Marco Polo":["Cirrus","Mai Shiranui","Wukong"],"Mayene":["Nuwa","Mi Yue","Liang"],"Meng Ya":["Mai Shiranui","Pei","Diaochan"],"Menki":["Lady Zhen","Mai Shiranui","Xiao Qiao"],"Milady":["Nakoruru","Pei","Mai Shiranui"],"Ming":["Cirrus","Menki","Wuyan"],"Mozi":["Cirrus","Lam","Li Bai"],"Mulan":["Liang","Mi Yue","Nuwa"],"Musashi":["Diaochan","Luna","Shangguan"],"Nakoruru":["Wukong","Athena","Xiang Yu"],"Nezha":["Mai Shiranui","Mozi","Nuwa"],"Nuwa":["Mulan","Nakoruru","Pei"],"Pei":["Arthur","Lu Bu","Wuyan"],"Sakeer":["Ying","Luna"],"Shangguan":["Diaochan","Mulan","Sima Yi"],"Shi":["Li Bai","Wukong","Ukyo Tachibana"],"Shouyue":["Diaochan","Nakoruru","Ying"],"Sima Yi":["Lu Bu","Wuyan","Menki"],"Sun Bin":["Kaizer","Musashi"],"Sun Ce":["Liang","Gan & Mo","Mi Yue"],"Ukyo Tachibana":["Arthur","Lian Po","Wuyan"],"Wukong":["Dun","Lian Po","Xiang Yu"],"Wuyan":["Kongming","Lady Zhen","Liang"],"Xiao Qiao":["Ukyo Tachibana","Han Xin"],"Yang Jian":["Diaochan","Luna","Dr Bian"],"Yao":["Angela","Mi Yue","Ziya"],"Yaria":["Dian Wei","Dun","Mayene"],"Ying":["Kongming","Liang","Yuhuan"],"Yixing":["Augran","Cirrus","Lam"],"Yuhuan":["Mai Shiranui","Nakoruru","Wukong"],"Zhang Fei":["Arli","Consort Yu","Marco Polo"],"Zhou Yu":["Cirrus","Nakoruru","Xuance"],"Zhuangzi":["Cirrus","Dian Wei","Menki"],"Zilong":["Heino","Lady Zhen"],"Ziya":["Diaochan","Ying","Zilong"]};
const EXPLICIT_SYNERGY=[["Allain","Lam"],["Allain","Yaria"],["Lam","Lady Zhen"],["Lam","Gan & Mo"],["Lam","Mi Yue"],["Marco Polo","Dharma"],["Marco Polo","Liu Shan"],["Marco Polo","Zhang Fei"],["Liang","Dyadia"],["Liang","Ming"],["Liang","Yaria"],["Butterfly","Liu Bang"],["Butterfly","Yaria"],["Butterfly","Liu Shan"],["Ukyo Tachibana","Luna"],["Ukyo Tachibana","Mai Shiranui"],["Ukyo Tachibana","Xiao Qiao"],["Ying","Dyadia"],["Ying","Yaria"],["Ying","Zhuangzi"],["Da Qiao","Arli"],["Da Qiao","Di Renjie"],["Da Qiao","Shouyue"],["Dun","Luban No.7"],["Dun","Li Bai"],["Huang Zhong","Bai Qi"],["Huang Zhong","Xiang Yu"]];
const DIRECT_MATCHUP_EDGE_COUNT=249;
// Flex-Roam profile: editorial suitability, not an observed win rate.
const ROAM_PROFILES={
  "Mozi": {
    "tier": "A",
    "stats": [
      3,
      2,
      4
    ],
    "traits": [
      "cc",
      "peel",
      "poke",
      "zone",
      "utility"
    ],
    "focus": "Long-range stun and anti-dive control"
  },
  "Lian Po": {
    "tier": "A",
    "stats": [
      4,
      1,
      4
    ],
    "traits": [
      "frontline",
      "cc",
      "engage",
      "durable",
      "peel"
    ],
    "focus": "Initiation and frontline"
  },
  "Xiang Yu": {
    "tier": "B",
    "stats": [
      4,
      1,
      4
    ],
    "traits": [
      "frontline",
      "cc",
      "peel",
      "durable",
      "engage"
    ],
    "focus": "Displacement and carry protection"
  },
  "Ziya": {
    "tier": "C",
    "stats": [
      2,
      1,
      3
    ],
    "traits": [
      "poke",
      "zone",
      "utility",
      "damage"
    ],
    "focus": "Slow and team-level utility"
  },
  "Shi": {
    "tier": "B",
    "stats": [
      3,
      1,
      3
    ],
    "traits": [
      "cc",
      "peel",
      "zone",
      "utility"
    ],
    "focus": "Pick creation and backline peel"
  },
  "Dun": {
    "tier": "A",
    "stats": [
      4,
      2,
      4
    ],
    "traits": [
      "frontline",
      "cc",
      "engage",
      "durable",
      "peel",
      "sustain"
    ],
    "focus": "Durable engage and CC"
  },
  "Flowborn (Tank)": {
    "tier": "B",
    "stats": [
      4,
      1,
      3
    ],
    "traits": [
      "frontline",
      "cc",
      "engage",
      "durable",
      "peel"
    ],
    "focus": "Vanguard pressure"
  },
  "Wang Zhaojun": {
    "tier": "B",
    "stats": [
      3,
      2,
      3
    ],
    "traits": [
      "cc",
      "peel",
      "zone",
      "poke",
      "utility"
    ],
    "focus": "Freeze and disengage"
  },
  "Guan Yu": {
    "tier": "C",
    "stats": [
      2,
      2,
      1
    ],
    "traits": [
      "cc",
      "engage",
      "mobility",
      "utility"
    ],
    "focus": "High-execution displacement"
  },
  "Liang": {
    "tier": "A",
    "stats": [
      3,
      1,
      4
    ],
    "traits": [
      "cc",
      "peel",
      "zone",
      "utility"
    ],
    "focus": "Single-target lockdown"
  },
  "Liu Bang": {
    "tier": "B",
    "stats": [
      4,
      1,
      3
    ],
    "traits": [
      "frontline",
      "peel",
      "durable",
      "utility",
      "sustain"
    ],
    "focus": "Global ally rescue"
  },
  "Yuhuan": {
    "tier": "B",
    "stats": [
      3,
      2,
      3
    ],
    "traits": [
      "support",
      "sustain",
      "peel",
      "utility",
      "poke"
    ],
    "focus": "Healing and repeated slows"
  },
  "Bai Qi": {
    "tier": "B",
    "stats": [
      4,
      1,
      3
    ],
    "traits": [
      "frontline",
      "cc",
      "engage",
      "durable"
    ],
    "focus": "Taunt initiation"
  },
  "Dharma": {
    "tier": "C",
    "stats": [
      3,
      2,
      2
    ],
    "traits": [
      "cc",
      "engage",
      "mobility",
      "utility"
    ],
    "focus": "Wall-kick picks"
  },
  "Ata": {
    "tier": "B",
    "stats": [
      4,
      1,
      3
    ],
    "traits": [
      "frontline",
      "cc",
      "engage",
      "durable",
      "zone",
      "peel"
    ],
    "focus": "Terrain denial"
  }
};
const ROAM_BUILDS={
  "Mozi": {
    "label": "Long-range stun and anti-dive control",
    "items": [
      "Crimson Shadow - Radiance",
      "Boots of Resistance",
      "Holy Grail",
      "Dawnlight",
      "Ominous Premonition",
      "Succubus Cloak"
    ],
    "spell": "Flash",
    "arcana": "10 Fate • 10 Hunt • 10 Void",
    "source": "Editorial Roam preset • 2026 roaming-item references"
  },
  "Lian Po": {
    "label": "Initiation and frontline",
    "items": [
      "Guardian - Redemption",
      "Boots of Resistance",
      "Blazing Cape",
      "Ominous Premonition",
      "Succubus Cloak",
      "Frigid Charge"
    ],
    "spell": "Flash",
    "arcana": "10 Fate • 10 Harmony • 10 Void",
    "source": "Editorial Roam preset • 2026 roaming-item references"
  },
  "Xiang Yu": {
    "label": "Displacement and carry protection",
    "items": [
      "Guardian - Redemption",
      "Boots of Fortitude",
      "Dawnlight",
      "Ominous Premonition",
      "Succubus Cloak",
      "Frigid Charge"
    ],
    "spell": "Flash",
    "arcana": "10 Fate • 10 Harmony • 10 Void",
    "source": "Editorial Roam preset • 2026 roaming-item references"
  },
  "Ziya": {
    "label": "Slow and team-level utility",
    "items": [
      "Crimson Shadow - Radiance",
      "Boots of Tranquility",
      "Holy Grail",
      "Frozen Breath",
      "Ominous Premonition",
      "Succubus Cloak"
    ],
    "spell": "Flash",
    "arcana": "10 Fate • 10 Harmony • 10 Void",
    "source": "Editorial Roam preset • 2026 roaming-item references"
  },
  "Shi": {
    "label": "Pick creation and backline peel",
    "items": [
      "Crimson Shadow - Radiance",
      "Boots of Tranquility",
      "Holy Grail",
      "Frozen Breath",
      "Ominous Premonition",
      "Succubus Cloak"
    ],
    "spell": "Flash",
    "arcana": "10 Fate • 10 Harmony • 10 Void",
    "source": "Editorial Roam preset • 2026 roaming-item references"
  },
  "Dun": {
    "label": "Durable engage and CC",
    "items": [
      "Guardian - Redemption",
      "Boots of Resistance",
      "Blazing Cape",
      "Ominous Premonition",
      "Succubus Cloak",
      "Frigid Charge"
    ],
    "spell": "Flash",
    "arcana": "10 Fate • 10 Harmony • 10 Void",
    "source": "Editorial Roam preset • 2026 roaming-item references"
  },
  "Flowborn (Tank)": {
    "label": "Vanguard pressure",
    "items": [
      "Guardian - Redemption",
      "Boots of Resistance",
      "Dawnlight",
      "Ominous Premonition",
      "Succubus Cloak",
      "Frigid Charge"
    ],
    "spell": "Flash",
    "arcana": "10 Fate • 10 Harmony • 10 Void",
    "source": "Editorial Roam preset • 2026 roaming-item references"
  },
  "Wang Zhaojun": {
    "label": "Freeze and disengage",
    "items": [
      "Crimson Shadow - Radiance",
      "Boots of Tranquility",
      "Frozen Breath",
      "Dawnlight",
      "Ominous Premonition",
      "Succubus Cloak"
    ],
    "spell": "Flash",
    "arcana": "10 Fate • 10 Harmony • 10 Void",
    "source": "Editorial Roam preset • 2026 roaming-item references"
  },
  "Guan Yu": {
    "label": "High-execution displacement",
    "items": [
      "Crimson Shadow - Howl",
      "Boots of Resistance",
      "Cuirass of Savagery",
      "Ominous Premonition",
      "Succubus Cloak",
      "Sage's Sanctuary"
    ],
    "spell": "Sprint",
    "arcana": "10 Fate • 10 Hunt • 10 Void",
    "source": "Editorial Roam preset • 2026 roaming-item references"
  },
  "Liang": {
    "label": "Single-target lockdown",
    "items": [
      "Crimson Shadow - Radiance",
      "Boots of Tranquility",
      "Holy Grail",
      "Frozen Breath",
      "Ominous Premonition",
      "Succubus Cloak"
    ],
    "spell": "Flash",
    "arcana": "10 Fate • 10 Harmony • 10 Void",
    "source": "Editorial Roam preset • 2026 roaming-item references"
  },
  "Liu Bang": {
    "label": "Global ally rescue",
    "items": [
      "Guardian - Redemption",
      "Boots of Resistance",
      "Dawnlight",
      "Ominous Premonition",
      "Succubus Cloak",
      "Frigid Charge"
    ],
    "spell": "Flash",
    "arcana": "10 Fate • 10 Harmony • 10 Void",
    "source": "Editorial Roam preset • 2026 roaming-item references"
  },
  "Yuhuan": {
    "label": "Healing and repeated slows",
    "items": [
      "Crimson Shadow - Starspring",
      "Boots of Tranquility",
      "Holy Grail",
      "Dawnlight",
      "Ominous Premonition",
      "Succubus Cloak"
    ],
    "spell": "Flash",
    "arcana": "10 Fate • 10 Harmony • 10 Void",
    "source": "Editorial Roam preset • 2026 roaming-item references"
  },
  "Bai Qi": {
    "label": "Taunt initiation",
    "items": [
      "Guardian - Redemption",
      "Boots of Resistance",
      "Blazing Cape",
      "Ominous Premonition",
      "Succubus Cloak",
      "Frigid Charge"
    ],
    "spell": "Flash",
    "arcana": "10 Fate • 10 Harmony • 10 Void",
    "source": "Editorial Roam preset • 2026 roaming-item references"
  },
  "Dharma": {
    "label": "Wall-kick picks",
    "items": [
      "Crimson Shadow - Howl",
      "Boots of Resistance",
      "Axe of Torment",
      "Ominous Premonition",
      "Succubus Cloak",
      "Frigid Charge"
    ],
    "spell": "Flash",
    "arcana": "10 Fate • 10 Hunt • 10 Void",
    "source": "Editorial Roam preset • 2026 roaming-item references"
  },
  "Ata": {
    "label": "Terrain denial",
    "items": [
      "Guardian - Redemption",
      "Boots of Fortitude",
      "Blazing Cape",
      "Ominous Premonition",
      "Succubus Cloak",
      "Frigid Charge"
    ],
    "spell": "Flash",
    "arcana": "10 Fate • 10 Harmony • 10 Void",
    "source": "Editorial Roam preset • 2026 roaming-item references"
  }
};
function isRoamFlex(h){return state.role==="Roam"&&Boolean(h&&ROAM_PROFILES[h.n])}
function isNonRoamFlex(h){return !!h&&state.role!=="Roam"&&state.role!==h.lane&&heroPlaysLane(h,state.role)}
function isChallengeMidPlacement(h){return !!h&&!!state.challengeMode&&state.role==="Mid Lane"&&!heroPlaysLane(h,"Mid Lane")&&!!window.HOKChallenge?.isHeroLegalForChallenge(h,"Mid Lane",true)}
function challengeMidUtilityProfile(h){return !!h&&!!state.challengeMode&&state.role==="Mid Lane"?window.HOKChallenge?.challengeMidUtilityProfile(h):null}
function isChallengeMidUtility(h){return Boolean(challengeMidUtilityProfile(h))}
function isChallengeOffMetaRoam(h){return !!h&&!!state.challengeMode&&state.role==="Roam"&&!!window.HOKChallenge?.isOffMetaChallengeRoamer(h)}
function challengeOffMetaRoamProfile(h){return isChallengeOffMetaRoam(h)?window.HOKChallenge?.offMetaChallengeRoamerProfile(h):null}
function isMyPickRoleLegal(h){if(!h||isVersatileUnassigned())return false;if(state.challengeMode)return !!window.HOKChallenge?.isHeroLegalForChallenge(h,state.role,true);return heroPlaysLane(h,state.role)||state.offMetaLaneMode}
function isOffMetaPick(h){return !!h&&!state.challengeMode&&!!state.offMetaLaneMode&&state.role!==h.lane&&!heroPlaysLane(h,state.role)}
function isFlexibleDraftPick(h){return isNonRoamFlex(h)||isOffMetaPick(h)||isChallengeMidPlacement(h)||isChallengeOffMetaRoam(h)}
function candidateTraits(h){const midProfile=challengeMidUtilityProfile(h),profile=challengeOffMetaRoamProfile(h);return midProfile?midProfile.traits:isRoamFlex(h)?ROAM_PROFILES[h.n].traits:profile?profile.traits:traits(h)}
function candidateStats(h){
  const midProfile=challengeMidUtilityProfile(h),profile=challengeOffMetaRoamProfile(h);
  if(midProfile)return midProfile.stats;
  if(profile)return profile.stats;
  if(isRoamFlex(h))return ROAM_PROFILES[h.n].stats;
  const stats=baseStats(h);
  return isFlexibleDraftPick(h)?[Math.min(stats[0],4),Math.min(stats[1],4),Math.min(stats[2],3)]:stats;
}
function tierForLane(h,lane){
  const midProfile=lane==="Mid Lane"&&state.challengeMode?window.HOKChallenge?.challengeMidUtilityProfile(h):null;
  const offMetaProfile=challengeOffMetaRoamProfile(h);
  if(midProfile)return midProfile.tier;
  if(lane==="Roam"&&offMetaProfile)return offMetaProfile.tier;
  if(lane==="Roam"&&ROAM_PROFILES[h?.n])return ROAM_PROFILES[h.n].tier;
  if(h&&lane!==h.lane&&heroPlaysLane(h,lane))return ["S","A"].includes(h.tier)?"B":h.tier;
  if(h&&state.challengeMode&&lane==="Mid Lane"&&isChallengeMidPlacement(h))return ["S","A"].includes(h.tier)?"B":h.tier;
  if(h&&state.offMetaLaneMode&&lane===state.role&&!heroPlaysLane(h,lane))return ["S","A"].includes(h.tier)?"B":h.tier;
  return h?.tier;
}
function candidateTier(h){return tierForLane(h,state.role)}
function candidateFocus(h){const midProfile=challengeMidUtilityProfile(h),profile=challengeOffMetaRoamProfile(h);return midProfile?midProfile.focus:isRoamFlex(h)?ROAM_PROFILES[h.n].focus:profile?profile.focus:null}

function heroProfile(h){return window.HOKHeroProfiles?.get(h)||{frontlineClass:"none",frontlineAnchor:false,secondaryFrontline:false,traits:[]}} function traits(h){return [...heroProfile(h).traits]} function baseStats(h){return BASE[h?.archetype]||BASE.Flexible} function heroLanes(h){return h?[h.lane,...(h.secondaryLanes||[])]:[]}
function teammateRoleMeta(h){
 const lane=h?.lane||"";
 const roles={"Clash Lane":{key:"clash",label:"CLASH"},"Jungle":{key:"jungle",label:"JUNGLE"},"Mid Lane":{key:"mid",label:"MID"},"Farm Lane":{key:"farm",label:"FARM"},"Roam":{key:"roam",label:"ROAM"}};
 const meta=roles[lane]||{key:"other",label:"OTHER"};
 const flex=(h?.secondaryLanes||[]).filter(x=>x!==lane);
 return {...meta,title:"Primary lane: "+(lane||"Unknown")+(flex.length?" • Flex: "+flex.join(", "):"")};
}
function heroPlaysLane(h,lane){return heroLanes(h).includes(lane)}
function laneLabel(h){return heroLanes(h).join(" / ")}
function draftLaneLabel(h){if(isChallengeMidUtility(h))return "UTILITY MID → Mid Lane";if(isChallengeOffMetaRoam(h))return "OFF-META ROAM → Roam";if(isChallengeMidPlacement(h))return "CHALLENGE FLEX → "+state.role;if(isOffMetaPick(h))return "OFF-META → "+state.role;if(isNonRoamFlex(h))return "FLEX → "+state.role;return laneLabel(h)}
function searchable(h){return [h.n,...(h.aliases||[]),...heroLanes(h),h.archetype].join(" ").toLowerCase()}
function displayName(h){if(!h)return "Unknown";if(h.n==="Lady Zhen")return "Princess Zhen";if(h.n==="Wang Zhaojun")return "Princess Frost";if(h.n==="Gao Changgong")return "Prince of Lanling";if(h.n==="Ao'yin")return "Ao'yin / Loong";if(h.n==="Arli")return "Arli / Gongsun Li";return h.n}
function setStatus(s){$("status").textContent=s}

function showTab(name){
  const map={draft:"draftTab",roster:"rosterTab",power:"powerTab",accounts:"accountsTab"};
  for(const [k,id] of Object.entries(map)){$ (id).classList.toggle("hidden",k!==name)}
  document.querySelectorAll("#mainTabs .tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===name));
  if(name==="roster")renderRoster();if(name==="power")renderPower();if(name==="accounts")renderAccounts();
  setStatus(name[0].toUpperCase()+name.slice(1)+" tab active.");
}

function compactUid(uid){if(!uid)return "UID not set";return uid.length>6?"UID ••••"+uid.slice(-4):"UID "+uid}
function renderQuickAccounts(){
  const root=$("quickAccounts");if(!root)return;
  root.innerHTML=state.accounts.map(a=>{
    const w=a.workspace||{},records=Object.values(a.heroPower||{}).filter(r=>Number.isFinite(Number(r?.current))),tracked=records.length;
    const latest=records.map(r=>Number(r?.updatedAt)||0).sort((x,y)=>y-x)[0]||0;
    return `<button type="button" class="quick-account ${a.id===state.active?"active":""}" data-quick-account="${esc(a.id)}" title="Switch to ${esc(a.name)}"><div class="quick-account-name">${esc(a.name)}</div><div class="quick-account-meta">${esc(compactUid(a.uid))} • ${a.owned.length} owned • ${tracked} tracked</div><div class="quick-account-meta"><span class="account-sync-dot ${tracked?"good":""}"></span>${tracked?(latest?"Power "+esc(relativeTime(latest))+" • ":"Manual Power • "):"No Power entered • "}${esc(w.rank||"Platinum")}</div></button>`
  }).join("")||`<div class="quick-account-empty">Create an account profile to begin.</div>`;
}
function renderAccounts(){
  $("accountSelect").innerHTML=state.accounts.map(a=>`<option value="${esc(a.id)}" ${a.id===state.active?"selected":""}>${esc(a.name)} • ${a.id==="main"?"Main":esc((a.workspace||{}).rank||"Account")}</option>`).join("");
  $("accountList").innerHTML=state.accounts.map(a=>`<div class="power-row account-row" data-account-row="${esc(a.id)}"><div class="power-row-top"><div><div class="hero-name">${esc(a.name)}</div><div class="hero-meta">${a.owned.length} owned • ${Object.keys(a.heroPower||{}).length} power entries • ${(a.workspace||{}).rank||"Platinum"}</div></div><span class="uid-badge ${a.uid?"linked":""}">${a.uid?"UID "+esc(a.uid):"UID not set"}</span></div><div class="account-profile-grid" style="margin-top:9px"><div><label>Account label</label><input class="account-name-input" data-id="${esc(a.id)}" type="text" value="${esc(a.name)}" placeholder="Account label"/></div><div><label>HoK UID</label><input class="account-uid-input" data-id="${esc(a.id)}" type="text" inputmode="numeric" autocomplete="off" value="${esc(a.uid||"")}" placeholder="HoK UID"/></div><div><label>Rank</label><select class="account-rank-input" data-id="${esc(a.id)}">${["Gold","Platinum","Diamond","Master","Grandmaster"].map(r=>`<option ${((a.workspace||{}).rank||"Platinum")===r?"selected":""}>${r}</option>`).join("")}</select></div><div class="profile-save-wrap"><button type="button" class="btn account-save-profile" data-id="${esc(a.id)}">Save Profile</button></div></div><div class="row" style="margin-top:8px"><button type="button" class="btn account-use" data-id="${esc(a.id)}">Use Account</button>${state.accounts.length>1?`<button type="button" class="btn account-delete" data-id="${esc(a.id)}">Delete</button>`:""}</div></div>`).join("");
  renderQuickAccounts();
}
function activateAccount(id){
  if(id===state.active){renderQuickAccounts();return}
  save();
  const next=state.accounts.find(a=>a.id===id);if(!next)return;
  state.active=id;loadWorkspace(next);save();
  picker={group:"allies",index:0};closeSlotEntry();
  timerRunning=false;if(timerHandle){clearInterval(timerHandle);timerHandle=null}draftPhase="pick";timerRemaining=PHASES.pick.seconds;
  renderAll();renderPower();
  setStatus("Switched to "+next.name+" • "+state.rank+". Roster, draft workspace and Hero Power data changed with the account.");
}
let lastDeletedAccount=null;
function deleteAccount(id){
  if(state.accounts.length<=1){setStatus("Keep at least one account profile.");return}
  const victim=state.accounts.find(a=>a.id===id);if(!victim)return;
  if(!confirm(`Remove ${victim.name}? You can undo during this session, and backups remain available.`))return;
  lastDeletedAccount={account:structuredClone(victim),index:state.accounts.findIndex(a=>a.id===id),wasActive:state.active===id};
  const wasActive=state.active===id;state.accounts=state.accounts.filter(a=>a.id!==id);
  if(wasActive){state.active=state.accounts[0].id;loadWorkspace(state.accounts[0])}
  save();renderAll();renderPower();setStatus("Account removed. Use Undo Delete in Accounts if needed.")
}
function undoDeleteAccount(){
  if(!lastDeletedAccount){setStatus("Nothing to undo.");return}
  const {account,index}=lastDeletedAccount;if(state.accounts.some(a=>a.id===account.id)){lastDeletedAccount=null;return}
  state.accounts.splice(Math.min(Math.max(index,0),state.accounts.length),0,account);lastDeletedAccount=null;save();renderAll();setStatus("Deleted account restored.")
}
function saveAccountProfile(id,row){
  const a=state.accounts.find(x=>x.id===id);if(!a)return;
  const name=(row?.querySelector(".account-name-input")?.value||"").trim();
  const uid=(row?.querySelector(".account-uid-input")?.value||"").trim();
  const rank=(row?.querySelector(".account-rank-input")?.value||"Platinum").trim();
  if(!name){setStatus("Account label cannot be blank.");return}
  if(uid&&state.accounts.some(x=>x.id!==id&&x.uid===uid)){setStatus("That HoK UID is already assigned to another account.");return}
  a.name=name;a.uid=uid;if(!a.workspace)a.workspace={};a.workspace.rank=rank;
  if(id===state.active){state.rank=rank}
  save();renderAll();renderPower();setStatus("Saved profile for "+name+" • "+rank+(uid?" • UID "+uid:""));
}
function powerRecord(a,name){if(!a.heroPower||typeof a.heroPower!=="object")a.heroPower={};return a.heroPower[name]||null}
function lastPowerDelta(rec){if(!rec)return null;if(Array.isArray(rec.history)&&rec.history.length>=2)return rec.history[rec.history.length-1].value-rec.history[rec.history.length-2].value;const d=Number(rec.reportedChange);return Number.isFinite(d)?d:null}
function formatPower(n){return Number(n||0).toLocaleString()}
function formatPowerDate(ts){if(!ts)return "Never";try{return new Date(ts).toLocaleString([], {month:"short",day:"numeric",hour:"numeric",minute:"2-digit"})}catch(e){return "Updated"}}
function relativeTime(ts){
  if(!ts)return "Never";
  const d=Math.max(0,Date.now()-Number(ts)),m=Math.floor(d/60000);
  if(m<1)return "just now";if(m<60)return m+"m ago";
  const h=Math.floor(m/60);if(h<24)return h+"h ago";
  const days=Math.floor(h/24);if(days<30)return days+"d ago";
  return Math.floor(days/30)+"mo ago";
}
function syncIsStale(a){return !!a?.lastCampSyncAt&&(Date.now()-Number(a.lastCampSyncAt)>86400000)}
function renderCampSyncDashboard(){
  const a=acct(),tracked=Object.values(a.heroPower||{}).filter(r=>Number.isFinite(Number(r?.current))).length,badge=$("campSyncBadge");
  if(!badge)return;
  badge.className="sync-badge good";badge.textContent="MANUAL MODE";
  $("campSyncSummary").innerHTML=[
    ["Account",esc(a.name||"—")],["UID",a.uid?esc(compactUid(a.uid)):"Not set"],["Tracked",String(tracked)],["Storage","Local"]
  ].map(x=>`<div class="sync-cell"><strong>${x[1]}</strong><span>${x[0]}</span></div>`).join("");
  $("campStaleWarning").innerHTML="";
  $("campSyncInfo").textContent=a.uid?"Open Camp when you want to check current Hero Power, then enter it below.":"Add this account's HoK UID under Accounts to enable the Camp shortcut.";
  const hist=(a.syncHistory||[]).filter(x=>x.method==="manual").slice(-10).reverse();
  $("campSyncHistory").innerHTML=hist.length?hist.map(x=>`<div class="sync-history-row"><span>${esc(formatPowerDate(x.ts))}</span><span>${x.hero?esc(displayName(hero(x.hero)))+" • ":""}${x.value!=null?formatPower(x.value):""}</span></div>`).join(""):`<div class="muted" style="padding:8px 0">No manual Power history for this account yet.</div>`;
}

function renderPowerLaneFilters(){const fs=["All","Clash Lane","Jungle","Mid Lane","Farm Lane","Roam"];$ ("powerLaneFilters").innerHTML=fs.map(f=>`<button type="button" class="btn mode ${powerLaneFilter===f?"active":""}" data-power-lane="${esc(f)}">${f==="All"?"All":f.replace(" Lane","")}</button>`).join("")}

function powerDetailsFor(a,name){return a?.powerDetails?.[name]||{}}
function rankingTargetFor(a,name){
  const t=a?.rankingTargets?.[name]||{};
  const candidates=[["localCutoff",t.localCutoff],["top100",t.top100],["top20",t.top20]].filter(x=>Number.isFinite(Number(x[1]))&&Number(x[1])>0);
  if(!candidates.length)return null;
  const [type,value]=candidates.sort((x,y)=>Number(x[1])-Number(y[1]))[0];return{type,value:Number(value)};
}
function rankGap(a,name){const r=powerRecord(a,name),t=rankingTargetFor(a,name);if(!t||!Number.isFinite(Number(r?.current)))return null;return Math.max(0,t.value-Number(r.current))}
function grindInfo(a,h){
  const r=powerRecord(a,h.n),d=powerDetailsFor(a,h.n),target=rankingTargetFor(a,h.n),cur=Number(r?.current)||0,wr=Number(r?.campWinRate),delta=lastPowerDelta(r)||0;
  if(Number.isFinite(Number(d.activenessMultiplier))&&Number(d.activenessMultiplier)<100)return{score:95+(100-Number(d.activenessMultiplier))/10,label:`Raise activeness from ${Math.round(d.activenessMultiplier)}% toward 100%`};
  if(target&&cur>0){const gap=Math.max(0,target.value-cur),ratio=gap/Math.max(1,target.value);return{score:85-ratio*45+(Number.isFinite(wr)?wr*10:0)+Math.min(10,Math.max(0,delta)/100),label:gap?`${formatPower(gap)} power to ${target.type==="top20"?"Top-20 reference":"ranking cutoff"}`:"At or above captured ranking target"}}
  if(Number.isFinite(wr)&&wr>=.6)return{score:55+wr*20+Math.min(10,Math.max(0,delta)/100),label:`Strong ${Math.round(wr*100)}% Camp win rate with room to build power`};
  return{score:30+Math.min(20,Math.max(0,delta)/50),label:delta>0?`Recent +${formatPower(delta)} momentum`:"No extended ranking target captured yet"};
}
function progressionAdvice(a,h){
  const d=powerDetailsFor(a,h.n),r=powerRecord(a,h.n),target=rankingTargetFor(a,h.n),cur=Number(r?.current)||0;
  if(Number.isFinite(Number(d.activenessMultiplier))&&Number(d.activenessMultiplier)<100)return `Raise Activeness first. ${Math.round(d.activenessMultiplier)}% is reducing the power multiplier.`;
  if(Number.isFinite(Number(d.rankedPerformancePower))&&Number(d.rankedPerformancePower)<250)return `Ranked Performance is the clearest headroom: ${formatPower(d.rankedPerformancePower)} / 500 captured.`;
  if(Number.isFinite(Number(d.victoryPower))&&Number(d.victoryPower)<1500)return `Victory Power has substantial headroom: ${formatPower(d.victoryPower)} / 3,000 captured.`;
  if(target&&cur<target.value)return `${formatPower(target.value-cur)} more Hero Power to the nearest captured ranking target.`;
  if(Number.isFinite(Number(r?.reportedChange))&&Number(r.reportedChange)>0)return `Current Camp sync reports +${formatPower(r.reportedChange)} power change. Keep the current momentum.`;
  return `Keep syncing after sessions so the assistant can identify the next efficient progression target.`;
}
let quickPowerDrafts={};
function quickDraftKey(accountId,heroName){return accountId+"::"+heroName}
function renderQuickPowerGrid(){
  const root=$("quickPowerGrid");if(!root)return;
  const a=acct(),owned=new Set(a.owned);
  const list=HEROES.filter(h=>owned.has(h.n)).sort((x,y)=>displayName(x).localeCompare(displayName(y)));
  root.innerHTML=list.length?list.map(h=>{
    const r=powerRecord(a,h.n),key=quickDraftKey(a.id,h.n),draft=quickPowerDrafts[key];
    const val=draft!==undefined?draft:(Number.isFinite(Number(r?.current))?r.current:"");
    const dirty=draft!==undefined&&String(draft)!==String(r?.current??"");
    return `<div class="quick-power-item ${dirty?"dirty":""}">
      <div class="quick-power-label"><strong>${esc(displayName(h))}</strong><span>${esc(laneLabel(h))}</span></div>
      <input class="quick-power-input" data-quick-hero="${esc(h.n)}" type="number" min="0" step="1" inputmode="numeric" enterkeyhint="next" value="${esc(String(val))}" placeholder="Hero Power"/>
    </div>`
  }).join(""):`<div class="power-empty">Mark heroes as owned in Roster to use Quick Power Entry.</div>`;
}
function saveManualHeroPower(name,value,{rerender=true}={}){
  const a=acct(),n=Number(value);
  if(!Number.isFinite(n)||n<0){setStatus("Enter a valid non-negative Hero Power.");return false}
  if(!a.heroPower)a.heroPower={};if(!Array.isArray(a.syncHistory))a.syncHistory=[];
  const now=Date.now(),old=a.heroPower[name]||{current:null,best:null,history:[]};
  if(!Array.isArray(old.history))old.history=[];
  const previous=Number.isFinite(Number(old.current))?Number(old.current):null;
  if(previous!==n||!old.history.length)old.history.push({value:n,ts:now,source:"manual"});
  old.history=old.history.slice(-40);old.current=n;old.best=Math.max(Number(old.best)||0,n);old.updatedAt=now;old.source="manual";old.reportedChange=null;
  a.heroPower[name]=old;
  a.syncHistory.push({ts:now,count:1,method:"manual",hero:name,previous,value:n});
  a.syncHistory=a.syncHistory.slice(-50);
  delete quickPowerDrafts[quickDraftKey(a.id,name)];
  save();
  if(rerender){renderPower();renderAll()}
  return true;
}
function saveAllQuickPower(){
  const a=acct(),inputs=[...$("quickPowerGrid").querySelectorAll(".quick-power-input")];let count=0;
  for(const input of inputs){
    const name=input.dataset.quickHero,raw=input.value.trim();if(raw==="")continue;
    const n=Number(raw),r=powerRecord(a,name);if(!Number.isFinite(n)||n<0)continue;
    if(Number(r?.current)!==n){if(saveManualHeroPower(name,n,{rerender:false}))count++}
    delete quickPowerDrafts[quickDraftKey(a.id,name)];
  }
  save();renderPower();renderAll();
  setStatus(count?`Saved ${count} manual Hero Power update${count===1?"":"s"}.`:"No Hero Power changes to save.");
}
function clearQuickDrafts(){
  const a=acct();
  for(const k of Object.keys(quickPowerDrafts))if(k.startsWith(a.id+"::"))delete quickPowerDrafts[k];
  renderQuickPowerGrid();setStatus("Unsaved Hero Power edits cleared.");
}

function renderPower(){
  const a=acct();if(!a.heroPower)a.heroPower={};if(!Array.isArray(a.syncHistory))a.syncHistory=[];
  renderCampSyncDashboard();renderQuickPowerGrid();
  const entries=Object.entries(a.heroPower).filter(([name,r])=>r&&Number.isFinite(Number(r.current)));
  const tracked=entries.length,top=[...entries].sort((x,y)=>Number(y[1].current)-Number(x[1].current))[0]||null;
  const today=new Date().toDateString(),todayCount=(a.syncHistory||[]).filter(x=>x.method==="manual"&&new Date(x.ts).toDateString()===today).length;
  $("powerAccountHeader").innerHTML=`<div class="power-account"><div><strong>${esc(a.name)}</strong><div class="uid-line ${a.uid?"":"uid-missing"}">${a.uid?"HoK UID "+esc(a.uid):"No HoK UID linked"}</div></div><span class="uid-badge linked">Manual Power</span></div>`;
  $("powerSummary").innerHTML=`<div class="power-stat"><strong>${tracked}</strong><span>heroes tracked</span></div><div class="power-stat"><strong>${top?esc(displayName(hero(top[0])))+" • "+formatPower(top[1].current):"—"}</strong><span>highest current power</span></div><div class="power-stat"><strong>${todayCount}</strong><span>manual updates today</span></div>`;
  renderPowerLaneFilters();
  const q=$("powerSearch").value.toLowerCase().trim(),owned=new Set(a.owned);
  let list=HEROES.filter(h=>(owned.has(h.n)||powerRecord(a,h.n))&&(powerLaneFilter==="All"||heroPlaysLane(h,powerLaneFilter))&&searchable(h).includes(q));
  const deltaOf=h=>{const d=lastPowerDelta(powerRecord(a,h.n));return Number.isFinite(d)?d:0};
  const currentOf=h=>{const r=powerRecord(a,h.n);return Number.isFinite(Number(r?.current))?Number(r.current):-1};
  if(powerSort==="highest")list.sort((x,y)=>currentOf(y)-currentOf(x)||displayName(x).localeCompare(displayName(y)));
  else if(powerSort==="lowest")list.sort((x,y)=>(currentOf(x)<0?Infinity:currentOf(x))-(currentOf(y)<0?Infinity:currentOf(y))||displayName(x).localeCompare(displayName(y)));
  else if(powerSort==="gain")list.sort((x,y)=>deltaOf(y)-deltaOf(x)||currentOf(y)-currentOf(x));
  else if(powerSort==="loss")list.sort((x,y)=>deltaOf(x)-deltaOf(y)||currentOf(y)-currentOf(x));
  else list.sort((x,y)=>displayName(x).localeCompare(displayName(y)));
  $("powerList").innerHTML=list.length?list.map(h=>{
    const r=powerRecord(a,h.n),cur=r?.current??null,best=r?.best??cur,delta=lastPowerDelta(r),hist=(r?.history||[]).slice(-6).reverse();
    const dc=delta==null?"flat":delta>0?"up":delta<0?"down":"flat",ds=delta==null?"No previous manual comparison":(delta>0?"+":"")+formatPower(delta)+" since previous tracked value";
    const updated=r?.updatedAt?relativeTime(r.updatedAt):"Never";
    return `<div class="power-row">
      <div class="power-row-top"><div><div class="hero-name">${esc(displayName(h))}</div><div class="hero-meta">${esc(laneLabel(h))} • ${owned.has(h.n)?"Owned roster":"Tracked"} • Manual</div></div><div style="text-align:right"><div class="power-current">${cur!=null?formatPower(cur):"—"}</div><div class="power-delta ${dc}">${esc(ds)}</div></div></div>
      <div class="manual-power-card">
        <div class="manual-power-stats">
          <div><strong>${cur!=null?formatPower(cur):"—"}</strong><span>Current Hero Power</span></div>
          <div><strong>${best!=null?formatPower(best):"—"}</strong><span>Personal best</span></div>
          <div><strong>${esc(updated)}</strong><span>Last updated</span></div>
        </div>
        <div class="manual-primary"><input class="power-input" data-hero="${esc(h.n)}" type="number" min="0" step="1" inputmode="numeric" enterkeyhint="done" value="${cur!=null?String(cur):""}" placeholder="Hero Power"/><button type="button" class="btn power-save" data-hero="${esc(h.n)}">Save Power</button></div>
        <div class="manual-note">Saved only to ${esc(a.name)}. Draft comfort uses this account's current value.</div>
      </div>
      ${hist.length?`<div class="power-history">${hist.map(x=>`<span class="history-chip">${formatPower(x.value)} • ${esc(formatPowerDate(x.ts))}</span>`).join("")}</div>`:""}
    </div>`
  }).join(""):`<div class="power-empty">No owned or manually tracked heroes match this filter.</div>`;
}
function saveHeroPower(name,inputEl){
  if(!inputEl)return;
  if(saveManualHeroPower(name,inputEl.value))setStatus(displayName(hero(name))+" Hero Power saved manually for "+acct().name+".");
}

function campNameToLocal(name){
  const direct=hero(name);if(direct)return direct.n;
  const aliases={"Princess Frost":"Wang Zhaojun","Prince of Lanling":"Gao Changgong","Gongsun Li":"Arli","Loong":"Ao'yin","Ao Yin":"Ao'yin","Kai":"Kaizer"};
  if(aliases[name]&&hero(aliases[name]))return aliases[name];
  const low=String(name||"").toLowerCase();
  const found=HEROES.find(h=>h.n.toLowerCase()===low||(h.aliases||[]).some(a=>a.toLowerCase()===low));
  return found?.n||null;
}

function normalizeCampProfilePayload(raw){
  if(!raw||typeof raw!=="object")return null;
  const queue=[raw];const seen=new Set();let depth=0;
  while(queue.length&&depth<80){
    const o=queue.shift();depth++;
    if(!o||typeof o!=="object"||seen.has(o))continue;seen.add(o);
    if(Array.isArray(o.heroList)){
      return {
        uid:String(o?.userBasicInfo?.uid??o?.uid??raw?.uid??""),
        characName:String(o?.userBasicInfo?.characName??o?.characName??raw?.characName??""),
        userBasicInfo:o.userBasicInfo||null,
        heroList:o.heroList,
        envelopeKeys:Object.keys(raw).slice(0,30),
        dataKeys:Object.keys(o).slice(0,40)
      };
    }
    for(const k of ["data","result","payload","body","response","content"]){
      if(o[k]&&typeof o[k]==="object")queue.push(o[k]);
    }
  }
  return null;
}
function validateCampHeroPayload(data){
  const normalized=normalizeCampProfilePayload(data);
  const heroList=normalized?.heroList||null;
  if(!heroList||!heroList.length){
    const msg=String(data?.returnMsg||data?.message||data?.msg||data?.data?.returnMsg||data?.data?.message||"");
    if(/login|log in|auth|unauthor|session|expired/i.test(msg))setExtensionSyncState("LOGIN_REQUIRED","HoK Camp needs you to sign in or re-authorize this account.");
    pushDiag("profile-shape-rejected","Camp profile response was captured but did not expose a usable heroList.",{
      envelopeKeys:data&&typeof data==="object"?Object.keys(data).slice(0,30):[],
      nestedDataKeys:data?.data&&typeof data.data==="object"?Object.keys(data.data).slice(0,40):[]
    });
    throw new Error(msg||"Camp profile response was captured, but its hero-list shape was not recognized. Existing data was left unchanged.");
  }
  if(heroList.length>500)throw new Error("Camp hero response was unexpectedly large.");
  const cleaned=[];
  for(const item of heroList){
    const heroId=safeNumber(item?.heroId,1,1000000),name=String(item?.heroName||"").trim(),power=safeNumber(item?.fightValue,0,100000);
    if(!name||power==null)continue;
    cleaned.push({...item,heroId,heroName:name,fightValue:power,
      fightChange:safeNumber(item?.fightChange,-100000,100000),
      totalCnt:safeNumber(item?.totalCnt,0,1000000),
      winRate:safeNumber(item?.winRate,0,1),
      score:safeNumber(item?.score,0,1000)});
  }
  if(!cleaned.length)throw new Error("Camp hero records did not contain valid Hero Power values.");
  return {heroList:cleaned,profile:normalized};
}
function applyCampHeroData(data,method="extension",rank=null,expectedAccountId=null){
  const info=$("campSyncInfo"),a=acct();
  try{
    setExtensionSyncState("VALIDATING","Validating Camp hero data.");
    if(expectedAccountId&&a.id!==expectedAccountId)throw new Error("The sync belongs to another assistant account. Switch to that account and retry.");
    const validated=validateCampHeroPayload(data),heroList=validated.heroList,profile=validated.profile||{};
    const uid=sanitizeUid(profile.uid??profile?.userBasicInfo?.uid??data?.userBasicInfo?.uid??data?.uid??"");
    const campName=String(profile.characName??profile?.userBasicInfo?.characName??data?.userBasicInfo?.characName??data?.characName??"").trim();
    pushDiag("profile-shape-accepted",`Camp hero profile recognized with ${heroList.length} hero records.`,{
      envelopeKeys:profile.envelopeKeys||[],
      dataKeys:profile.dataKeys||[]
    });
    if(a.uid&&uid&&sanitizeUid(a.uid)!==uid){setExtensionSyncState("WRONG_ACCOUNT","Camp returned a different HoK UID. No data was saved.");throw new Error("Camp returned UID "+uid+", but the active account uses UID "+a.uid+".");}
    if(!a.uid&&uid)a.uid=uid;
    if(campName&&(!a.name||/^Account\b|^Main Account$|^Alt/i.test(a.name)))a.name=campName;
    const previousSnapshot={ts:Date.now(),heroPower:structuredClone(a.heroPower||{}),powerDetails:structuredClone(a.powerDetails||{}),rankingTargets:structuredClone(a.rankingTargets||{})};
    const nextPower=structuredClone(a.heroPower||{});
    const nextOwned=[...a.owned];
    const now=Date.now();let imported=0,unmatched=[],addedOwned=0,suspicious=[];
    for(const item of heroList){
      const local=campNameToLocal(item?.heroName),value=Number(item?.fightValue);
      if(!local||!Number.isFinite(value)){if(item?.heroName)unmatched.push(String(item.heroName));continue}
      if(!nextOwned.includes(local)){nextOwned.push(local);addedOwned++}
      const old=nextPower[local]||{current:null,best:null,history:[]};
      if(!Array.isArray(old.history))old.history=[];
      if(Number.isFinite(Number(old.current))&&value>50000&&value>Number(old.current)*10){suspicious.push(local);continue}
      if(Number(old.current)!==value||!old.history.length)old.history.push({value,ts:now,source:"camp"});
      old.history=old.history.slice(-30);
      old.current=value;old.best=Math.max(Number(old.best)||0,value);old.updatedAt=now;old.source="camp";
      old.reportedChange=item.fightChange;
      old.campHeroId=item.heroId??null;old.campGames=item.totalCnt;old.campWinRate=item.winRate;old.campScore=item.score;
      old.campSkilledLevel=item?.skilledLevel??null;old.campHonorTitle=item?.honorTitle||null;old.campBranchType=item?.branchType??null;old.campSyncedAt=now;
      nextPower[local]=old;imported++;
    }
    if(!imported)throw new Error("No Camp heroes matched the assistant roster.");
    setExtensionSyncState("SAVING","Saving a validated snapshot.");
    a.lastGoodSnapshot=previousSnapshot;
    a.heroPower=nextPower;a.owned=nextOwned;
    if(rank){if(!a.workspace)a.workspace={};a.workspace.rank=rank;if(a.id===state.active)state.rank=rank}
    const hash=makeSyncHash(heroList);
    a.lastCampSyncAt=now;a.lastCampSyncCount=imported;a.campSyncMethod=method;a.lastSyncHash=hash;
    if(!Array.isArray(a.syncHistory))a.syncHistory=[];
    if(a.syncHistory.at(-1)?.hash!==hash)a.syncHistory.push({ts:now,count:imported,addedOwned,method,uid:a.uid||uid||"",hash});
    a.syncHistory=a.syncHistory.slice(-30);
    pushDiag("sync-success",`Imported ${imported} hero records.`,{method,unmatched:unmatched.length,suspicious:suspicious.length});
    save();renderAll();renderPower();
    info.textContent=`Updated ${imported} hero records${addedOwned?" • "+addedOwned+" added to roster":""}${rank?" • rank "+rank:""}${campName?" • "+campName:""}${unmatched.length?" • "+unmatched.length+" unmatched":""}${suspicious.length?" • "+suspicious.length+" suspicious values retained from prior snapshot":""}.`;
    setStatus("Camp sync imported "+imported+" Hero Power records for "+a.name+".");
    setExtensionSyncState(suspicious.length?"PARTIAL":"UPDATED",suspicious.length?"Sync completed with suspicious values preserved from the previous snapshot.":"Power update complete.");
    if(extensionAvailable())chrome.runtime.sendMessage({type:"HOK_SYNC_COMMIT_OK",accountId:a.id,uid:a.uid,count:imported}).catch?.(()=>{});
    return {imported,unmatched,uid,campName,suspicious};
  }catch(err){
    if(!["WRONG_ACCOUNT","PARTIAL"].includes(extensionSyncState.state))setExtensionSyncState("FAILED",err?.message||String(err));
    info.textContent="Camp sync failed: "+(err?.message||String(err));
    setStatus("Camp sync failed. Existing data was not erased.");
    if(extensionAvailable())chrome.runtime.sendMessage({type:"HOK_SYNC_COMMIT_FAIL",accountId:a?.id,reason:err?.message||String(err)}).catch?.(()=>{});
    return null;
  }
}

function walkObjects(value,path="",out=[]){
  if(value==null||typeof value!=="object")return out;
  if(Array.isArray(value)){value.forEach((v,i)=>walkObjects(v,path+"["+i+"]",out));return out}
  out.push({value,path});
  for(const [k,v] of Object.entries(value))if(v&&typeof v==="object")walkObjects(v,path?(path+"."+k):k,out);
  return out;
}
function resolveCampHeroObject(o){
  const name=String(o?.heroName||o?.name||o?.hero?.heroName||"").trim();
  if(name){const local=campNameToLocal(name);if(local)return local}
  const id=Number(o?.heroId??o?.hero?.heroId);
  if(Number.isFinite(id)){
    const a=acct();for(const [n,r] of Object.entries(a.heroPower||{}))if(Number(r?.campHeroId)===id)return n;
  }
  return null;
}
function firstNumeric(o,keys,min=-Infinity,max=Infinity){
  for(const k of keys){if(o&&Object.prototype.hasOwnProperty.call(o,k)){const n=safeNumber(o[k],min,max);if(n!=null)return n}}
  return null;
}
function applyExtendedCampData(payload,endpoint="unknown",kind="extended"){
  const a=acct();if(!a)return;
  if(!a.powerDetails)a.powerDetails={};if(!a.rankingTargets)a.rankingTargets={};if(!Array.isArray(a.extendedCaptures))a.extendedCaptures=[];
  let changed=0;
  for(const node of walkObjects(payload)){
    const o=node.value,local=resolveCampHeroObject(o);if(!local)continue;
    const d={...(a.powerDetails[local]||{})};
    const victory=firstNumeric(o,["victoryPower","winPower","victoryFightValue","winFightValue"],0,100000);
    const perf=firstNumeric(o,["rankedPerformancePower","performancePower","rankPerformancePower","rankFightValue"],0,100000);
    const active=firstNumeric(o,["activenessMultiplier","activityMultiplier","activeMultiplier","activityRate"],0,500);
    const peak=firstNumeric(o,["peakPerformancePower","peakPower","peakFightValue"],0,100000);
    const peakMult=firstNumeric(o,["peakMultiplier","peakPowerMultiplier"],0,500);
    if(victory!=null){d.victoryPower=victory;changed++}
    if(perf!=null){d.rankedPerformancePower=perf;changed++}
    if(active!=null){d.activenessMultiplier=active<=5?active*100:active;changed++}
    if(peak!=null){d.peakPerformancePower=peak;changed++}
    if(peakMult!=null){d.peakMultiplier=peakMult<=5?peakMult*100:peakMult;changed++}
    if(changed)d.updatedAt=Date.now();
    a.powerDetails[local]=d;
    const t={...(a.rankingTargets[local]||{})};
    const localCut=firstNumeric(o,["localCutoff","cityCutoff","minimumPower","minPowerToRank","rankThreshold","powerRequired"],0,100000);
    const top20=firstNumeric(o,["top20Power","top20Target","top20Threshold","percentile20Power"],0,100000);
    const top100=firstNumeric(o,["top100Power","rank100Power","lastWeekTop100","number100Power"],0,100000);
    if(localCut!=null){t.localCutoff=localCut;t.updatedAt=Date.now();changed++}
    if(top20!=null){t.top20=top20;t.updatedAt=Date.now();changed++}
    if(top100!=null){t.top100=top100;t.updatedAt=Date.now();changed++}
    a.rankingTargets[local]=t;
  }
  const keys=[...new Set(walkObjects(payload).flatMap(x=>Object.keys(x.value||{})))].slice(0,80);
  a.extendedCaptures.push({ts:Date.now(),endpoint,kind,keys});a.extendedCaptures=a.extendedCaptures.slice(-30);
  pushDiag("extended-capture",`Captured sanitized Camp response: ${endpoint}`,{kind,changed,keys:keys.slice(0,25)});
  save();renderPower();
  if(changed)setStatus(`Merged ${changed} extended Power/ranking field${changed===1?"":"s"} from Camp.`);
}
function openCampProfileForActiveAccount(){
  const a=acct(),info=$("campSyncInfo");
  if(!a.uid){info.textContent="Add the HoK UID for this account in Accounts first.";showTab("accounts");return}
  const url="https://camp.honorofkings.com/h5/app/index.html#/settings/personal-homepage?userType=3&visitor_id="+encodeURIComponent(a.uid);
  if(extensionAvailable()&&chrome.tabs?.create){
    chrome.tabs.create({url,active:true}).catch(err=>{info.textContent="Could not open Camp: "+(err?.message||String(err))});
  }else{
    const w=window.open(url,"hokCampReference");
    if(!w){info.textContent="The browser blocked the Camp tab. Allow pop-ups and try again.";return}
  }
  info.textContent="Camp opened for reference. Enter Hero Power manually in the assistant.";
  setStatus("Camp profile opened. Manual Hero Power mode is active.");
}

async function copyCampBridgeHelper(){
  const info=$("campSyncInfo");
  try{
    if(navigator.clipboard&&navigator.clipboard.writeText){
      await navigator.clipboard.writeText(CAMP_BRIDGE_BOOKMARKLET);
      info.textContent="Bookmark helper copied. Create/edit a bookmark named “HoK Sync” and paste it into the bookmark URL/address field.";
      setStatus("Camp Sync helper copied to clipboard.");
      return;
    }
  }catch(e){}
  window.prompt("Copy this entire bookmark URL, then save it as a bookmark named HoK Sync:",CAMP_BRIDGE_BOOKMARKLET);
  info.textContent="Helper shown in a copy box. Save it as the URL of a bookmark named “HoK Sync”.";
}

async function importCampBridgeJsonFile(file){
  const info=$("campSyncInfo");
  if(!file){info.textContent="Choose a Camp bridge JSON file first.";return}
  try{
    const j=JSON.parse(await file.text()),payload=j?.payload||j;
    if(payload?.source!=="camp-bridge"&&!Array.isArray(payload?.heroList))throw new Error("This does not look like a HoK Camp bridge export.");
    applyCampHeroData(payload,"bridge-json");
  }catch(err){
    info.textContent="Bridge JSON import failed: "+(err?.message||String(err));
    setStatus("Camp bridge JSON import failed.");
  }
}

function receiveCampBridgeMessage(event){
  if(event.origin!=="https://camp.honorofkings.com")return;
  const msg=event.data;
  if(!msg||msg.type!=="HOK_CAMP_BRIDGE"||!msg.payload)return;
  applyCampHeroData(msg.payload,"bridge");
}

function harResponseJson(entry){
  try{
    const c=entry?.response?.content||{};let t=c.text;
    if(!t)return null;
    if(c.encoding==="base64")t=atob(t);
    return JSON.parse(t);
  }catch(e){return null}
}
function extractCampRank(harEntries){
  for(let i=harEntries.length-1;i>=0;i--){
    const e=harEntries[i],url=e?.request?.url||"";
    if(!url.includes("/game/profile/index"))continue;
    const j=harResponseJson(e),mods=j?.data?.head?.mods||[];
    for(const m of mods){
      const n=String(m?.name||"");
      if(/^Grandmaster\b/i.test(n))return "Grandmaster";
      if(/^Master\b/i.test(n))return "Master";
      if(/^Diamond\b/i.test(n))return "Diamond";
      if(/^Platinum\b/i.test(n))return "Platinum";
      if(/^Gold\b/i.test(n))return "Gold";
    }
  }
  return null;
}
async function importCampHarFile(file){
  const info=$("campSyncInfo"),a=acct();
  if(!file){info.textContent="Choose a legacy .har file first.";return}
  info.textContent="Reading legacy HAR locally…";
  try{
    const raw=await file.text(),har=JSON.parse(raw),entries=har?.log?.entries;
    if(!Array.isArray(entries))throw new Error("This file does not contain a HAR entries list.");
    let payload=null;
    for(let i=entries.length-1;i>=0;i--){
      const e=entries[i],url=e?.request?.url||"";
      if(!url.includes("/api/game/user/getprofileherolist"))continue;
      const j=harResponseJson(e);
      if(j?.data?.heroList&&Array.isArray(j.data.heroList)){payload=j;break}
    }
    if(!payload)throw new Error("No Camp getprofileherolist response was found.");
    const rank=extractCampRank(entries);
    const result=applyCampHeroData(payload.data,"har",rank);
    if(!result)throw new Error("Camp hero data could not be applied.");
  }catch(err){
    info.textContent="Import failed: "+(err?.message||String(err));
    setStatus("Camp sync import failed.");
  }
}


function renderSlots(){
 for(const g of ["allies","enemies","bans"]){
  const root=$(g==="allies"?"allySlots":g==="enemies"?"enemySlots":"banSlots");
  const arr=(g==="allies"&&isBlindRank())?state[g].slice(0,4):state[g];
  root.innerHTML=arr.map((n,i)=>{
   const h=hero(n),emptyLabel=(g==="allies"&&isBlindRank())?`teammate ${i+1}`:`${g.slice(0,-1)} ${i+1}`;
   const meta=teammateRoleMeta(h),showRole=g==="allies"&&!!n&&!!h;
   const roleClass=showRole?" role-"+meta.key:"";
   return `<button type="button" class="slot ${n?"filled":""}${roleClass}" data-slot-group="${g}" data-slot-index="${i}">${n?`<span class="x" data-clear="1">×</span><div class="slot-content"><span class="slot-hero-name">${esc(displayName(h))}</span>${showRole?`<span class="slot-role-tag role-tag-${meta.key}" title="${esc(meta.title)}">${meta.label}</span>`:""}</div>`:emptyLabel}</button>`;
  }).join("");
 }
 renderTeamCompositionCards();
}
function renderTeamCompositionCards(){
 if(!window.HOKCompDetector)return;
 const allyPicks=state.allies.filter(Boolean).slice(0,5);
 if(state.myPick&&!allyPicks.includes(state.myPick)&&allyPicks.length<5)allyPicks.push(state.myPick);
 window.HOKCompDetector.render({allyPicks,enemyPicks:isBlindRank()?[]:state.enemies.filter(Boolean),blindPick:isBlindRank()});
}
/* Desktop restores the persistent Hero Picker; phone devices keep the touch-first panel. */
function renderModes(){
 if(isBlindRank()&&!["allies","myPick"].includes(desktopPickerGroup)){desktopPickerGroup="allies";desktopPickerIndex=firstEmptyDesktopSlot("allies")}
 if(isBlindRank()&&picker.group!=="allies"&&picker.group!=="myPick")picker={group:"allies",index:0};
 if(isBlindRank())closeSlotEntry();
 if(!PHONE_DEVICE)renderDesktopHeroPicker();
}
function available(n){const used=isBlindRank()?visibleAllies():[...state.allies,...state.enemies,...state.bans];return !used.includes(n)&&state.myPick!==n}
function firstEmptyDesktopSlot(group){
 if(!["allies","enemies","bans"].includes(group))return -1;
 const limit=group==="allies"&&isBlindRank()?4:5;
 return state[group].slice(0,limit).findIndex(n=>!n);
}
function renderDesktopPickerModes(){
 const groups=isBlindRank()?["allies","myPick"]:["allies","enemies","bans","myPick"];
 const labels={allies:isBlindRank()?"Teammates":"Allies",enemies:"Enemies",bans:"Bans",myPick:"My Slot"};
 $("modeButtons").innerHTML=groups.map(g=>'<button type="button" class="btn mode '+(desktopPickerGroup===g?"active":"")+'" data-desktop-mode="'+g+'">'+labels[g]+'</button>').join("");
}
function renderDesktopPickerLaneFilters(){
 const filters=["All","Clash Lane","Jungle","Mid Lane","Farm Lane","Roam"];
 $("pickerLaneFilters").innerHTML=filters.map(f=>'<button type="button" class="btn mode '+(desktopPickerLaneFilter===f?"active":"")+'" data-desktop-lane="'+esc(f)+'">'+(f==="All"?"All":f.replace(" Lane",""))+'</button>').join("");
 $("pickerOwnedToggle").classList.toggle("active",desktopPickerOwnedOnly);
 $("pickerOwnedToggle").textContent="Owned only: "+(desktopPickerOwnedOnly?"On":"Off");
}
function canSelectDesktopHero(h,myPickMode=desktopPickerGroup==="myPick"){
 if(!h)return false;
 if(myPickMode)return acct().owned.includes(h.n)&&isMyPickRoleLegal(h)&&(available(h.n)||h.n===state.myPick);
 return available(h.n);
}
function desktopHeroMatchRank(h,q){
 const name=h.n.toLowerCase(),aliases=(h.aliases||[]).map(x=>String(x).toLowerCase());
 if(name===q)return 0;
 if(name.startsWith(q))return 1;
 if(aliases.some(x=>x===q))return 2;
 if(aliases.some(x=>x.startsWith(q)))return 3;
 if(name.includes(q))return 4;
 if(aliases.some(x=>x.includes(q)))return 5;
 return 6;
}
function resetDesktopHeroSearch(){
 const input=$("heroSearch");if(!input)return;
 input.value="";
 desktopPickerPage=1;
 renderDesktopPickerList();
 input.focus();
}
function renderDesktopPickerList(){
 const q=$("heroSearch").value.toLowerCase().trim(),owned=new Set(acct().owned),myPickMode=desktopPickerGroup==="myPick";
 let filtered=HEROES.filter(h=>{
  if(!searchable(h).includes(q))return false;
  if(desktopPickerLaneFilter!=="All"&&!heroPlaysLane(h,desktopPickerLaneFilter))return false;
  if(desktopPickerOwnedOnly&&!owned.has(h.n))return false;
  if(myPickMode&&!owned.has(h.n))return false;
  if(myPickMode&&!isMyPickRoleLegal(h))return false;
  return true;
 });
 if(q.length>=2)filtered.sort((a,b)=>desktopHeroMatchRank(a,q)-desktopHeroMatchRank(b,q)||a.n.localeCompare(b.n));
 const pages=Math.max(1,Math.ceil(filtered.length/DESKTOP_PICKER_PAGE_SIZE));
 desktopPickerPage=Math.min(Math.max(1,desktopPickerPage),pages);
 const start=(desktopPickerPage-1)*DESKTOP_PICKER_PAGE_SIZE,shown=filtered.slice(start,start+DESKTOP_PICKER_PAGE_SIZE);
 const topMatch=q.length>=2?shown.find(h=>canSelectDesktopHero(h,myPickMode))?.n:null;
 $("heroSearchClear").hidden=!q;
 $("pickerResultCount").textContent=filtered.length+" hero"+(filtered.length===1?"":"es");
 $("pickerPageInfo").textContent=desktopPickerPage+" / "+pages;
 $("pickerPrev").disabled=desktopPickerPage<=1;
 $("pickerNext").disabled=desktopPickerPage>=pages;
 $("heroPicker").innerHTML=shown.length?shown.map(h=>{
  const canPick=canSelectDesktopHero(h,myPickMode);
  const isTop=h.n===topMatch;
  const tier=myPickMode?tierForLane(h,state.role):h.tier;
  const lane=myPickMode?draftLaneLabel(h):laneLabel(h);
  return '<button type="button" class="hero hero-pick '+(isTop?"desktop-hero-top-match":"")+'" data-desktop-hero="'+esc(h.n)+'" '+(canPick?"":"disabled")+'><div><div class="hero-name">'+esc(displayName(h))+'</div><div class="hero-meta">'+esc(lane)+' · '+esc(h.archetype)+'</div></div><div class="desktop-hero-tags">'+(isTop?'<span class="desktop-match-tag">TOP MATCH</span>':"")+'<span class="pill tier'+esc(tier)+'">'+esc(tier)+'</span> <span class="pill '+(owned.has(h.n)?"owned":"")+'">'+(owned.has(h.n)?"OWNED":"NOT OWNED")+'</span></div></button>';
 }).join(""):'<div class="picker-empty">No heroes match these filters.</div>';
}
function renderDesktopHeroPicker(){
 if(PHONE_DEVICE||!$("desktopHeroPicker"))return;
 renderDesktopPickerModes();
 renderDesktopPickerLaneFilters();
 renderDesktopPickerList();
}
function setDesktopPickerGroup(group){
 const allowed=isBlindRank()?["allies","myPick"]:["allies","enemies","bans","myPick"];
 if(!allowed.includes(group))return;
 desktopPickerGroup=group;
 desktopPickerIndex=group==="myPick"?-1:firstEmptyDesktopSlot(group);
 picker.group=group;picker.index=Math.max(0,desktopPickerIndex);
 desktopPickerPage=1;
 renderDesktopHeroPicker();
}
function selectDesktopHero(name){
 const h=hero(name);
 if(!h)return;
 if(desktopPickerGroup==="myPick"){
  if(!canSelectDesktopHero(h,true)){
   setStatus(state.challengeMode?"This hero is outside the Support / Roam Challenge pool for "+state.role+".":"My Slot requires an owned hero eligible for "+state.role+" unless Off-Meta Lane Mode is enabled.");
   return;
  }
  state.myPick=h.n;save();liveAnalyze();renderDesktopHeroPicker();resetDesktopHeroSearch();setStatus(displayName(h)+" saved as your pick.");return;
 }
 const group=desktopPickerGroup,limit=group==="allies"&&isBlindRank()?4:5;
 let index=desktopPickerIndex;
 if(!["allies","enemies","bans"].includes(group))return;
 if(index<0||index>=limit||state[group][index])index=firstEmptyDesktopSlot(group);
 if(index<0){
  setStatus("All "+(group==="allies"?"teammate":group==="enemies"?"enemy":"ban")+" slots are filled. Click an empty slot or clear a pick before adding another.");
  return;
 }
 if(!available(h.n))return;
 state[group][index]=h.n;
 save();renderSlots();liveAnalyze();
 desktopPickerIndex=firstEmptyDesktopSlot(group);desktopPickerPage=1;
 picker={group,index:Math.max(0,desktopPickerIndex)};
 renderDesktopHeroPicker();
 resetDesktopHeroSearch();
 setStatus(displayName(h)+" added to "+(group==="allies"?"allies":group)+" slot "+(index+1)+".");
}
function closeSlotEntry(){const panel=$("slotEntryPanel");if(!panel)return;panel.classList.add("hidden");$("slotEntrySearch").value="";$("slotEntryMatches").replaceChildren()}
function renderSlotMatches(){
 const root=$("slotEntryMatches"),q=$("slotEntrySearch").value.trim().toLowerCase(),myPickMode=picker.group==="myPick";
 if(q.length<2){root.innerHTML='<span class="muted">'+(myPickMode?'Type at least two letters to search your owned heroes.':'Type at least two letters to search available heroes.')+'</span>';return}
 const matches=HEROES.filter(h=>{
   const matchesText=[h.n,...(h.aliases||[])].some(n=>n.toLowerCase().includes(q));
   if(!matchesText)return false;
   if(myPickMode)return acct().owned.includes(h.n)&&isMyPickRoleLegal(h)&&(available(h.n)||h.n===state.myPick);
   return available(h.n);
 }).sort((a,b)=>Number(!a.n.toLowerCase().startsWith(q))-Number(!b.n.toLowerCase().startsWith(q))||a.n.localeCompare(b.n)).slice(0,8);
 root.innerHTML=matches.length?matches.map(h=>`<button type="button" class="slot-entry-match" data-slot-hero="${esc(h.n)}">${esc(displayName(h))}<small>${esc(laneLabel(h))} · ${esc(h.archetype)}</small></button>`).join(""):'<span class="muted">No available heroes match.</span>';
}
function openSlotEntry(group,index){
 if(isBlindRank()&&group!=="allies")return;
 const limit=group==="allies"&&isBlindRank()?4:5;
 if(!["allies","enemies","bans"].includes(group)||!Number.isInteger(index)||index<0||index>=limit)return;
 picker={group,index};
 if(PHONE_DEVICE){
  touchDraftMode=group;touchDraftTarget={group,index};touchDraftLane="All";touchDraftPage=0;
  closeSlotEntry();renderTouchDraftPanel();
  $("touchDraftPanel")?.scrollIntoView?.({behavior:"smooth",block:"start"});
  return;
 }
 desktopPickerGroup=group;desktopPickerIndex=index;desktopPickerPage=1;
 renderDesktopHeroPicker();
 $("desktopHeroPicker")?.scrollIntoView?.({behavior:"smooth",block:"nearest"});
 $("heroSearch").focus();
}
function openMyPickEntry(){
 if(PHONE_DEVICE)return;
 picker={group:"myPick",index:0};
 setDesktopPickerGroup("myPick");
 $("heroSearch").focus();
 $("desktopHeroPicker")?.scrollIntoView?.({behavior:"smooth",block:"nearest"});
}
function selectSlotHero(name){
 const h=hero(name);
 if(picker.group==="myPick"){
  if(!h||!acct().owned.includes(h.n)||!isMyPickRoleLegal(h)||(!available(h.n)&&h.n!==state.myPick)){
   setStatus(state.challengeMode?"This hero is outside the Support / Roam Challenge pool for "+state.role+".":"My Slot requires an owned hero eligible for "+state.role+" unless Off-Meta Lane Mode is enabled.");
   return;
  }
  state.myPick=h.n;closeSlotEntry();save();liveAnalyze();setStatus(displayName(h)+" saved as your pick.");return;
 }
 if(!available(name))return;
 const group=picker.group,index=picker.index;
 if(!state[group]||index<0||index>=state[group].length)return;
 state[group][index]=name;closeSlotEntry();save();renderSlots();liveAnalyze();
 setStatus(displayName(hero(name))+" added to "+group+" slot "+(index+1)+".");
}
function refreshSlotEntry(){if(PHONE_DEVICE){if(!isBlindRank()&&!$("slotEntryPanel").classList.contains("hidden"))renderSlotMatches();return}renderDesktopHeroPicker()}
function renderRosterFilters(){const fs=["All","Clash Lane","Jungle","Mid Lane","Farm Lane","Roam"];$("rosterFilters").innerHTML=fs.map(f=>`<button type="button" class="btn mode ${rosterFilter===f?"active":""}" data-roster-filter="${f}">${f==="All"?"All":f.replace(" Lane","")}</button>`).join("")}
function renderRoster(){const q=$("rosterSearch").value.toLowerCase().trim(),a=acct(),owned=new Set(a.owned),list=HEROES.filter(h=>(rosterFilter==="All"||heroPlaysLane(h,rosterFilter))&&searchable(h).includes(q));$("ownedCount").textContent=a.owned.length;$("rosterList").innerHTML=list.map(h=>`<button type="button" class="hero roster-hero" data-hero="${esc(h.n)}"><div><div class="hero-name">${esc(displayName(h))}</div><div class="hero-meta">${esc(laneLabel(h))} • ${esc(h.archetype)}</div></div><div><span class="pill tier${tierForLane(h,rosterFilter==="All"?h.lane:rosterFilter)}">${tierForLane(h,rosterFilter==="All"?h.lane:rosterFilter)}</span> <span class="pill ${owned.has(h.n)?"owned":""}">${owned.has(h.n)?"OWNED":"ADD"}</span></div></button>`).join("")}
function toggleOwned(n){const a=acct();a.owned=a.owned.includes(n)?a.owned.filter(x=>x!==n):[...a.owned,n];save();renderRoster();refreshSlotEntry();renderAccounts();renderPower();liveAnalyze();setStatus(displayName(hero(n))+(a.owned.includes(n)?" added to roster.":" removed from roster."))}
function composition(names){const hs=names.filter(Boolean).map(hero).filter(Boolean),c=t=>hs.filter(h=>traits(h).includes(t)).length,profiles=hs.map(heroProfile),anchors=profiles.filter(p=>p.frontlineClass==="anchor").length,secondary=profiles.filter(p=>p.frontlineClass==="secondary").length;return{count:hs.length,frontline:anchors+secondary,frontlineAnchors:anchors,secondaryFrontline:secondary,cc:c("cc"),engage:c("engage"),damage:c("damage")+c("burst")+c("dps"),peel:c("peel"),mobility:c("mobility"),poke:c("poke"),sustain:c("sustain"),assassin:c("assassin"),dps:c("dps"),support:c("support"),squishy:hs.filter(h=>["Mid Lane","Farm Lane"].includes(h.lane)).length}}
function allyIssues(){const allyNames=visibleAllies(),t=composition(allyNames),out=[];if(isBlindRank()&&t.count<3)return out;if(t.frontlineAnchors===0)out.push("No frontline anchor");if(t.frontline===0)out.push("No frontline");if(t.cc===0)out.push("Low crowd control");if(t.engage===0)out.push("No reliable engage");if(t.damage<=1&&t.count>=2)out.push("Low damage pressure");if(t.peel===0&&t.squishy>=2)out.push("Backline lacks peel");const farms=allyNames.filter(Boolean).map(hero).filter(h=>h?.lane==="Farm Lane").length;if(farms>=2)out.push("Multiple farm carries");if(t.frontline===0&&t.squishy>=3)out.push("Fragile composition");return out}
function enemyProfile(){if(isBlindRank())return[];const t=composition(state.enemies),out=[];if(t.assassin>=2||t.engage>=2)out.push("Heavy dive");if(t.frontline>=2)out.push("Heavy frontline");if(t.squishy>=3)out.push("Exposed backline");if(t.cc>=3)out.push("Heavy CC");if(t.sustain>=2)out.push("High sustain");return out}
function fitScore(h,issues,enemy){const tr=candidateTraits(h),p=heroProfile(h);let x=0;if(issues.includes("No frontline anchor")){if(p.frontlineClass==="anchor")x+=6;else if(p.frontlineClass==="secondary")x+=1.5}if(issues.includes("No frontline")&&p.frontlineClass!=="none")x+=4;if(issues.includes("Low crowd control")&&tr.includes("cc"))x+=3;if(issues.includes("No reliable engage")&&tr.includes("engage"))x+=3;if(issues.includes("Low damage pressure")&&(tr.includes("damage")||tr.includes("burst")||tr.includes("dps")))x+=3;if(issues.includes("Backline lacks peel")&&tr.includes("peel"))x+=3;if(issues.includes("Fragile composition")&&(p.frontlineClass!=="none"||tr.includes("peel")))x+=3;if(enemy.includes("Heavy dive")&&(p.frontlineClass!=="none"||tr.includes("peel")||tr.includes("cc")))x+=2.5;if(enemy.includes("Heavy frontline")&&tr.includes("dps"))x+=2.5;if(enemy.includes("Exposed backline")&&(tr.includes("engage")||tr.includes("assassin")||tr.includes("mobility")))x+=2;if(enemy.includes("Heavy CC")&&(tr.includes("poke")||tr.includes("durable")))x+=1.5;return x}
function directCountersOf(name){const out=[];for(const [attacker,targets] of Object.entries(STRONG_AGAINST))if(targets.includes(name))out.push(attacker);return out}
function matchupInfo(h){
  if(isBlindRank())return{strong:[],danger:[],laneStrong:[],laneDanger:[],score:0,evidence:0};
  const enemies=state.enemies.filter(Boolean),strong=(STRONG_AGAINST[h.n]||[]).filter(n=>enemies.includes(n)),danger=directCountersOf(h.n).filter(n=>enemies.includes(n));
  const candidateLane=(heroPlaysLane(h,state.role)||isOffMetaPick(h))?state.role:h.lane;
  const laneStrong=strong.filter(n=>hero(n)?.lane===candidateLane),laneDanger=danger.filter(n=>hero(n)?.lane===candidateLane);
  const rankScale={Gold:.75,Platinum:.85,Diamond:1,Master:1.1,Grandmaster:1.2}[state.rank]||1;
  let raw=0;
  strong.forEach((n,i)=>raw+=(i===0?11:7));
  danger.forEach((n,i)=>raw-=(i===0?13:9));
  raw+=laneStrong.length*5-laneDanger.length*7;
  return{strong,danger,laneStrong,laneDanger,score:raw*rankScale,evidence:strong.length+danger.length};
}
function explicitSynergyPartners(name){const out=[];for(const pair of EXPLICIT_SYNERGY){if(pair[0]===name)out.push(pair[1]);else if(pair[1]===name)out.push(pair[0])}return out}
function synergyInfo(h){
 const allies=visibleAllies().filter(Boolean),legacy=explicitSynergyPartners(h.n).filter(n=>allies.includes(n)),labels=[],tr=candidateTraits(h);
 const roam=state.role==="Roam"&&window.HOKChallenge?window.HOKChallenge.scoreRoamSynergies(h,allies):{matches:[],score:0};
 const explicit=[...new Set([...legacy,...roam.matches.map(entry=>entry.partner)])];
 const additionalRoamScore=roam.matches.filter(entry=>!legacy.includes(entry.partner)).reduce((sum,entry)=>sum+entry.score,0);
 let generic=0;
 const allyHeroes=allies.map(hero).filter(Boolean),allyTraits=new Set(allyHeroes.flatMap(a=>traits(a)));
 const allyHasFarm=allyHeroes.some(a=>a.lane==="Farm Lane");
 const allyHasSquishy=allyHeroes.filter(a=>["Farm Lane","Mid Lane"].includes(a.lane)).length>=2;
 if((tr.includes("frontline")||tr.includes("peel"))&&allyHasSquishy){generic+=3;labels.push("frontline for carries")}
 if(tr.includes("engage")&&(allyTraits.has("burst")||allyTraits.has("damage")||allyTraits.has("dps"))){generic+=2;labels.push("engage + follow-up")}
 if(tr.includes("cc")&&allyTraits.has("assassin")){generic+=2;labels.push("CC setup for assassin")}
 if((tr.includes("dps")||tr.includes("damage"))&&(allyTraits.has("frontline")||allyTraits.has("cc"))){generic+=2;labels.push("damage behind setup")}
 if((tr.includes("support")||tr.includes("peel"))&&allyHasFarm){generic+=2;labels.push("protects farm carry")}
 if(tr.includes("assassin")&&(allyTraits.has("cc")||allyTraits.has("engage"))){generic+=2;labels.push("assassin follow-up")}
 generic=Math.min(generic,7);
 return{explicit,partnerMatches:roam.matches,labels:[...new Set(labels)].slice(0,3),score:Math.min(18,legacy.length*9+additionalRoamScore+generic)};
}
function blindPickBonus(h){const enemies=isBlindRank()?0:state.enemies.filter(Boolean).length;if(enemies>=2)return 0;const [solo,carry,ease]=candidateStats(h),tr=candidateTraits(h);let b=(solo-3)*(isBlindRank()?5:3)+(ease-2)*(isBlindRank()?3:2);if(tr.includes("sustain")||tr.includes("mobility")||tr.includes("frontline"))b+=isBlindRank()?4:2;return Math.max(0,b)}

function heroPowerComfort(h){
  const a=acct(),r=powerRecord(a,h.n),cur=Number(r?.current);
  if(!Number.isFinite(cur)||cur<=0)return{score:0,current:null,percentile:null,fresh:false,label:"No account power"};
  const vals=a.owned.map(n=>hero(n)).filter(x=>x&&(state.offMetaLaneMode||heroPlaysLane(x,heroPlaysLane(h,state.role)?state.role:h.lane))).map(x=>Number(powerRecord(a,x.n)?.current)).filter(v=>Number.isFinite(v)&&v>0).sort((x,y)=>x-y);
  let percentile=.5;
  if(vals.length>1){const below=vals.filter(v=>v<cur).length,equal=vals.filter(v=>v===cur).length;percentile=(below+Math.max(0,equal-1)/2)/(vals.length-1)}
  const fresh=!!a.lastCampSyncAt&&!syncIsStale(a);
  let score=vals.length===1?4:2+8*Math.max(0,Math.min(1,percentile));
  if(!fresh)score*=.75;
  score=Math.min(10,Math.max(1,score));
  return{score,current:cur,percentile,fresh,label:`${formatPower(cur)} account power`};
}

const ITEM_KIND={
  "Boots of Fortitude":"defense","Boots of Resistance":"defense","Boots of Dexterity":"core","Boots of the Arcane":"core","Boots of Tranquility":"core",
  "Blazing Cape":"defense","Ominous Premonition":"defense","Eye of the Phoenix":"defense","Frigid Charge":"defense","Glacial Buckler":"defense","Succubus Cloak":"defense","Spikemail":"counter","Longnight Guardian":"defense","Sage's Sanctuary":"defense",
  "Axe of Torment":"core","Pure Sky":"core","Starbreaker":"counter","Cuirass of Savagery":"core","Overlord's Might":"core","Blood Rage":"core","Frostscar's Embrace":"defense","Mortal Punisher":"counter",
  "Doomsday":"core","Shadow Ripper":"core","Eternity Blade":"core","Daybreaker's Virtue":"counter","Bloodweeper":"core","Sunchaser":"core","Master Sword":"core","Sparkforged Dagger":"core",
  "Scepter of Reverberation":"core","Savant's Wrath":"core","Insatiable Tome":"core","Void Staff":"counter","Venomous Staff":"counter","Frozen Breath":"core","Mask of Agony":"core","Splendor":"defense","Holy Grail":"core",
  "Guardian - Radiance":"core","Guardian - Redemption":"core","Guardian - Starspring":"core","Dawnlight":"core","Crimson Shadow - Radiance":"core","Crimson Shadow - Redemption":"core","Crimson Shadow - Starspring":"core","Crimson Shadow - Howl":"core",
  "Rapacious Bite":"core","Runeblade":"core","Giant's Grip":"core","Dragon's Rage":"core","Deepfrost Siege":"core","Twinblades of Destruction":"core","Meteor":"core","Nettle Gauntlet":"core","Relentless Blade":"core"
};
// Flex-roam adaptation keeps support-income gear and boots; role-specific presets never borrow Mid/Clash build overrides.
function adaptiveFlexRoamBuild(h){
  const base=structuredClone(ROAM_BUILDS[h.n]),sig=enemyBuildSignals();
  const variants=[{name:"Standard",items:[...base.items],why:"Support income, utility, then defense. Buy the basic roaming component before upgrading it."}];
  let chosen={...base,label:sig.blind?"Safe blind":"Standard",items:[...base.items],
    why:sig.blind?"Enemy draft is hidden: protect carries, scout and coordinate engages.":"Role-specific Roam economy, control and survivability."};
  const isMage=["Mozi","Ziya","Shi","Wang Zhaojun","Liang","Yuhuan"].includes(h.n);
  const isTank=["Lian Po","Xiang Yu","Dun","Flowborn (Tank)","Liu Bang","Bai Qi","Ata"].includes(h.n);
  if(sig.sustain){
    const items=[...base.items],anti=isMage?"Venomous Staff":"Blazing Cape";
    if(!items.includes(anti))items[isMage?4:3]=anti;
    const why=base.items.includes(anti)?anti+" is already included for healing reduction.":anti+" reduces enemy sustain without sacrificing Roam equipment.";
    variants.push({name:"Anti-heal",items,why});
    chosen={...base,label:"Anti-heal",items,why};
  }
  if(sig.frontline){
    const items=[...base.items],canPierce=isMage&&["Mozi","Ziya","Wang Zhaojun"].includes(h.n);
    if(canPierce)items[5]="Void Staff";
    const why=canPierce?"Optional magic penetration when damage against high-magic-defense frontliners is required.":"Keep CC, peel and durability; forcing penetration onto a support tank is usually a poor trade.";
    variants.push({name:"Versus tanks",items,why});
    if(canPierce&&!sig.sustain&&!sig.dive&&!sig.cc)chosen={...base,label:"Versus tanks",items,why};
  }
  if(sig.dive||sig.cc){
    const items=[...base.items];items[1]="Boots of Resistance";
    if(!isTank&&!items.includes("Frigid Charge"))items[5]="Frigid Charge";
    const why="Defensive boots and peel tools improve survivability against hard engage and control.";
    variants.push({name:"Anti-burst",items,why});
    if(!sig.sustain)chosen={...base,label:"Anti-burst",items,why};
  }
  const swaps=sig.blind?["Healing / lifesteal → anti-heal","Dive / CC → defensive boots","Heavy frontliners → maintain peel first"]:["Roaming income item stays in slot one","Protect the carry before chasing damage","Adapt defenses to enemy threats"];
  return {...chosen,variants:variants.slice(0,4),swaps};
}
const BUILD_OVERRIDES={
  "Dunshan":{label:"Provisional tank Roam (not a verified best build)",items:["Guardian - Radiance","Boots of Fortitude","Ominous Premonition","Succubus Cloak","Frigid Charge","Sage's Sanctuary"],spell:"Flash",arcana:"Tank / durability preset",source:"Provisional post-release role template; verify in-game"},
  "Dun":{label:"Full tank",items:["Boots of Fortitude","Blazing Cape","Ominous Premonition","Eye of the Phoenix","Frigid Charge","Glacial Buckler"],spell:"Execute",arcana:"Fate • Hunt • Void",source:"Curated S16 public build baseline"},
  "Sun Ce":{label:"AD penetration",items:["Meteor","Boots of Fortitude","Axe of Torment","Frigid Charge","Succubus Cloak","Spikemail"],spell:"Flash",arcana:"Red Moon • Mutation • Hunt",source:"Curated S16 public build baseline"},
  "Umbrosa":{label:"Sustained fighter",items:["Boots of Fortitude","Axe of Torment","Deepfrost Siege","Spikemail","Overlord's Might","Pure Sky"],spell:"Flash",arcana:"Mutation • Hunt • Eagle Eye",source:"Curated S16 public build baseline"},
  "Chicha":{label:"Attack speed",items:["Twinblades of Destruction","Boots of Dexterity","Sparkforged Dagger","Doomsday","Spikemail","Daybreaker's Virtue"],spell:"Flash",arcana:"Attack-speed fighter preset",source:"Curated S16 public build baseline"}
};
function challengeOffMetaRoamBuildBaseline(h){
 const lanling=h.n==="Gao Changgong";
 const items=lanling
  ?["Guardian - Redemption","Boots of Resistance","Blazing Cape","Ominous Premonition","Succubus Cloak","Frigid Charge"]
  :["Guardian - Redemption","Boots of Resistance","Frozen Breath","Dawnlight","Ominous Premonition","Succubus Cloak"];
 return {label:"Challenge utility / tank experiment",items,spell:"Flash",
  arcana:"10 Fate • 10 Harmony • 10 Void",
  source:"Challenge-only CC / utility Roam template • experimental, not a verified optimal build"};
}
function adaptiveChallengeOffMetaRoamBuild(h){
 const base=challengeOffMetaRoamBuildBaseline(h),sig=enemyBuildSignals(),variants=[
  {name:"Utility / tank",items:[...base.items],why:"Roaming income, defensive boots, utility and survivability. Prioritizes CC value over a pure AD build."}
 ];
 let chosen={...base,label:sig.blind?"Safe blind":"Utility / tank",
  why:"Experimental Roam setup: use CC and team utility while itemizing for survivability instead of a pure damage build."};
 if(sig.sustain){
  const items=[...base.items],anti=h.n==="Gao Changgong"?"Blazing Cape":"Venomous Staff";
  if(!items.includes(anti))items[2]=anti;
  const why="Enemy sustain justifies an anti-heal slot while retaining roaming income and defensive utility.";
  variants.push({name:"Anti-heal",items,why});chosen={...base,label:"Anti-heal utility",items,why};
 }
 if(sig.dive||sig.cc){
  const items=[...base.items];items[1]="Boots of Resistance";
  if(!items.includes("Frigid Charge"))items[5]="Frigid Charge";
  const why="Keep defensive boots and add a control/peel-oriented defensive slot against dive or crowd control.";
  variants.push({name:"Anti-dive / CC",items,why});
  if(!sig.sustain)chosen={...base,label:"Anti-dive / CC",items,why};
 }
 const swaps=["Roaming income stays in slot one","CC and peel value over pure AD","Adjust defense to visible enemy threats"];
 return {...chosen,variants,swaps};
}
function genericBuild(h,targetLane=h.lane){
  const a=h.archetype.toLowerCase(),lane=targetLane;
  if(a.includes("tank"))return{label:"Tank teamfight",items:["Boots of Fortitude","Blazing Cape","Ominous Premonition","Succubus Cloak","Frigid Charge","Sage's Sanctuary"],spell:lane==="Roam"?"Flash":"Execute",arcana:"Tank / durability preset",source:"Archetype fallback"};
  if(a.includes("support"))return{label:"Utility support",items:["Boots of Tranquility","Guardian - Radiance","Dawnlight","Ominous Premonition","Succubus Cloak","Frigid Charge"],spell:"Flash",arcana:"Support / cooldown preset",source:"Archetype fallback"};
  if(a.includes("mage"))return{label:a.includes("ambush")?"Burst magic":"Magic damage",items:["Boots of the Arcane","Scepter of Reverberation","Savant's Wrath","Insatiable Tome","Void Staff","Splendor"],spell:"Flash",arcana:"Magic penetration preset",source:"Archetype fallback"};
  if(a.includes("marksman"))return{label:a.includes("dps")?"DPS marksman":"Carry marksman",items:["Boots of Dexterity","Doomsday","Shadow Ripper","Eternity Blade","Daybreaker's Virtue","Bloodweeper"],spell:"Flash",arcana:"Attack speed / crit preset",source:"Archetype fallback"};
  if(a.includes("assassin"))return{label:"Burst assassin",items:[lane==="Jungle"?"Rapacious Bite":"Boots of Resistance","Boots of Resistance","Axe of Torment","Cuirass of Savagery","Starbreaker","Sage's Sanctuary"].slice(0,6),spell:lane==="Jungle"?"Smite":"Flash",arcana:"Physical penetration preset",source:"Archetype fallback"};
  return{label:"Bruiser",items:[lane==="Jungle"?"Rapacious Bite":"Boots of Resistance","Axe of Torment","Pure Sky","Cuirass of Savagery","Starbreaker","Sage's Sanctuary"].slice(0,6),spell:lane==="Jungle"?"Smite":"Flash",arcana:"Fighter / penetration preset",source:"Archetype fallback"};
}

/* Off-role templates are intentionally conservative, not hero-optimized meta builds.
   Make sure that no secondary Jungle pick inherits a Clash/Farm spell or item order. */
function flexRoleBaseline(h){
 const lane=state.role,magic=h.archetype.includes("Mage")||h.n==="Sima Yi";
 const tank=h.archetype.includes("Tank")||["Ata","Arthur"].includes(h.n);
 const marks=h.archetype.includes("Marksman")||["Chicha","Chano","Fang"].includes(h.n);
 let items,spell="Flash";
 if(lane==="Jungle"){
   spell="Smite";
   if(magic)items=["Runeblade","Boots of the Arcane","Scepter of Reverberation","Savant's Wrath","Void Staff","Splendor"];
   else if(tank)items=["Giant's Grip","Boots of Resistance","Blazing Cape","Ominous Premonition","Succubus Cloak","Frigid Charge"];
   else if(marks)items=["Rapacious Bite","Boots of Dexterity","Sparkforged Dagger","Doomsday","Daybreaker's Virtue","Blood Rage"];
   else items=["Rapacious Bite","Boots of Resistance","Axe of Torment","Cuirass of Savagery","Starbreaker","Sage's Sanctuary"];
 }else if(lane==="Farm Lane"){
   items=["Boots of Dexterity","Sparkforged Dagger","Doomsday","Daybreaker's Virtue","Blood Rage","Sage's Sanctuary"];
 }else if(lane==="Mid Lane"){
   items=["Boots of the Arcane","Scepter of Reverberation","Savant's Wrath","Insatiable Tome","Void Staff","Splendor"];
 }else if(lane==="Clash Lane"){
   items=magic?["Boots of Resistance","Holy Grail","Insatiable Tome","Savant's Wrath","Void Staff","Splendor"]
     :["Boots of Fortitude","Blazing Cape","Ominous Premonition","Succubus Cloak","Frigid Charge","Sage's Sanctuary"];
 }else return genericBuild(h);
 return {label:"Flex lane provisional",items,spell,arcana:"Provisional flex Arcana — adjust to hero",
   source:"Editorial "+lane+" flex template • verify current patch and hero matchups"};
}
function offMetaBuildBaseline(h){
 const base=state.role==="Jungle"?flexRoleBaseline(h):genericBuild(h,state.role);
 return {...base,label:"Off-meta archetype baseline",
   source:"Experimental "+state.role+" placement • archetype fallback only; not a verified lane build"};
}
function enemyBuildSignals(){
  if(isBlindRank())return{blind:true,frontline:false,sustain:false,dive:false,cc:false};
  const p=enemyProfile();return{blind:false,frontline:p.includes("Heavy frontline"),sustain:p.includes("High sustain"),dive:p.includes("Heavy dive"),cc:p.includes("Heavy CC")};
}
function swapOne(items,from,to){const x=[...items],i=x.indexOf(from);if(i>=0)x[i]=to;else if(!x.includes(to))x[x.length-1]=to;return x}
function adaptiveChallengeMidUtilityBuild(h){
 const base={label:"Utility Mid",items:["Boots of Tranquility","Holy Grail","Frozen Breath","Dawnlight","Ominous Premonition","Succubus Cloak"],spell:"Flash",arcana:"10 Nightmare • 10 Harmony • 10 Mind's Eye",source:"Challenge-only utility Mid template • experimental; no roaming equipment"};
 const sig=enemyBuildSignals(),variants=[{name:"Utility Mid",items:[...base.items],why:"Support-oriented Mid setup emphasizing CC, ally utility, sustain and defensive value while retaining Mid-lane economy."}];
 let chosen={...base,why:"Experimental Dyadia Mid setup: prioritize team utility, sustain and control instead of a pure damage build. This is a Mid-lane itemization template, not a roaming build."};
 if(sig.sustain){const items=[...base.items];items[3]="Venomous Staff";const why="Enemy healing justifies an anti-heal slot while keeping the utility core.";variants.push({name:"Anti-heal utility",items,why});chosen={...base,label:"Anti-heal utility",items,why};}
 if(sig.frontline){const items=[...base.items];items[4]="Void Staff";const why="Enemy frontline makes magic penetration more useful without abandoning the utility core.";variants.push({name:"Anti-frontline utility",items,why});if(!sig.sustain)chosen={...base,label:"Anti-frontline utility",items,why};}
 if(sig.dive||sig.cc){const items=[...base.items];items[0]="Boots of Resistance";items[5]="Frigid Charge";const why="Defensive boots and a control-oriented final slot help against dive or heavy crowd control.";variants.push({name:"Anti-dive / CC",items,why});if(!sig.sustain&&!sig.frontline)chosen={...base,label:"Anti-dive / CC",items,why};}
 return {...chosen,variants:variants.slice(0,4),swaps:["Keep Mid-lane economy; do not buy roaming equipment","CC, sustain and utility over burst-first damage","Adjust anti-heal and defensive slots to visible threats"]};
}
function adaptiveBuild(h){
  if(isChallengeMidUtility(h))return adaptiveChallengeMidUtilityBuild(h);
  if(isChallengeOffMetaRoam(h))return adaptiveChallengeOffMetaRoamBuild(h);
  if(isRoamFlex(h))return adaptiveFlexRoamBuild(h);
  const base=structuredClone(isChallengeMidPlacement(h)?offMetaBuildBaseline(h):isOffMetaPick(h)?offMetaBuildBaseline(h):isNonRoamFlex(h)?flexRoleBaseline(h):(BUILD_OVERRIDES[h.n]||genericBuild(h))),sig=enemyBuildSignals(),variants=[];
  const safe={...base,label:sig.blind?"Safe blind":"Standard",items:[...base.items]};
  variants.push({name:"Standard",items:[...safe.items],why:"Balanced baseline when no specific enemy itemization pressure is confirmed."});
  let chosen={...safe,why:sig.blind?"Enemy draft is hidden. Start with the safe core and adapt after loading in.":"The current draft does not force a stronger build pivot."};
  const isMagic=h.archetype.includes("Mage")||h.n==="Sima Yi",isTank=h.archetype.includes("Tank")||h.archetype.includes("Support"),isMarks=h.archetype.includes("Marksman");
  if(sig.sustain){
    const anti=isMagic?"Venomous Staff":"Mortal Punisher";let items=[...base.items];if(!items.includes(anti))items[isTank?5:4]=anti;
    variants.push({name:"Anti-heal",items,why:`Enemy sustain is high; add ${anti}.`});chosen={...base,label:"Anti-heal",items,why:`High enemy sustain makes ${anti} the most valuable counter pivot.`};
  }
  if(sig.frontline){
    let items=[...base.items],anti=isMagic?"Void Staff":(isMarks?"Daybreaker's Virtue":"Starbreaker");if(!items.includes(anti))items[4]=anti;
    variants.push({name:"Anti-tank",items,why:`Multiple frontliners increase the value of ${anti}.`});if(!sig.sustain)chosen={...base,label:"Anti-tank",items,why:`The enemy has heavy frontline, so penetration becomes a higher priority.`};
  }
  if(sig.dive||sig.cc){
    let items=[...base.items];const defensive=isTank?"Longnight Guardian":"Sage's Sanctuary";if(!items.includes(defensive))items[5]=defensive;if(sig.cc&&items.includes("Boots of Fortitude"))items=swapOne(items,"Boots of Fortitude","Boots of Resistance");
    variants.push({name:"Anti-burst",items,why:`Enemy ${sig.cc?"control":"dive"} pressure warrants earlier survivability.`});if(!sig.sustain&&!sig.frontline)chosen={...base,label:"Anti-burst",items,why:`The draft shows heavy ${sig.cc?"crowd control":"dive"}, so survivability is prioritized over greedier damage.`};
  }
  const swaps=[];if(!sig.blind){swaps.push("Heavy healing → anti-heal");swaps.push("2+ frontliners → penetration");if(sig.cc||sig.dive)swaps.push("Burst/CC → defensive slot earlier")}else{swaps.push("See heavy healing → anti-heal");swaps.push("See tanks stacking defense → penetration");swaps.push("Getting bursted → defensive slot")}
  return{...chosen,spell:base.spell,arcana:base.arcana,source:base.source,variants:variants.slice(0,3),swaps};
}
function itemInitials(name){return name.split(/\s+/).filter(Boolean).map(x=>x[0]).join("").replace(/[^A-Z0-9]/g,"").slice(0,3)||"IT"}
function renderBuildPreview(h){
  const b=adaptiveBuild(h);
  const items=b.items.slice(0,6).map((it,i)=>`<div class="item-card ${ITEM_KIND[it]||""}"><div class="item-icon">${esc(itemInitials(it))}</div><div class="item-name">${esc(it)}</div><div class="item-num">${i+1}</div></div>`).join("");
  const vars=b.variants.map((v,i)=>`<div class="variant-card ${i===0&&b.label==="Standard"?"recommended":v.name===b.label?"recommended":""}"><strong>${esc(v.name)}</strong><span>${esc(v.why)}</span></div>`).join("");
  return `<div class="build-preview"><div class="build-head"><div class="build-title">${isChallengeMidUtility(h)?"Utility Mid Build Preview":isChallengeOffMetaRoam(h)?"Off-Meta Roam Build Preview":isRoamFlex(h)?"Roam-Specific Build Preview":isChallengeMidPlacement(h)?"Challenge Mid Build Preview":isOffMetaPick(h)?"Experimental Off-Meta Build Preview":isNonRoamFlex(h)?"Provisional Flex Build Preview":"Adaptive Build Preview"}</div><span class="build-badge">${esc(b.label)}</span></div><div class="item-strip">${items}</div><div class="build-reason">${esc(b.why)} <span class="muted">• ${esc(b.source)}</span></div>${isChallengeMidUtility(h)?`<div class="hero-meta">Challenge-only Dyadia Utility Mid experiment. This support-oriented build uses CC, sustain and defensive utility without roaming equipment; Mid-lane performance and item tuning remain unverified.</div>`:isChallengeOffMetaRoam(h)?`<div class="hero-meta">Challenge-only CC / utility Roam experiment. The template uses roaming, defensive and utility items instead of a pure AD build; its lane performance and item tuning remain unverified.</div>`:isRoamFlex(h)?`<div class="hero-meta">Start with basic roaming-income gear. Slot 1 shows its eventual upgraded item, not the first full-price purchase.</div>`:isChallengeMidPlacement(h)?`<div class="hero-meta">Challenge-approved Support Mid experiment. This is an archetype fallback, not a validated Mid build; confirm items and spell in-game.</div>`:isOffMetaPick(h)?`<div class="hero-meta">Experimental placement: this is an archetype fallback, not a tested build for ${esc(state.role)}. Confirm items and spell in-game.</div>`:isNonRoamFlex(h)?`<div class="hero-meta">Flex build is an unverified starting template, not a hero-specific recommendation. Jungle: buy the basic jungle component first.</div>`:""}<div class="build-swaps">${b.swaps.map(x=>`<span class="swap-chip">${esc(x)}</span>`).join("")}</div><details class="build-details"><summary>Show alternatives, spell & Arcana</summary><div class="build-variants">${vars}</div><div class="hero-meta" style="margin-top:7px">Spell: ${esc(b.spell)} • Arcana: ${esc(b.arcana)}</div></details></div>`;
}
function scoreBreakdown(h){
 const [solo,carry,ease]=candidateStats(h),w=RANK_WEIGHT[state.rank],issues=allyIssues(),enemy=enemyProfile(),match=matchupInfo(h),syn=synergyInfo(h),comfort=heroPowerComfort(h);
 const soloPart=solo*w.solo+carry*w.carry+ease*w.ease,known=visibleAllies().filter(Boolean).length;
 const repairTrust=isBlindRank()?(known<3?0:known===3?.55:1):1;
 const repairPart=fitScore(h,issues,enemy)*w.fit*repairTrust,metaPart=TIER_SCORE[candidateTier(h)]*w.meta,blindPart=blindPickBonus(h),comfortPart=comfort.score,patchPart=0;
 const challenge=state.challengeMode&&window.HOKChallenge?window.HOKChallenge.scoreChallengePick(h,{role:state.role,rank:state.rank,rankBand:state.challengeRankBand,allies:visibleAllies().filter(Boolean).map(hero).filter(Boolean)}):{score:0,tags:[]};
 const total=soloPart+repairPart+metaPart+match.score+syn.score+blindPart+comfortPart+patchPart+challenge.score;
 return{total,patchPart,soloPart,repairPart,metaPart,blindPart,comfortPart,comfort,match,syn,challengePart:challenge.score,challengeTags:challenge.tags||[]};
}
function scoreHero(h){return scoreBreakdown(h).total}

// The shortlist is available from the first second: a primary pick and different
// frontline/damage contingencies.  It is advisory; it never locks HoK itself.
/* v0.18.0: Safety evaluation is a hard gate, never a score masquerading as a probability. */
const currentIntent=()=>acct().draftIntent==="normal"?"normal":"ranked";
function alliedLaneCoverage(){
  const allies=visibleAllies().filter(Boolean).map(n=>{
    const h=hero(n);
    return h?{name:h.n,lane:h.lane,lanes:heroLanes(h),archetype:h.archetype,traits:traits(h)}:null;
  }).filter(Boolean);
  return window.HOKDraftSafety.roleCoverage(allies);
}
function safetyFor(h){
  if(state.role!=="Roam"||!h)return{status:"not-applicable",reasons:[]};
  const candidate={name:h.n,lane:h.lane,archetype:h.archetype,profile:heroProfile(h),frontlineClass:heroProfile(h).frontlineClass,traits:candidateTraits(h)};
  const mapHero=n=>{const x=hero(n);return x?{name:x.n,lane:x.lane,lanes:heroLanes(x),archetype:x.archetype,profile:heroProfile(x),frontlineClass:heroProfile(x).frontlineClass,traits:traits(x)}:null};
  const match=matchupInfo(h);
  const enemies=isBlindRank()?[]:state.enemies.filter(Boolean).map(mapHero).filter(Boolean);
  const allies=visibleAllies().filter(Boolean).map(mapHero).filter(Boolean);
  return window.HOKDraftSafety.safety(candidate,allies,enemies,{
    blind:isBlindRank(),hardCounter:!!(match.laneDanger.length||match.danger.length>=2)
  });
}
function eligibleOwnedPool(){
  if(isVersatileUnassigned())return[];
  const owned=new Set(acct().owned);
  const blocked=new Set([...(isBlindRank()?visibleAllies():[...state.allies,...state.enemies,...state.bans]),state.myPick].filter(Boolean));
  return HEROES.filter(h=>owned.has(h.n)&&(state.challengeMode?isMyPickRoleLegal(h):(heroPlaysLane(h,state.role)||state.offMetaLaneMode))&&!blocked.has(h.n))
    .map(h=>({h,b:scoreBreakdown(h),safety:safetyFor(h)}))
    .sort((a,b)=>b.b.total-a.b.total);
}
function recommendationPool(){
 const normal=currentIntent()==="normal";
 return eligibleOwnedPool().filter(x=>{
  if(state.role!=="Roam")return true;
  if(["frontline","recommended","ally-compatible"].includes(x.safety.status))return true;
  return normal&&x.safety.status==="conditional";
 }).sort((a,b)=>{
  const score=x=>x.b.total-({"ally-compatible":12,"recommended":5,"conditional":18}[x.safety.status]||0);
  return score(b)-score(a);
 });
}
function quickPool(){return recommendationPool();}
function safetyNotice(h){
  if(state.role!=="Roam")return "";
  const x=safetyFor(h);
  if(x.status==="frontline")return "";
  return '<div class="warning-line">Non-tank Roam safety: '+esc(x.status.toUpperCase())+' — '+esc(x.reasons.join(" "))+'</div>';
}
function patchNotice(h){
  const patch=window.HOKDraftSafety.PATCH[h.n];
  return patch?'<div class="recommendation-label">Oct 21 patch: '+esc(patch.direction)+' — '+esc(patch.impact)+' (competitive impact unverified)</div>':"";
}
let exploreHeroName="";
function renderHeroExplorer(){
  const select=$("heroExplorer"),root=$("heroExplorerResult"),intent=$("matchIntent");
  if(!select||!root)return;
  if(isVersatileUnassigned()){select.innerHTML="";root.textContent="Versatile is selected. Choose the role assigned by matchmaking above to inspect eligible heroes.";return}
  if(intent)intent.value=currentIntent();
  const all=eligibleOwnedPool();
  if(!all.length){select.innerHTML="";root.textContent="No owned eligible heroes in this lane.";return}
  if(!all.some(x=>x.h.n===exploreHeroName))exploreHeroName=all[0].h.n;
  select.innerHTML=all.map(x=>'<option value="'+esc(x.h.n)+'">'+esc(displayName(x.h))+'</option>').join("");
  select.value=exploreHeroName;
  const x=all.find(a=>a.h.n===exploreHeroName);
  const v=x.safety,score=Math.round(x.b.total);
  const verdict=isOffMetaPick(x.h)?"EXPERIMENTAL OFF-META PLACEMENT — lane performance is unverified":state.role==="Roam"?(v.status==="frontline"?"Standard frontline evaluation":v.status==="rejected"?"REJECTED — composition not supported":v.status==="conditional"?"CONDITIONAL — enemy information incomplete":v.status==="insufficient"?"INSUFFICIENT — more teammates needed":v.status==="manual-review"?"MANUAL REVIEW — teammate flex lane unconfirmed":v.status==="recommended"?"DRAFT-COMPATIBLE — no guarantee":v.status==="ally-compatible"?"ALLY-COMPATIBLE — enemies hidden":"Not assessed"):"No Roam safety gate required";
  const reasons=v.reasons?.length?v.reasons.join(" "):"This hero is eligible for the selected lane.";
  root.innerHTML='<strong>'+esc(displayName(x.h))+'</strong> · '+esc(draftLaneLabel(x.h))+' · Draft score '+score+
    '<div class="recommendation-label">'+esc(verdict)+'</div><div class="muted">'+esc(reasons)+'</div>'+
    (x.safety.status!=="frontline"&&state.role==="Roam"?'<div class="muted">Draft suitability is advisory, not a win-rate guarantee. Teammate lanes are inferred, not confirmed.</div>':"")+
    patchNotice(x.h);
}
function quickCandidates(pool){
 if(!pool.length)return[];
 const result=[],add=(x,label)=>{if(x&&!result.some(v=>v.h.n===x.h.n))result.push({...x,label})};
 const first=pool.find(x=>x.safety.status!=="conditional")||pool[0];
 const label=x=>x.safety.status==="recommended"?"DRAFT FIT":x.safety.status==="ally-compatible"?"ALLY FIT · ENEMY UNKNOWN":x.safety.status==="conditional"?"CONDITIONAL · REVIEW":"BEST NOW";
 add(first,label(first));
 if(state.role==="Roam"){
  const alternative=pool.find(x=>heroProfile(x.h).frontlineClass==="none"&&["recommended","ally-compatible","conditional"].includes(x.safety.status));
  if(alternative)add(alternative,label(alternative));
 }
 const needsTank=allyIssues().some(t=>t==="No frontline anchor"||t==="No frontline"||t==="Fragile composition");
 if(needsTank||result.length<2){
  const anchor=pool.find(x=>!result.some(y=>y.h.n===x.h.n)&&heroProfile(x.h).frontlineClass==="anchor");
  if(anchor)add(anchor,"FRONTLINE ANCHOR");
  else {const secondary=pool.find(x=>!result.some(y=>y.h.n===x.h.n)&&heroProfile(x.h).frontlineClass==="secondary");if(secondary)add(secondary,"SECONDARY FRONTLINE");}
 }
 add(pool.find(x=>!result.some(y=>y.h.n===x.h.n)&&candidateTraits(x.h).some(t=>["damage","burst","dps","duelist"].includes(t))),"DAMAGE OPTION");
 for(const x of pool)if(result.length<3)add(x,"ALTERNATIVE");
 return result.slice(0,3);
}
function displayedQuickCandidates(){
  const pool=quickPool(),current=quickCandidates(pool);
  if(!quickHeldNames)return current;
  const held=quickHeldNames.map(name=>pool.find(x=>x.h.n===name)).filter(Boolean);
  const result=held.map((x,i)=>({...x,label:i===0?"HELD PICK":"HELD BACKUP"}));
  for(const c of current){if(result.length>=3)break;if(!result.some(x=>x.h.n===c.h.n))result.push({...c,label:"REPLACEMENT"})}
  return result;
}
function holdQuickShortlist(){quickHeldNames=quickCandidates(quickPool()).map(x=>x.h.n)}
function renderQuickDecision(){
  const el=$("quickDecisionPanel");if(!el)return;
  el.classList.toggle("hidden",!isBlindRank()||isVersatileUnassigned());if(!isBlindRank()||isVersatileUnassigned())return;
  const left=quickRemaining(),phase=left<=5?"emergency":left<=10?"commit":"normal";
  const known=visibleAllies().filter(Boolean).length,unknown=4-known;
  const choices=displayedQuickCandidates();
  el.classList.toggle("quick-emergency",phase==="emergency");
  el.classList.toggle("quick-commit",phase==="commit");
  $("quickTime").textContent="0:"+String(left).padStart(2,"0");
  $("quickTime").className="quick-time "+phase;
  $("quickStart").textContent=quickRunning?"Pause timer":left===30?"Start 30s":left===0?"Restart 30s":"Resume";
  $("quickHold").textContent=quickHeldNames?"Re-evaluate picks":"Hold picks";
  const desc=quickHeldNames?"Final picks held; change only if necessary."
    :left<=10?"Commit now — do not wait for missing intentions."
    :unknown===0?"All four teammate choices known. Pick your hero."
    :`${known}/4 teammates known; ${unknown} still unknown. Choose a safe fallback now.`;
  $("quickNote").textContent=desc;
  $("quickChoices").innerHTML=choices.length?choices.map((x,i)=>{
    const h=x.h,b=x.b,traitsList=candidateTraits(h),profile=heroProfile(h),sub=profile.frontlineClass==="anchor"?(traitsList.includes("cc")?"Frontline anchor + CC":"Frontline anchor"):profile.frontlineClass==="secondary"?"Bruiser / secondary frontline":profile.peel?(profile.disengage?"Peel / disengage":"Peel / utility"):traitsList.includes("cc")?"Crowd control":traitsList.includes("damage")?"Damage / pressure":"Utility option";
    return `<button type="button" class="quick-card ${i===0?"quick-first":""}${state.myPick===h.n?" quick-picked":""}" data-quick-pick="${esc(h.n)}" aria-pressed="${String(state.myPick===h.n)}" title="Set ${esc(displayName(h))} as My Slot"><span class="quick-card-top"><span class="quick-label">${esc(x.label)}</span><span class="quick-pick-action">${state.myPick===h.n?"PICKED":"+ PICK"}</span></span><strong>${esc(displayName(h))}</strong><span class="quick-sub">${esc(sub)}</span><span class="quick-score">${Math.round(b.total)} <span>score</span></span></button>`
  }).join(""):`<div class="muted">No available owned heroes for ${esc(state.role)}. Check Roster or role.</div>`;
  const hint=$("quickUncertainty");
  hint.textContent=unknown?"Unrevealed picks are unknown, not assumed missing roles.":"Four teammates entered. Lane assignments are inferred, not confirmed; enemy picks remain hidden.";
}
function renderQuickAllyMatches(){
 const input=$("quickAllyInput"),root=$("quickAllyMatches");if(!input||!root)return;
 const query=input.value.trim().toLowerCase();if(query.length<2){root.innerHTML="";return}
 const matches=HEROES.filter(h=>available(h.n)&&[h.n,...(h.aliases||[])].some(n=>n.toLowerCase().includes(query)))
  .sort((a,b)=>Number(!a.n.toLowerCase().startsWith(query))-Number(!b.n.toLowerCase().startsWith(query))||a.n.localeCompare(b.n)).slice(0,6);
 root.innerHTML=matches.length?matches.map(h=>`<button type="button" class="quick-match" data-quick-hero="${esc(h.n)}">${esc(displayName(h))} <small>${esc(laneLabel(h))}</small></button>`).join(""):'<span class="muted">No unused hero matches.</span>';
}
function quickAddAlly(name){
 if(!isBlindRank()||!available(name))return;
 const i=visibleAllies().findIndex(n=>!n);if(i<0){setStatus("Four teammate slots are already filled; clear a slot to change a pick.");return}
 state.allies[i]=name;picker={group:"allies",index:Math.min(3,i+1)};$("quickAllyInput").value="";$("quickAllyMatches").innerHTML="";
 save();renderSlots();refreshSlotEntry();liveAnalyze();setStatus(displayName(hero(name))+" recorded as teammate "+(i+1));
}
function confidenceInfo(h,b){const allies=visibleAllies().filter(Boolean).length,enemies=isBlindRank()?0:state.enemies.filter(Boolean).length,total=allies+enemies;let level="Low",why=isBlindRank()?"Limited teammate information":"Sparse draft information";if(isBlindRank()){if(allies>=3){level="High";why="Most teammate choices visible"}else if(allies>=1){level="Medium";why="Partial teammate composition"}}else if((b.match.evidence>=1&&total>=4)||total>=7){level="High";why=b.match.evidence?"Direct matchup evidence + developed draft":"Developed team compositions"}else if(total>=3||b.match.evidence>=1){level="Medium";why=b.match.evidence?"Some direct matchup evidence":"Partial composition information"}if(isChallengeMidPlacement(h)){level="Low";why=isChallengeMidUtility(h)?"Challenge-approved utility Mid experiment; Mid performance is unverified":"Challenge-approved Support Mid experiment; Mid performance is unverified"}else if(isOffMetaPick(h)){level="Low";why="Off-meta lane evidence and role-specific performance are unverified"}else if(isNonRoamFlex(h)){if(level==="High")level="Medium";why="Flex-role matchups and scoring are provisional"}if(state.role==="Roam"&&!candidateTraits(h).includes("frontline")&&!isOffMetaPick(h)&&!isChallengeOffMetaRoam(h)){
 const v=safetyFor(h);
 if(["recommended","ally-compatible"].includes(v.status)){level="Medium";why=v.status==="ally-compatible"?"Allied structure fits; enemy champions are hidden":"Draft structure and visible enemy threats screened"}
 else{level="Low";why="Draft coverage, enemy information or counter-risk requires review"}
}if(isChallengeOffMetaRoam(h)){level="Low";why="Challenge-only off-meta Roam experiment; CC utility and tank itemization are unverified"}return{level,why,cls:level.toLowerCase()}}
function pickType(h,b){if(isChallengeMidUtility(h))return{label:"Utility Mid · Experimental",cls:"risk"};if(isChallengeOffMetaRoam(h))return{label:"Off-Meta Roam · Experimental",cls:"risk"};if(isChallengeMidPlacement(h))return{label:"Challenge Flex · Experimental",cls:"risk"};if(isOffMetaPick(h))return{label:"Off-Meta · Experimental",cls:"risk"};if(state.role==="Roam"){const v=safetyFor(h);if(v.status==="recommended")return{label:"Draft-compatible",cls:"synergy"};if(v.status==="ally-compatible")return{label:"Ally fit; enemy hidden",cls:"synergy"};if(v.status!=="frontline")return{label:"Conditional — review",cls:"risk"}}const [solo,carry,ease]=candidateStats(h);if(isBlindRank()){if(b.repairPart>=30)return{label:"Team fix",cls:"teamfix"};if(b.syn.explicit.length)return{label:"Synergy pick",cls:"synergy"};if(solo>=4&&ease>=3)return{label:"Safe blind pick",cls:"safe"};if(carry>=5)return{label:"Carry pick",cls:"carry"};return{label:"Balanced blind pick",cls:"safe"}}if(b.match.laneDanger.length)return{label:"Risky countered pick",cls:"risk"};if(b.match.laneStrong.length||b.match.strong.length>=2)return{label:"Counterpick",cls:"counter"};if(b.repairPart>=30)return{label:"Team fix",cls:"teamfix"};if(b.syn.explicit.length)return{label:"Synergy pick",cls:"synergy"};if(state.enemies.filter(Boolean).length<=1&&solo>=4&&ease>=3)return{label:"Safe blind pick",cls:"safe"};if(carry>=5)return{label:"Carry pick",cls:"carry"};return{label:"Balanced pick",cls:"safe"}}
function reason(h,b){
 const tr=candidateTraits(h),issues=allyIssues(),enemy=enemyProfile(),bits=[],stats=candidateStats(h),solo=stats[0],carry=stats[1],m=b||scoreBreakdown(h);
 if(isChallengeMidUtility(h))bits.push("challenge-approved utility Mid experiment; support-style itemization and lane performance are unverified");
 else if(isChallengeOffMetaRoam(h))bits.push("challenge-approved off-meta Roam experiment; CC and utility tank itemization are unverified");
 else if(isChallengeMidPlacement(h))bits.push("challenge-approved experimental Mid placement; performance is unverified");
 else if(isOffMetaPick(h))bits.push("experimental off-meta placement in "+state.role+"; lane performance is unverified");
 else if(isNonRoamFlex(h))bits.push("documented "+state.role+" flex; provisional off-role strength");
 if(m.challengeTags?.length)bits.push(m.challengeTags[0]);
 if(m.comfort?.score>=7)bits.push("high account familiarity");else if(m.comfort?.score>=4)bits.push("account familiarity boost");
 if(isBlindRank()&&solo>=4)bits.push("safe blind-pick profile");
 if(m.match.laneStrong.length)bits.push("lane matchup edge into "+m.match.laneStrong.slice(0,2).map(n=>displayName(hero(n))).join(" + "));else if(m.match.strong.length)bits.push("direct matchup edge into "+m.match.strong.slice(0,2).map(n=>displayName(hero(n))).join(" + "));
 if(m.syn.partnerMatches?.length){const p=m.syn.partnerMatches[0];bits.push(displayName(hero(p.partner))+" synergy: "+p.type.toLowerCase()+" — "+p.reason)}else if(m.syn.explicit.length)bits.push("documented synergy with "+m.syn.explicit.slice(0,2).map(n=>displayName(hero(n))).join(" + "));
 if(solo>=5)bits.push("high solo-queue independence");else if(solo>=4)bits.push("reliable without coordinated teammates");
 if(issues.includes("No frontline anchor")&&heroProfile(h).frontlineClass==="anchor")bits.push("adds a durable frontline anchor");else if(issues.includes("No frontline anchor")&&heroProfile(h).frontlineClass==="secondary")bits.push("adds secondary frontline durability, but does not replace a tank anchor");
 if(issues.includes("No frontline")&&heroProfile(h).frontlineClass!=="none")bits.push("repairs your frontline");
 if(issues.includes("Low crowd control")&&tr.includes("cc"))bits.push("adds needed CC");
 if(issues.includes("No reliable engage")&&tr.includes("engage"))bits.push("adds initiation");
 if(issues.includes("Backline lacks peel")&&tr.includes("peel"))bits.push("protects your backline");
 if(enemy.includes("Heavy dive")&&(tr.includes("frontline")||tr.includes("peel")||tr.includes("cc")))bits.push("better into enemy dive");
 if(carry>=5)bits.push("high carry ceiling");
 if(isRoamFlex(h))bits.push("Roam role: "+candidateFocus(h).toLowerCase());else if(isOffMetaPick(h))bits.push("primary-lane tier does not establish off-meta strength");
 else if(h.tier==="S"||h.tier==="A")bits.push(h.tier+"-tier meta baseline");
 return(bits.slice(0,3).join("; ")||"solid role fit for this draft")+".";
}
function detailTags(h,b){
 let html="";
 if(b.challengeTags?.length)html+='<div class="recommendation-label">Challenge priority</div><div class="tags">'+b.challengeTags.map(n=>'<span class="tag challenge-tag">◆ '+esc(n)+'</span>').join("")+'</div>';
 if(b.match.strong.length)html+=`<div class="recommendation-label">Direct matchup edges</div><div class="tags">${b.match.strong.map(n=>`<span class="tag match-good">✓ ${esc(displayName(hero(n)))}</span>`).join("")}</div>`;
 if(b.match.danger.length)html+=`<div class="recommendation-label">Enemy threats to this pick</div><div class="tags">${b.match.danger.map(n=>`<span class="tag match-bad">⚠ ${esc(displayName(hero(n)))}</span>`).join("")}</div>`;
 if(b.syn.explicit.length||b.syn.labels.length)html+=`<div class="recommendation-label">Synergy</div><div class="tags">${(b.syn.partnerMatches||[]).slice(0,3).map(p=>`<span class="tag syn-good" title="${esc(p.reason)}">${esc(displayName(hero(p.partner)))} · ${esc(p.type)}</span>`).join("")}${b.syn.explicit.filter(n=>!(b.syn.partnerMatches||[]).some(p=>p.partner===n)).map(n=>`<span class="tag syn-good">★ ${esc(displayName(hero(n)))}</span>`).join("")}${b.syn.labels.map(n=>`<span class="tag syn-good">+ ${esc(n)}</span>`).join("")}</div>`;
 if(b.comfort?.current!=null)html+=`<div class="recommendation-label">Your account</div><div class="tags"><span class="tag ${b.comfort.score>=7?"comfort-good":"comfort-mid"}">◆ ${formatPower(b.comfort.current)} Hero Power • +${Math.round(b.comfortPart)} comfort</span></div>`;
 if(b.match.laneDanger.length)html+=`<div class="warning-line">Lane warning: ${b.match.laneDanger.map(n=>esc(displayName(hero(n)))).join(" + ")}</div>`;
 return html;
}
function draftPlan(){const issues=allyIssues(),enemy=enemyProfile(),allies=visibleAllies().filter(Boolean).length,enemies=isBlindRank()?0:state.enemies.filter(Boolean).length;const priority=issues.length?issues.slice(0,2).join(" + "):"No urgent team repair";const threat=isBlindRank()?"Hidden in blind pick":(enemy.length?enemy.slice(0,2).join(" + "):"Enemy draft still unclear");let info=isBlindRank()?"Blind selection":"Early draft";if(!isBlindRank()){if(allies+enemies>=7)info="Late draft";else if(allies+enemies>=4)info="Mid draft"}return{priority,threat,info,allies,enemies}}
function renderDraftIntelligence(){
 const root=$("draftIntelligence");if(!root)return;
 const side=state.draftSide==="blue"?"blue":"red",isRed=side==="red";
 const sideName=isRed?"Red / Crimson":"Blue / Azure";
 const start=isRed?"Top-right":"Bottom-left",push=isRed?"Bottom-left":"Top-right";
 const enemyNames=isBlindRank()?[]:state.enemies.filter(Boolean);
 const pool=isBlindRank()?[]:recommendationPool();
 const counter=pool.filter(x=>x.b.match.laneStrong.length||x.b.match.strong.length).slice(0,3);
 const defensive=pool.filter(x=>{const tr=candidateTraits(x.h);return tr.includes("peel")||tr.includes("cc")||tr.includes("frontline")}).slice(0,3);
 const flexNames=["Biron","Sun Ce","Flowborn","Ziya"].filter(n=>{const h=hero(n);return h&&heroPlaysLane(h,state.role)&&heroLanes(h).length>1});
 const advantageMode=isBlindRank()?"blind":enemyNames.length?"enemies":"empty";
 if(advantageMode!==draftAdvantageModeKey){
  draftAdvantageModeKey=advantageMode;
  isDraftAdvantageOpen=advantageMode==="enemies";
 }
 const advantageBadge=isBlindRank()?"Enemy hidden":counter.length?(counter.length+" counter"+(counter.length===1?"":"s")):flexNames.length?(flexNames.length+" flex"):enemyNames.length?(enemyNames.length+" enemy pick"+(enemyNames.length===1?"":"s")):"No enemy picks";
 const chip=(n,detail="")=>'<span class="di-chip">'+esc(displayName(hero(n))||n)+(detail?' · '+esc(detail):"")+'</span>';
 const counterHtml=counter.length?counter.map(x=>chip(x.h.n,x.b.match.laneStrong.length?"lane edge":"matchup edge")).join(""):'<span class="di-muted">'+(enemyNames.length?"No direct counter signal in the current owned shortlist; composition fit remains active.":"Enter visible enemy picks to surface direct counter-pick evidence.")+'</span>';
 const peelHtml=defensive.length?defensive.map(x=>chip(x.h.n,candidateTraits(x.h).filter(t=>["peel","cc","frontline"].includes(t)).slice(0,2).join(" / "))).join(""):'<span class="di-muted">No owned peel/frontline option surfaced in the current lane shortlist.</span>';
 const flexHtml=flexNames.length?flexNames.map(n=>chip(n,heroLanes(hero(n)).length+" lanes")).join(""):'<span class="di-muted">No listed flex example is currently eligible for '+esc(state.role)+'. Check the full roster for other documented flexes.</span>';
 const knownEarly=enemyNames.filter(n=>{const h=hero(n);return h&&["Roving Assassin","Burst Assassin","Charger","Assassin Fighter"].includes(h.archetype)});
 const macro=knownEarly.length?'Potential early skirmish pressure from '+knownEarly.map(n=>displayName(hero(n))).join(", ")+'. Avoid forced level 1–2 trades until lane matchups and nearby rotations are clear.':'Do not assume your side has the stronger level 1–2 skirmish. Avoid forced early trades until both compositions and nearby rotations are clear.';
 const pickNote=isBlindRank()?"Blind Pick: enemy picks are hidden, so counter-draft signals are intentionally suppressed.":enemyNames.length?"Reactive window: "+enemyNames.length+" enemy pick"+(enemyNames.length===1?"":"s")+" recorded. Use matchup evidence where available.":"Later-pick guidance: enter Blue's priority locks as they appear; the module will surface owned answers.";
 root.innerHTML='<div class="di-head"><div><div class="di-kicker">Draft assistant module</div><strong>'+sideName+' side</strong></div><div class="di-side-switch" role="group" aria-label="Draft side"><button type="button" data-draft-side="red" class="'+(isRed?"active red":"")+'" aria-pressed="'+isRed+'">Crimson</button><button type="button" data-draft-side="blue" class="'+(!isRed?"active blue":"")+'" aria-pressed="'+(!isRed)+'">Azure</button></div></div>'+
 '<div class="di-map"><div><span class="di-label">MAP ORIENTATION</span><strong>'+start+' start</strong><small>'+sideName+' opening side</small></div><span class="di-arrow" aria-hidden="true">'+(isRed?"↙":"↗")+'</span><div><span class="di-label">LANE PRESSURE</span><strong>'+push+' push</strong><small>Mirrored map reference</small></div></div>'+
 '<div class="di-section"><button type="button" class="di-adv-toggle" data-draft-advantage-toggle aria-expanded="'+isDraftAdvantageOpen+'" aria-controls="draftAdvantageContent" aria-label="'+(isDraftAdvantageOpen?"Collapse":"Expand")+' Draft advantage"><span class="di-adv-title">Draft advantage</span><span class="di-adv-meta"><span class="di-state">'+esc(advantageBadge)+'</span><span class="di-chevron" aria-hidden="true">'+(isDraftAdvantageOpen?"▾":"▸")+'</span></span></button>'+
 '<div class="di-adv-content" id="draftAdvantageContent"'+(isDraftAdvantageOpen?"":" hidden")+'><div class="di-copy">'+esc(pickNote)+'</div><div class="di-subtitle">Counter-picks</div><div class="di-chips">'+counterHtml+'</div><div class="di-subtitle">Peel / disengage options</div><div class="di-chips">'+peelHtml+'</div><div class="di-subtitle">Flexible lane options · '+esc(state.role)+'</div><div class="di-chips">'+flexHtml+'</div></div></div>'+
 '<div class="di-warning"><strong>Macro / Roam note</strong><p>Remember the '+(isRed?"Crimson":"Azure")+' map orientation: start '+start.toLowerCase()+', push reference '+push.toLowerCase()+'. '+esc(macro)+'</p></div>';
}
function renderDraftSummary(){
 const p=draftPlan(),third=isBlindRank()?p.allies+" of 4 teammate choices entered":p.allies+" ally / "+p.enemies+" enemy picks entered";
 const picked=state.myPick?esc(displayName(hero(state.myPick)))+" · "+esc(draftLaneLabel(hero(state.myPick))):"Not selected";
 $("draftSummary").innerHTML='<div class="draft-summary"><div class="draft-summary-title">'+(isBlindRank()?"Blind-pick plan":"Draft plan")+'</div><div class="draft-summary-grid"><div class="summary-cell"><strong>'+esc(p.priority)+'</strong><span>ally priority</span></div><div class="summary-cell"><strong>'+esc(p.threat)+'</strong><span>'+(isBlindRank()?"enemy information":"enemy read")+'</span></div><div class="summary-cell"><strong>'+esc(p.info)+'</strong><span>'+esc(third)+'</span></div></div><div class="draft-summary-my-pick"><strong>My slot:</strong> '+picked+(!PHONE_DEVICE?'<button type="button" class="btn draft-summary-my-pick-action" id="editMyPick">'+(state.myPick?"Change My Pick":"Set My Pick")+'</button>':'')+'</div></div>';
}
const TOUCH_DRAFT_LANES=["All","Clash Lane","Jungle","Mid Lane","Farm Lane","Roam"];
const TOUCH_PAGE_SIZE=12;
function touchNextTarget(group){const limit=group==="allies"&&isBlindRank()?4:5;const index=state[group].slice(0,limit).findIndex(n=>!n);return index<0?null:{group,index}}
function renderTouchDraftPanel(){
 const panel=$("touchDraftPanel");if(!panel)return;
 if(isVersatileUnassigned()){panel.classList.add("hidden");$("touchDraftHint").textContent="Choose the lane assigned by matchmaking before selecting your hero.";return}
 panel.classList.remove("hidden");
 if(isBlindRank()&&(touchDraftMode==="enemies"||touchDraftMode==="bans")){touchDraftMode="allies";touchDraftTarget=null}
 document.querySelectorAll("[data-touch-mode]").forEach(b=>{const mode=b.dataset.touchMode,hide=isBlindRank()&&(mode==="enemies"||mode==="bans");b.hidden=hide;b.classList.toggle("active",mode===touchDraftMode);});
 const filters=$("touchDraftFilters"),cards=$("touchDraftCards"),pager=$("touchDraftPager"),prev=$("touchDraftPrev"),next=$("touchDraftNext"),pageInfo=$("touchDraftPageInfo");
 const clear=$("clearMyPick");if(clear)clear.hidden=!state.myPick;
 if(touchDraftMode==="myPick"){
  const pool=recommendationPool(),cap=urgencyLevel()==="emergency"?1:urgencyLevel()==="commit"?3:5;
  let list=pool;
  if(state.offMetaLaneMode&&!state.challengeMode){
   filters.classList.remove("hidden");
   filters.innerHTML=TOUCH_DRAFT_LANES.map(l=>'<button type="button" class="btn touch-lane-filter '+(touchDraftLane===l?"active":"")+'" data-touch-lane="'+esc(l)+'">'+(l==="All"?"All owned":esc(l.replace(" Lane","")))+'</button>').join("");
   if(touchDraftLane!=="All")list=list.filter(x=>x.h.lane===touchDraftLane);
   const pages=Math.max(1,Math.ceil(list.length/TOUCH_PAGE_SIZE));touchDraftPage=Math.max(0,Math.min(touchDraftPage,pages-1));
   const shown=list.slice(touchDraftPage*TOUCH_PAGE_SIZE,(touchDraftPage+1)*TOUCH_PAGE_SIZE);
   pager.classList.toggle("hidden",pages<=1);pageInfo.textContent=(touchDraftPage+1)+" / "+pages;
   prev.disabled=touchDraftPage<=0;next.disabled=touchDraftPage>=pages-1;
   cards.innerHTML=shown.map((x,i)=>{const h=x.h,b=x.b,type=pickType(h,b),conf=confidenceInfo(h,b);return '<button type="button" class="touch-pick-card '+(i===0&&touchDraftPage===0?"touch-pick-best":"")+'" data-touch-pick="'+esc(h.n)+'"><span class="touch-pick-top"><b>'+esc(type.label)+'</b><b>'+Math.round(b.total)+'</b></span><strong>'+esc(displayName(h))+'</strong><span class="touch-pick-meta">'+esc(draftLaneLabel(h))+' · '+esc(h.archetype)+'</span><span class="touch-pick-foot">'+esc(conf.level)+' confidence · Tap to set as My Slot</span></button>'}).join("")||'<div class="touch-draft-empty">No owned heroes match this native-lane filter.</div>';
  }else{
   filters.classList.add("hidden");pager.classList.add("hidden");
   cards.innerHTML=pool.slice(0,cap).map((x,i)=>{const h=x.h,b=x.b,type=pickType(h,b),conf=confidenceInfo(h,b);return '<button type="button" class="touch-pick-card '+(i===0?"touch-pick-best":"")+'" data-touch-pick="'+esc(h.n)+'"><span class="touch-pick-top"><b>#'+(i+1)+' · '+esc(type.label)+'</b><b>'+Math.round(b.total)+'</b></span><strong>'+esc(displayName(h))+'</strong><span class="touch-pick-meta">'+esc(draftLaneLabel(h))+' · '+esc(h.archetype)+'</span><span class="touch-pick-foot">'+esc(conf.level)+' confidence · Tap to set as My Slot</span></button>'}).join("")||'<div class="touch-draft-empty">No unselected owned recommendations are available for this role. Check your roster or clear My Slot.</div>';
  }
  $("touchDraftTarget").textContent=state.myPick?"Current: "+displayName(hero(state.myPick)):"Choose your hero";
  $("touchDraftHint").textContent=state.offMetaLaneMode&&!state.challengeMode
   ?"Off-Meta Mode: browse your full owned roster by native lane. Picks outside their documented lanes are marked experimental and scored conservatively."
   :state.myPick?"Your selected hero is saved to this account. Tap another recommendation to change it."
   :"Ranked suggestions from your owned heroes. Tap a card to set your own pick; no typing required.";
  return;
 }
 const group=touchDraftMode;
 if(!["allies","enemies","bans"].includes(group))return;
 if(!touchDraftTarget||touchDraftTarget.group!==group)touchDraftTarget=touchNextTarget(group);
 const target=touchDraftTarget,existing=target?state[group][target.index]:null;
 filters.classList.remove("hidden");
 filters.innerHTML=TOUCH_DRAFT_LANES.map(l=>'<button type="button" class="btn touch-lane-filter '+(touchDraftLane===l?"active":"")+'" data-touch-lane="'+esc(l)+'">'+(l==="All"?"All lanes":esc(l.replace(" Lane","")))+'</button>').join("");
 let list=HEROES.filter(h=>(touchDraftLane==="All"||heroPlaysLane(h,touchDraftLane))&&(available(h.n)||h.n===existing));
 if(group==="bans")list=[...list].sort((a,b)=>({S:0,A:1,B:2,C:3}[a.tier]-({S:0,A:1,B:2,C:3}[b.tier]))||a.n.localeCompare(b.n));
 const pages=Math.max(1,Math.ceil(list.length/TOUCH_PAGE_SIZE));touchDraftPage=Math.max(0,Math.min(touchDraftPage,pages-1));
 const shown=list.slice(touchDraftPage*TOUCH_PAGE_SIZE,(touchDraftPage+1)*TOUCH_PAGE_SIZE);
 const action={allies:"Add ally",enemies:"Add enemy",bans:"Ban"}[group];
 cards.innerHTML=shown.map(h=>'<button type="button" class="touch-hero-card '+(h.n===existing?"touch-hero-current":"")+'" data-touch-hero="'+esc(h.n)+'"><strong>'+esc(displayName(h))+'</strong><span>'+esc(laneLabel(h))+' · '+h.tier+'-tier</span><small>'+(h.n===existing?"Current slot":"Tap to "+action.toLowerCase())+'</small></button>').join("")||'<div class="touch-draft-empty">No available heroes in this lane filter.</div>';
 $("touchDraftTarget").textContent=target?(existing?"Replace "+group.slice(0,-1)+" "+(target.index+1):"Next "+group.slice(0,-1)+" · Slot "+(target.index+1)):"All "+group+" slots filled";
 $("touchDraftHint").textContent=target?"Tap a hero card to "+action.toLowerCase()+" in slot "+(target.index+1)+". Tap a filled slot above first to replace it.": "All slots are filled. Tap a filled slot above to choose which one to replace.";
 pager.classList.toggle("hidden",pages<=1);prev.disabled=touchDraftPage<=0;next.disabled=touchDraftPage>=pages-1;pageInfo.textContent=(touchDraftPage+1)+" / "+pages+" · "+list.length+" heroes";
}
function touchSelectHero(name){
 const h=hero(name);if(!h)return;
 if(touchDraftMode==="myPick"){
  if(!acct().owned.includes(h.n)||!isMyPickRoleLegal(h)){setStatus(state.challengeMode?"This hero is outside the Support / Roam Challenge pool for "+state.role+".":"My Slot only accepts owned heroes eligible for "+state.role+" unless Off-Meta Lane Mode is enabled.");return}
  state.myPick=h.n;save();liveAnalyze();setStatus(displayName(h)+" saved as your pick.");return;
 }
 const group=touchDraftMode;if(!["allies","enemies","bans"].includes(group)||(isBlindRank()&&group!=="allies"))return;
 const target=touchDraftTarget&&touchDraftTarget.group===group?touchDraftTarget:touchNextTarget(group);
 if(!target){setStatus("All "+group+" slots are filled. Tap a filled slot above to replace it.");return}
 const existing=state[group][target.index];if(!available(h.n)&&h.n!==existing){setStatus(displayName(h)+" is already used elsewhere in this draft.");return}
 state[group][target.index]=h.n;picker={group,index:target.index};touchDraftTarget=touchNextTarget(group);touchDraftPage=0;closeSlotEntry();save();renderSlots();liveAnalyze();setStatus(displayName(h)+" recorded in "+group.slice(0,-1)+" slot "+(target.index+1)+".");
}
let expandedRecommendationNames=new Set(),recommendationExpansionInitialized=false;
function selectRecommendation(name,source="Solo Queue Recommendations"){
 const h=hero(name);if(!h)return;
 if(!acct().owned.includes(h.n)||!isMyPickRoleLegal(h)){setStatus(state.challengeMode?"This hero is outside the Support / Roam Challenge pool for "+state.role+".":"My Slot only accepts owned heroes eligible for "+state.role+" unless Off-Meta Lane Mode is enabled.");return}
 state.myPick=h.n;save();renderDraftSummary();renderTeamCompositionCards();renderTouchDraftPanel();
 document.querySelectorAll("[data-rec-pick]").forEach(btn=>{const picked=btn.dataset.recPick===h.n;btn.disabled=picked;btn.textContent=picked?"Picked":"Pick";btn.setAttribute("aria-pressed",String(picked))});
 if(!PHONE_DEVICE)renderDesktopHeroPicker();
 renderQuickDecision();
 setStatus(displayName(h)+" set as My Slot from "+source+".");
}
function analyze(silent=false){if(isVersatileUnassigned()){const message="Versatile is selected. Choose the lane assigned by matchmaking above before receiving lane-specific recommendations.";const issue=$("teamIssues"),root=$("recommendations");if(issue)issue.innerHTML='<div class="warning-line">'+esc(message)+'</div>';renderDraftSummary();renderDraftIntelligence();if(root)root.innerHTML='<div class="muted">'+esc(message)+'</div>';renderQuickDecision();renderHeroExplorer();renderTouchDraftPanel();if(!silent)setStatus(message);return}const issues=allyIssues(),enemy=enemyProfile(),full=recommendationPool();let pool=full.slice(0,visibleRecommendationCount());if(pool.length&&!recommendationExpansionInitialized){expandedRecommendationNames.add(pool[0].h.n);recommendationExpansionInitialized=true;}
if(state.role==="Roam"&&pool.length>=3&&visibleAllies().filter(Boolean).length===4){
  const alt=full.find(x=>["recommended","ally-compatible","conditional"].includes(x.safety.status)&&!candidateTraits(x.h).includes("frontline")&&!pool.some(p=>p.h.n===x.h.n));
  if(alt&&alt.b.total>=pool[pool.length-1].b.total-20)pool=[...pool.slice(0,-1),alt];
}let issueHtml=state.offMetaLaneMode&&!state.challengeMode?'<div class="warning-line">OFF-META LANE MODE is active. Nonstandard placements are experimental; lane-specific performance and optimal builds are not verified.</div>':"";const urgency=urgencyLevel();if(!isBlindRank()&&urgency==="emergency")issueHtml+=`<div class="urgent-banner">${timerRemaining}s left — emergency view: showing only the highest-ranked owned pick for ${esc(state.role)}.</div>`;else if(!isBlindRank()&&urgency==="commit")issueHtml+=`<div class="commit-banner">${timerRemaining}s left — commit view: shortlist reduced to the top 3.</div>`;if(isBlindRank())issueHtml+=`<div class="ok">${esc(state.rank)} Blind Pick: hidden enemies ignored. ${visibleAllies().filter(Boolean).length}/4 teammates known.</div>`;issueHtml+=issues.length?`<div class="issues">${issues.map(x=>`<span class="issue">${esc(isBlindRank()&&visibleAllies().filter(Boolean).length<4?"Potential: "+x:x)}</span>`).join("")}</div>`:`<div class="ok">No critical ally composition problem detected.</div>`;
if(state.role==="Roam"){
 const roles=alliedLaneCoverage();
 if(roles.status!=="primary"&&roles.status!=="incomplete")issueHtml+='<div class="warning-line">Roam lane coverage: '+esc(roles.reason)+'</div>';
 else if(roles.status==="primary")issueHtml+='<div class="muted">Roam lane coverage: Four distinct primary lanes are possible; assigned roles still need confirmation.</div>';
}
if(!isBlindRank()&&enemy.length)issueHtml+=`<div class="issues">${enemy.map(x=>`<span class="issue enemyissue">Enemy: ${esc(x)}</span>`).join("")}</div>`;if(!isBlindRank()){const directEnemies=state.enemies.filter(Boolean).filter(n=>directCountersOf(n).length||(STRONG_AGAINST[n]||[]).length);if(state.enemies.some(Boolean)&&!directEnemies.length)issueHtml+=`<div class="muted" style="margin-bottom:8px">No direct matchup record found for the entered enemy heroes; using composition logic.</div>`}$("teamIssues").innerHTML=issueHtml;renderDraftSummary();renderDraftIntelligence();renderTeamCompositionCards();$("recommendations").innerHTML=pool.length?pool.map((x,i)=>{
 const h=x.h,b=x.b,tr=candidateTraits(h),type=pickType(h,b),conf=confidenceInfo(h,b),open=expandedRecommendationNames.has(h.n);
 const roleLabel=isChallengeMidUtility(h)?"Utility Mid":isChallengeOffMetaRoam(h)?"Off-Meta Roam":isOffMetaPick(h)?"Off-Meta":isNonRoamFlex(h)?"Flex":isRoamFlex(h)?"Roam":draftLaneLabel(h).replace(/ Lane/g,"");
 const traitsLine=tr.slice(0,3).map(t=>String(t).replace(/-/g," ")).join(" · ");
 const detailId="recommendationDetails"+i;
 return '<article class="rec rec-compact '+(i===0?"rec-top-pick ":"")+(open?"is-open ":"")+(state.myPick===h.n?"is-picked":"")+'" data-rec-card="'+esc(h.n)+'">'+
  '<div class="rec-card-heading">'+
   '<button type="button" class="rec-toggle" data-rec-toggle="'+esc(h.n)+'" aria-expanded="'+open+'" aria-controls="'+detailId+'">'+
    '<span class="rec-summary-top"><span class="rank">#'+(i+1)+'</span><strong>'+esc(displayName(h))+'</strong><span class="rec-role-tier">'+esc(roleLabel)+' · '+candidateTier(h)+'-tier</span><span class="rec-summary-meta"><span class="confidence '+conf.cls+'">'+conf.level+'</span><span class="score">'+Math.round(b.total)+'</span><span class="rec-caret" aria-hidden="true">⌄</span></span></span>'+
    '<span class="rec-rationale-line"><span class="rec-why">'+esc(reason(h,b))+'</span>'+(traitsLine?'<span class="rec-quick-traits">'+esc(traitsLine)+'</span>':"")+'</span>'+
   '</button>'+
   '<button type="button" class="rec-pick" data-rec-pick="'+esc(h.n)+'" aria-pressed="'+(state.myPick===h.n)+'" '+(state.myPick===h.n?"disabled":"")+'>'+(state.myPick===h.n?"Picked":"Pick")+'</button>'+
  '</div>'+
  '<div class="rec-details" id="'+detailId+'"'+(open?"":" hidden")+'>'+
   '<div class="rec-detail-type"><span class="pick-badge '+type.cls+'">'+esc(type.label)+'</span></div>'+
   '<div class="breakdown"><div class="metric"><strong>'+Math.round(b.soloPart+b.blindPart)+'</strong><span>Solo/Carry</span></div><div class="metric"><strong>'+Math.round(b.repairPart)+'</strong><span>Team Repair</span></div><div class="metric"><strong>'+(isBlindRank()?"N/A":((b.match.score>=0?"+":"")+Math.round(b.match.score)))+'</strong><span>'+(isBlindRank()?"Enemy Hidden":"Matchup")+'</span></div><div class="metric"><strong>+'+Math.round(b.syn.score)+'</strong><span>Synergy</span></div><div class="metric"><strong>'+(b.comfort.current!=null?"+"+Math.round(b.comfortPart):"—")+'</strong><span>Account Power</span></div></div>'+
   detailTags(h,b)+safetyNotice(h)+patchNotice(h)+renderBuildPreview(h)+
   '<div class="statline"><span>'+esc(draftLaneLabel(h))+' · '+esc(h.archetype)+'</span><span>'+esc(conf.why)+(isBlindRank()?" · blind-pick model":" · "+DIRECT_MATCHUP_EDGE_COUNT+" direct signals")+'</span></div>'+
  '</div>'+
 '</article>';
}).join(""):'<div class="muted">No available owned heroes are available for '+esc(state.role)+'. Add heroes under Roster or change role.</div>';renderQuickDecision();renderHeroExplorer();renderTouchDraftPanel();if(!silent)setStatus(isBlindRank()?"Blind-pick recommendations analyzed from your roster and teammate composition.":"Draft analyzed with confidence-aware counters, synergy, and draft repair.")}
function hasDraftInput(){return !!state.myPick||(isBlindRank()?visibleAllies().some(Boolean):[...state.allies,...state.enemies,...state.bans].some(Boolean))}
function liveAnalyze(){analyze(true)}

function urgencyLevel(){if(isBlindRank()||draftPhase!=="pick")return "normal";if(timerRemaining<=5)return "emergency";if(timerRemaining<=10)return "commit";return "normal"}
function visibleRecommendationCount(){const u=urgencyLevel();return u==="emergency"?1:u==="commit"?3:5}
function updateRankModeUI(){const blind=isBlindRank();document.body.classList.toggle("blind-mode",blind);document.body.classList.toggle("draft-mode",!blind);$("allySectionTitle").textContent=blind?"Teammates / Intentions":"Allies";$("allySectionHint").textContent=isVersatileUnassigned()?"Versatile is selected. Choose your matchmaking-assigned lane above before drafting.":state.role==="Roam"?"Roam check: enter four teammates; leave your own hero unentered":PHONE_DEVICE?(blind?"tap up to 4 teammate choices":"tap a slot, then choose a hero"):"Use the always-visible Hero Picker below; no slot click is needed.";if(blind){picker={group:"allies",index:Math.min(picker.index,3)};$("blindRankBadge").textContent=state.rank+" • Blind Pick";$("rankModeNote").textContent=state.rank+" profile: no bans, no enemy counter data, higher weight on safe solo-queue picks.";if(touchDraftMode==="enemies"||touchDraftMode==="bans"){touchDraftMode="allies";touchDraftTarget=null}}renderModes();renderSlots();refreshSlotEntry()}
function updateClockUI(){const cfg=PHASES[draftPhase],m=Math.floor(timerRemaining/60),s=Math.max(0,timerRemaining%60),u=urgencyLevel();$("timerValue").textContent=String(m).padStart(2,"0")+":"+String(s).padStart(2,"0");$("timerLabel").textContent=cfg.label+" remaining";$("phaseTotalLabel").textContent=cfg.total;$("phaseGuideTitle").textContent=cfg.title;$("phaseGuideText").textContent=cfg.text;$("timerBox").className="timer-box"+(u!=="normal"?" "+u:"");$("decisionMode").className="decision-mode"+(u!=="normal"?" "+u:"");$("decisionMode").textContent=u==="emergency"?"Emergency: show top pick only":u==="commit"?"Commit: top 3 only":"Normal decision mode";$("timerStart").textContent=timerRunning?"Pause":"Start";document.querySelectorAll("[data-phase]").forEach(b=>b.classList.toggle("active",b.dataset.phase===draftPhase));const high=["Diamond","Master","Grandmaster"].includes(state.rank);$("clockRankNote").textContent=high?state.rank+" timing profile active":"Timing panel is tuned for Diamond–Grandmaster";if(hasDraftInput())analyze(true)}
function setDraftPhase(phase){if(!PHASES[phase])return;draftPhase=phase;timerRunning=false;if(timerHandle){clearInterval(timerHandle);timerHandle=null}timerRemaining=PHASES[phase].seconds;updateClockUI()}
function toggleTimer(){if(isBlindRank())return;if(timerRunning){timerRunning=false;if(timerHandle){clearInterval(timerHandle);timerHandle=null}updateClockUI();return}if(timerRemaining<=0)timerRemaining=PHASES[draftPhase].seconds;timerRunning=true;timerHandle=setInterval(()=>{timerRemaining=Math.max(0,timerRemaining-1);if(timerRemaining<=0){timerRunning=false;clearInterval(timerHandle);timerHandle=null}updateClockUI()},1000);updateClockUI()}
function resetTimer(){if(isBlindRank())return;timerRunning=false;if(timerHandle){clearInterval(timerHandle);timerHandle=null}timerRemaining=PHASES[draftPhase].seconds;updateClockUI()}

function renderVersatileRoleUI(){
 const panel=$("versatileRolePanel"),role=$("roleSelect"),assigned=$("versatileAssignedRole"),summary=$("versatileRoleSummary");
 const active=state.rolePreference==="Versatile"&&!state.challengeMode;
 if(role)role.value=state.challengeMode?state.role:(state.rolePreference||state.role);
 if(panel)panel.classList.toggle("hidden",!active);
 if(assigned){assigned.value=isRoleLane(state.versatileAssignedRole)?state.versatileAssignedRole:"";assigned.disabled=!active}
 if(summary)summary.textContent=isRoleLane(state.versatileAssignedRole)?"Matchmaking assigned "+state.versatileAssignedRole+". Draft eligibility, builds, counters and recommendations now use this lane.":"Versatile accepts whichever lane remains in matchmaking. Select the lane the game assigns you; lane-specific recommendations stay paused until then.";
}
function updateOffMetaLaneUI(){
 const root=$("offMetaControl"),input=$("offMetaLaneMode");
 if(input){input.disabled=!!state.challengeMode;input.checked=state.challengeMode?false:!!state.offMetaLaneMode}
 if(root&&input)root.classList.toggle("is-active",!!input.checked&&!state.challengeMode);
}
function updateChallengeModeUI(){
 const root=$("challengeControl"),input=$("supportRoamChallenge"),band=$("challengeRankBand"),role=$("roleSelect");
 if(input)input.checked=!!state.challengeMode;
 if(band){band.value=state.challengeRankBand||"auto";band.disabled=!state.challengeMode}
 if(root)root.classList.toggle("is-active",!!state.challengeMode);
 if(role){
  [...role.options].forEach(option=>{option.disabled=!!state.challengeMode&&!["Roam","Mid Lane"].includes(option.value||option.textContent.trim())});
  if(state.challengeMode&&!["Roam","Mid Lane"].includes(state.role))state.role="Roam";
  if(state.challengeMode){state.rolePreference=state.role;state.versatileAssignedRole=""}
  role.value=state.challengeMode?state.role:(state.rolePreference||state.role);
 }
 renderVersatileRoleUI();
 updateOffMetaLaneUI();
}
function renderAll(){if(state.challengeMode&&state.myPick&&!isMyPickRoleLegal(hero(state.myPick)))state.myPick=null;renderAccounts();renderQuickAccounts();renderRosterFilters();renderRoster();renderPower();$("roleSelect").value=state.rolePreference||state.role;$("rankSelect").value=state.rank;renderDraftIntelligence();$("offMetaLaneMode").checked=!!state.offMetaLaneMode;updateOffMetaLaneUI();updateChallengeModeUI();updateRankModeUI();updateClockUI();if(isBlindRank()||hasDraftInput())analyze(true);else{analyze(true)}renderHeroExplorer()}


let deferredInstallPrompt=null;
function isStandaloneMode(){
  return window.matchMedia?.("(display-mode: standalone)")?.matches===true||window.matchMedia?.("(display-mode: fullscreen)")?.matches===true||window.navigator.standalone===true;
}
function isIOSLike(){
  return /iPhone|iPad|iPod/i.test(navigator.userAgent)||(/Macintosh/i.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
}
function isAndroidLike(){
  return /Android/i.test(navigator.userAgent);
}
function mobileBrowserName(){
  const ua=navigator.userAgent||"";
  if(/SamsungBrowser/i.test(ua))return "Samsung Internet";
  if(/EdgA\//i.test(ua))return "Edge for Android";
  if(/Firefox\//i.test(ua))return "Firefox for Android";
  if(/Chrome\//i.test(ua))return "Chrome for Android";
  return "Android browser";
}
function updateInstallButton(){
  const button=$("installPwaButton");
  if(button)button.hidden=!deferredInstallPrompt;
}
async function promptPwaInstall(){
  const promptEvent=deferredInstallPrompt;
  if(!promptEvent)return;
  deferredInstallPrompt=null;updateInstallButton();
  try{
    await promptEvent.prompt();
    const choice=await promptEvent.userChoice;
    setStatus(choice?.outcome==="accepted"?"HoK Draft installation accepted. Launch it from your app list or Home Screen.":"Installation was dismissed; you can install later from the browser menu.");
  }catch(error){
    setStatus("The browser install prompt was unavailable. Use the browser menu to install HoK Draft.");
  }
  await updateMobileReadiness();
}
async function updateMobileReadiness(){
  const root=$("mobileReadiness");if(!root)return;
  const w=Math.round(window.innerWidth),h=Math.round(window.innerHeight);
  $("mobileViewport").textContent=`${w}×${h}`;
  let storage="Working",storageNote="";
  try{
    const key="hokMobilePersistenceProbe",old=localStorage.getItem(key),now=String(Date.now());
    localStorage.setItem(key,now);
    storage=old?"Passed":"Ready";
    storageNote=old?" Local storage survived a previous launch.":" A persistence marker was created; reopen later to verify it survives.";
  }catch(e){storage="Blocked";storageNote=" Local storage is unavailable."}
  $("mobileStorage").textContent=storage;
  const standalone=isStandaloneMode(),ios=isIOSLike(),android=isAndroidLike(),ext=extensionAvailable();
  if(android||ios)root.style.display="block";
  const browser=android?mobileBrowserName():"";
  $("mobileInstall").textContent=ext?"Extension":standalone?"Installed PWA":android?"Android browser":ios?"Safari":"Browser";
  $("mobileModeBadge").textContent=ext?"DESKTOP EXTENSION":standalone?"PWA INSTALLED":android?browser.toUpperCase():ios?"IPHONE SAFARI":"WEB";
  let offline="Web only";
  if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost"||location.hostname==="127.0.0.1")){
    try{
      await navigator.serviceWorker.register("./sw.js",{scope:"./"});
      await navigator.serviceWorker.ready;offline="Ready";
    }catch(e){offline="Failed"}
  }else if(ext){offline="N/A"}else if(location.protocol==="file:"){offline="Needs HTTPS"}
  $("mobileOffline").textContent=offline;
  const notes=[];
  if(android&&!standalone){
    if(deferredInstallPrompt)notes.push("HoK Draft is ready to install. Tap Install HoK Draft above.");
    else if(/SamsungBrowser/i.test(navigator.userAgent))notes.push("Use Samsung Internet's + button → Homescreen, or its menu → Add to home screen.");
    else notes.push("Use the browser menu → Install app / Install and create shortcut.");
  }
  if(ios&&!standalone)notes.push("Use Safari Share → Add to Home Screen to install the PWA.");
  if(location.protocol==="file:")notes.push("PWA installation and offline caching require the HTTPS-hosted site, not a local file.");
  if(standalone)notes.push("Running as an installed standalone PWA.");
  if(!navigator.onLine)notes.push("Currently offline.");
  notes.push(storageNote.trim());
  $("mobileReadyNote").textContent=notes.filter(Boolean).join(" ");
}
function registerMobileLifecycle(){
  window.addEventListener("beforeinstallprompt",event=>{
    event.preventDefault();
    deferredInstallPrompt=event;
    updateInstallButton();
    updateMobileReadiness();
  });
  window.addEventListener("appinstalled",()=>{
    deferredInstallPrompt=null;
    updateInstallButton();
    updateMobileReadiness();
    setStatus("HoK Draft was installed on this device.");
  });
  window.addEventListener("resize",()=>updateMobileReadiness());
  window.addEventListener("online",updateMobileReadiness);
  window.addEventListener("offline",updateMobileReadiness);
  window.addEventListener("pagehide",()=>{try{save()}catch(e){}});
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"){try{save()}catch(e){}}});
  updateMobileReadiness();
}
function wireEvents(){
  const installButton=$("installPwaButton");
  if(installButton)installButton.addEventListener("click",promptPwaInstall);
  const scaleEl=$("uiScale");if(scaleEl)scaleEl.addEventListener("change",e=>{applyUiScale(e.target.value);setStatus(`Desktop UI size set to ${e.target.value}%.`)});
  $("mainTabs").addEventListener("click",e=>{const b=e.target.closest("[data-tab]");if(b)showTab(b.dataset.tab)});
  $("themeSwitch").addEventListener("click",e=>{
    const button=e.target.closest("[data-theme-choice]");
    if(!button)return;
    const mode=button.dataset.themeChoice;
    if(!["device","light","dark"].includes(mode))return;
    window.hokThemeManager?.setMode(mode);
    renderThemeSwitcher();
    setStatus(mode==="device"?"Theme follows your device appearance.":mode[0].toUpperCase()+mode.slice(1)+" theme enabled and saved on this device.");
  });
  $("accountSelect").addEventListener("change",e=>activateAccount(e.target.value));
  $("roleSelect").addEventListener("change",e=>{const next=e.target.value;if(next==="Versatile"){if(state.challengeMode){e.target.value=state.role;setStatus("Versatile is unavailable during Support / Roam Challenge.");return}state.rolePreference="Versatile";state.versatileAssignedRole="";state.myPick=null;quickHeldNames=null;save();updateChallengeModeUI();updateRankModeUI();refreshSlotEntry();analyze(true);setStatus("Versatile selected. Choose the lane assigned by matchmaking in the section below Your role.");return}if(!isRoleLane(next))return;if(state.challengeMode&&!["Roam","Mid Lane"].includes(next)){state.role="Roam";state.rolePreference="Roam";e.target.value="Roam";setStatus("Support / Roam Challenge only permits Roam and Mid Lane.");return}state.role=next;state.rolePreference=next;state.versatileAssignedRole="";if(state.challengeMode&&state.myPick&&!isMyPickRoleLegal(hero(state.myPick)))state.myPick=null;quickHeldNames=null;save();updateChallengeModeUI();refreshSlotEntry();if(isBlindRank())analyze(true);else liveAnalyze()});
 $("versatileAssignedRole").addEventListener("change",e=>{const next=e.target.value;if(!isRoleLane(next)||state.rolePreference!=="Versatile"||state.challengeMode)return;state.role=next;state.versatileAssignedRole=next;if(state.myPick&&!isMyPickRoleLegal(hero(state.myPick)))state.myPick=null;quickHeldNames=null;touchDraftPage=0;touchDraftLane="All";save();updateVersatileRoleUI();updateRankModeUI();refreshSlotEntry();analyze(true);setStatus("Matchmaking assigned "+next+". Draft recommendations now use "+next+".")});
   $("draftIntelligence").addEventListener("click",e=>{const advantage=e.target.closest("[data-draft-advantage-toggle]");if(advantage){isDraftAdvantageOpen=!isDraftAdvantageOpen;renderDraftIntelligence();return}const b=e.target.closest("[data-draft-side]");if(!b)return;state.draftSide=b.dataset.draftSide==="blue"?"blue":"red";save();renderDraftIntelligence();setStatus((state.draftSide==="red"?"Crimson / Red":"Azure / Blue")+" side selected for this account.");});
  $("offMetaLaneMode").addEventListener("change",e=>{const wasOffMeta=state.myPick&&isOffMetaPick(hero(state.myPick));state.offMetaLaneMode=!!e.target.checked;updateOffMetaLaneUI();if(!state.offMetaLaneMode&&wasOffMeta)state.myPick=null;touchDraftPage=0;touchDraftLane="All";save();refreshSlotEntry();analyze(true);setStatus(state.offMetaLaneMode?"Off-Meta Lane Mode enabled for "+state.role+". All owned heroes can be considered; nonstandard roles are marked experimental.":wasOffMeta?"Off-Meta Lane Mode disabled; the experimental My Slot pick was cleared.":"Off-Meta Lane Mode disabled. Standard lane eligibility restored.")});
  $("supportRoamChallenge").addEventListener("change",e=>{state.challengeMode=!!e.target.checked;if(state.challengeMode&&!["Roam","Mid Lane"].includes(state.role))state.role="Roam";if(state.challengeMode){state.rolePreference=state.role;state.versatileAssignedRole=""}if(state.challengeMode&&state.myPick&&!isMyPickRoleLegal(hero(state.myPick)))state.myPick=null;touchDraftMode="myPick";touchDraftTarget=null;touchDraftLane="All";touchDraftPage=0;quickHeldNames=null;save();updateChallengeModeUI();updateRankModeUI();analyze(true);setStatus(state.challengeMode?"Support / Roam Challenge enabled for this account. My Slot is restricted to the challenge pool.":"Support / Roam Challenge disabled for this account.")});
  $("challengeRankBand").addEventListener("change",e=>{state.challengeRankBand=["auto","gold-platinum","diamond-low","diamond-high","master-grandmaster"].includes(e.target.value)?e.target.value:"auto";save();analyze(true);setStatus("Challenge scoring focus updated.");});$("rankSelect").addEventListener("change",e=>{state.rank=e.target.value;quickReset();if(acct().workspace)acct().workspace.rank=state.rank;save();renderQuickAccounts();updateRankModeUI();updateClockUI();analyze(true)});
  $("phaseButtons").addEventListener("click",e=>{const b=e.target.closest("[data-phase]");if(b)setDraftPhase(b.dataset.phase)});$("timerStart").addEventListener("click",toggleTimer);$("timerReset").addEventListener("click",resetTimer);
  $("matchIntent").addEventListener("change",e=>{acct().draftIntent=e.target.value==="normal"?"normal":"ranked";quickHeldNames=null;save();analyze(true)});
  $("heroExplorer").addEventListener("change",e=>{exploreHeroName=e.target.value;renderHeroExplorer()});
  $("rosterSearch").addEventListener("input",renderRoster);$("powerSearch").addEventListener("input",renderPower);$("powerSort").addEventListener("change",e=>{powerSort=e.target.value;renderPower()});$("analyzeBtn").addEventListener("click",()=>analyze(false));
  $("recommendations").addEventListener("click",e=>{
    const pick=e.target.closest("[data-rec-pick]");
    if(pick){selectRecommendation(pick.dataset.recPick);return}
    const toggle=e.target.closest("[data-rec-toggle]");
    if(!toggle)return;
    const name=toggle.dataset.recToggle,opening=!expandedRecommendationNames.has(name);
    if(opening)expandedRecommendationNames.add(name);else expandedRecommendationNames.delete(name);
    const card=toggle.closest(".rec"),details=card?.querySelector(".rec-details");
    if(card)card.classList.toggle("is-open",opening);
    if(details)details.hidden=!opening;
    toggle.setAttribute("aria-expanded",String(opening));
  });
  $("quickChoices").addEventListener("click",e=>{const b=e.target.closest("[data-quick-pick]");if(b)selectRecommendation(b.dataset.quickPick,"Quick Decision")});
  $("quickStart").addEventListener("click",quickStartPause);
  $("quickReset").addEventListener("click",quickReset);
  $("quickHold").addEventListener("click",()=>{quickHeldNames=quickHeldNames?null:quickCandidates(quickPool()).map(x=>x.h.n);renderQuickDecision()});
  $("quickAllyInput").addEventListener("input",renderQuickAllyMatches);
  $("modeButtons").addEventListener("click",e=>{const b=e.target.closest("[data-desktop-mode]");if(b)setDesktopPickerGroup(b.dataset.desktopMode)});
  $("heroSearch").addEventListener("input",()=>{desktopPickerPage=1;renderDesktopPickerList()});
  $("heroSearch").addEventListener("keydown",e=>{
    if(e.key!=="Enter"||$("heroSearch").value.trim().length<2)return;
    const top=$("heroPicker").querySelector("[data-desktop-hero]:not([disabled])");
    if(top){e.preventDefault();selectDesktopHero(top.dataset.desktopHero)}
  });
  $("heroSearchClear").addEventListener("click",resetDesktopHeroSearch);
  $("pickerLaneFilters").addEventListener("click",e=>{const b=e.target.closest("[data-desktop-lane]");if(b){desktopPickerLaneFilter=b.dataset.desktopLane;desktopPickerPage=1;renderDesktopPickerLaneFilters();renderDesktopPickerList()}});
  $("pickerOwnedToggle").addEventListener("click",()=>{desktopPickerOwnedOnly=!desktopPickerOwnedOnly;desktopPickerPage=1;renderDesktopPickerLaneFilters();renderDesktopPickerList()});
  $("heroPicker").addEventListener("click",e=>{const b=e.target.closest("[data-desktop-hero]");if(b&&!b.disabled)selectDesktopHero(b.dataset.desktopHero)});
  $("pickerPrev").addEventListener("click",()=>{desktopPickerPage=Math.max(1,desktopPickerPage-1);renderDesktopPickerList()});
  $("pickerNext").addEventListener("click",()=>{desktopPickerPage++;renderDesktopPickerList()});
  $("draftSummary").addEventListener("click",e=>{if(e.target.closest("#editMyPick")){openMyPickEntry();setStatus("Search your owned heroes to set your pick.");}});
  $("touchDraftTabs").addEventListener("click",e=>{const b=e.target.closest("[data-touch-mode]");if(!b||b.hidden)return;touchDraftMode=b.dataset.touchMode;touchDraftLane="All";touchDraftPage=0;touchDraftTarget=null;renderTouchDraftPanel()});
  $("touchDraftFilters").addEventListener("click",e=>{const b=e.target.closest("[data-touch-lane]");if(!b)return;touchDraftLane=b.dataset.touchLane;touchDraftPage=0;renderTouchDraftPanel()});
  $("touchDraftCards").addEventListener("click",e=>{const b=e.target.closest("[data-touch-pick],[data-touch-hero]");if(b)touchSelectHero(b.dataset.touchPick||b.dataset.touchHero)});
  $("touchDraftPrev").addEventListener("click",()=>{touchDraftPage=Math.max(0,touchDraftPage-1);renderTouchDraftPanel()});
  $("touchDraftNext").addEventListener("click",()=>{touchDraftPage++;renderTouchDraftPanel()});
  $("clearMyPick").addEventListener("click",()=>{state.myPick=null;save();liveAnalyze();setStatus("My Slot cleared.")});
  $("quickAllyInput").addEventListener("keydown",e=>{if(e.key==="Enter"){const b=$("quickAllyMatches").querySelector("[data-quick-hero]");if(b){e.preventDefault();quickAddAlly(b.dataset.quickHero)}}});
  $("quickAllyMatches").addEventListener("click",e=>{const b=e.target.closest("[data-quick-hero]");if(b)quickAddAlly(b.dataset.quickHero)});
  $("slotEntrySearch").addEventListener("input",renderSlotMatches);
  $("slotEntrySearch").addEventListener("keydown",e=>{
    if(e.key==="Escape"){e.preventDefault();closeSlotEntry()}
    if(e.key==="Enter"){const first=$("slotEntryMatches").querySelector("[data-slot-hero]");if(first){e.preventDefault();selectSlotHero(first.dataset.slotHero)}}
  });
  $("slotEntryMatches").addEventListener("click",e=>{const b=e.target.closest("[data-slot-hero]");if(b)selectSlotHero(b.dataset.slotHero)});
  $("slotEntryClose").addEventListener("click",closeSlotEntry);
  $("clearDraft").addEventListener("click",()=>{quickReset();closeSlotEntry();state.allies=[null,null,null,null,null];state.enemies=[null,null,null,null,null];state.bans=[null,null,null,null,null];state.myPick=null;touchDraftTarget=null;save();renderSlots();refreshSlotEntry();analyze(true);setStatus("Draft cleared. Safe blind picks are ready.")});
  $("addAccount").addEventListener("click",()=>{const name=$("newAccountName").value.trim(),uid=$("newAccountUid").value.trim();if(!name){setStatus("Enter an account label first.");return}if(uid&&state.accounts.some(a=>a.uid===uid)){setStatus("That HoK UID is already assigned to another account.");return}save();const id="a"+Date.now();const fresh={id,name,uid,owned:[],heroPower:{},powerDetails:{},rankingTargets:{},extendedCaptures:[],diagnostics:[],syncHistory:[],workspace:{rank:"Platinum",role:"Clash Lane",myPick:null,offMetaLaneMode:false,challengeMode:false,challengeRankBand:"auto",draftSide:"red",allies:[null,null,null,null,null],enemies:[null,null,null,null,null],bans:[null,null,null,null,null]}};state.accounts.push(fresh);state.active=id;loadWorkspace(fresh);$("newAccountName").value="";$("newAccountUid").value="";save();renderAll();showTab("accounts");setStatus("Account created: "+name+(uid?" • UID "+uid:"")+" • Platinum workspace")});
  $("accountList").addEventListener("click",e=>{const use=e.target.closest(".account-use"),del=e.target.closest(".account-delete"),saveProfile=e.target.closest(".account-save-profile");if(use)activateAccount(use.dataset.id);if(del)deleteAccount(del.dataset.id);if(saveProfile){const row=e.target.closest("[data-account-row]");saveAccountProfile(saveProfile.dataset.id,row)}});
  $("exportBackup").addEventListener("click",exportBackup);
  $("importBackup").addEventListener("click",()=>restoreBackup($("importBackupFile").files?.[0]));
  $("exportDiagnostics").addEventListener("click",exportDiagnostics);
  document.addEventListener("click",e=>{if(e.target?.id==="retrySyncInline")openCampProfileForActiveAccount();if(e.target?.id==="diagInline")exportDiagnostics()});

  $("quickAccounts").addEventListener("click",e=>{const b=e.target.closest("[data-quick-account]");if(b)activateAccount(b.dataset.quickAccount)});
  $("manageAccountsBtn").addEventListener("click",()=>showTab("accounts"));
  $("rosterFilters").addEventListener("click",e=>{const b=e.target.closest("[data-roster-filter]");if(b){rosterFilter=b.dataset.rosterFilter;renderRosterFilters();renderRoster()}});
  $("rosterList").addEventListener("click",e=>{const b=e.target.closest(".roster-hero");if(b)toggleOwned(b.dataset.hero)});
  $("powerLaneFilters").addEventListener("click",e=>{const b=e.target.closest("[data-power-lane]");if(b){powerLaneFilter=b.dataset.powerLane;renderPower()}});
  $("powerList").addEventListener("click",e=>{const metric=e.target.closest(".metric-save");if(metric){savePowerMetrics(metric.dataset.hero,$("powerList"));return}const b=e.target.closest(".power-save");if(!b)return;const input=$("powerList").querySelector(`.power-input[data-hero="${b.dataset.hero}"]`);saveHeroPower(b.dataset.hero,input)});
  $("saveAllPower").addEventListener("click",saveAllQuickPower);
  $("clearPowerDrafts").addEventListener("click",clearQuickDrafts);
  $("quickPowerGrid").addEventListener("input",e=>{
    const input=e.target.closest(".quick-power-input");if(!input)return;
    const a=acct();quickPowerDrafts[quickDraftKey(a.id,input.dataset.quickHero)]=input.value;
    input.closest(".quick-power-item")?.classList.add("dirty");
  });
  $("quickPowerGrid").addEventListener("change",e=>{
    const input=e.target.closest(".quick-power-input");if(!input||input.value.trim()==="")return;
    const name=input.dataset.quickHero;
    if(saveManualHeroPower(name,input.value,{rerender:false})){
      input.closest(".quick-power-item")?.classList.remove("dirty");
      setStatus(displayName(hero(name))+" Hero Power saved manually.");
    }
  });
  $("quickPowerGrid").addEventListener("keydown",e=>{
    const input=e.target.closest(".quick-power-input");if(!input||e.key!=="Enter")return;
    e.preventDefault();
    const all=[...$("quickPowerGrid").querySelectorAll(".quick-power-input")],idx=all.indexOf(input),name=input.dataset.quickHero;
    if(saveManualHeroPower(name,input.value,{rerender:false})){
      save();renderPower();renderAll();setStatus(displayName(hero(name))+" Hero Power saved manually.");
      setTimeout(()=>{const refreshed=[...$("quickPowerGrid").querySelectorAll(".quick-power-input")];(refreshed[Math.min(idx+1,refreshed.length-1)]||refreshed[idx])?.focus()},50);
    }
  });
  $("campOpenProfile").addEventListener("click",openCampProfileForActiveAccount);
  $("campCopyHelper").addEventListener("click",()=>{$("quickPowerPanel")?.scrollIntoView({behavior:"smooth",block:"start"});setTimeout(()=>$("quickPowerGrid")?.querySelector(".quick-power-input")?.focus(),250)});
  for(const id of ["allySlots","enemySlots","banSlots"])$(id).addEventListener("click",e=>{
    const b=e.target.closest("[data-slot-group]");if(!b)return;
    const g=b.dataset.slotGroup,i=Number(b.dataset.slotIndex);
    if(e.target.closest("[data-clear]")){state[g][i]=null;closeSlotEntry();save();renderSlots();refreshSlotEntry();liveAnalyze();return}
    openSlotEntry(g,i);
    setStatus(PHONE_DEVICE?(isBlindRank()?"Choose an ally from the phone tap-to-select panel.":"Choose a hero from the phone tap-to-select panel."):(isBlindRank()?"Use the always-visible Hero Picker below to add teammates.":"Use the always-visible Hero Picker below to add a hero for "+g+" slot "+(i+1)+"."));
  });
}

async function consumePendingExtensionData(){
  if(!extensionAvailable())return;
  try{
    const stored=await chrome.storage.local.get(["hokPendingCampPayload","hokSyncRuntime"]);
    if(stored.hokSyncRuntime)setExtensionSyncState(stored.hokSyncRuntime.state||"READY",stored.hokSyncRuntime.message||"",stored.hokSyncRuntime);
    const p=stored.hokPendingCampPayload;
    if(p&&p.payload){
      const target=state.accounts.find(a=>a.id===p.accountId);
      if(target){
        if(state.active!==target.id)activateAccount(target.id);
        const result=applyCampHeroData(p.payload,"extension",null,p.accountId);
        if(result)await chrome.storage.local.remove("hokPendingCampPayload");
      }
    }
  }catch(err){pushDiag("extension-init",err?.message||String(err))}
}
function wireExtensionMessages(){
  if(!extensionAvailable())return;
  chrome.runtime.onMessage.addListener(msg=>{
    if(!msg||typeof msg!=="object")return;
    if(msg.type==="HOK_SYNC_STATE"){setExtensionSyncState(msg.state||"READY",msg.message||"",msg);return}
    if(msg.type==="HOK_CAMP_PROFILE_DATA"){
      const target=state.accounts.find(a=>a.id===msg.accountId);
      if(!target){setExtensionSyncState("FAILED","The captured Camp data does not map to a local assistant account.");return}
      if(state.active!==target.id)activateAccount(target.id);
      applyCampHeroData(msg.payload,"extension",null,msg.accountId);return;
    }
    if(msg.type==="HOK_CAMP_EXTENDED_DATA"){applyExtendedCampData(msg.payload,msg.endpoint,msg.kind||"extended");return}
  });
}

if(!PHONE_DEVICE){const hint=$("allySectionHint");if(hint)hint.textContent="Use the always-visible Hero Picker below; no slot click is needed.";const note=$("quickEntryNote");if(note)note.textContent="Tap a Quick Decision card to set My Slot directly."}
try{applyUiScale(initialUiScale());renderThemeSwitcher();wireEvents();registerMobileLifecycle();save();renderAll();showTab("draft");setStatus("v0.23.1 • Canonical Hero Profiles • Versatile Role Assignment • "+HEROES.length+" heroes loaded.")}catch(err){console.error(err);setStatus("Error: "+err.message)}

