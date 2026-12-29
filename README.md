## v0.23.1 — Versatile Matchmaking Role Assignment

- Added **Versatile** to the account-specific **Your role** selector. This represents the game's matchmaking preference that assigns whichever of the five lanes remains; it is not a sixth lane or a hero role.
- When Versatile is selected, a separate **Role assigned by matchmaking** section appears. Choose the actual lane granted by matchmaking after entering the match; Solo Queue recommendations, Quick Decision, hero eligibility, builds, counters and composition checks then use that assigned lane.
- Lane-specific recommendations and My Slot selection stay paused while the assignment is unknown, preventing stale recommendations for the previously selected lane.
- The preference and assigned lane are saved separately in each account workspace. Existing account backups and saved data remain compatible; no schema migration or roster changes are required.
- Support / Roam Challenge disables Versatile because that mode only permits Roam and Mid Lane.
- Updated app and offline PWA cache versions to v0.23.1.

## v0.23.0 — Canonical Hero Function Profiles

- Added a shared, account-independent hero-profile module covering the complete 121-hero catalogue. It centralizes combat-function traits and distinguishes **durable frontline anchors**, **secondary frontline bruisers**, and heroes that do not provide frontline durability.
- Removed the app's duplicated archetype trait table. Solo Queue composition scoring, Quick Decision role labels, Roam safety, and the Team Composition Detector now consume the same canonical profile.
- Corrected the Defensive Support archetype so it no longer automatically grants frontline status. Annette is classified as peel / disengage utility; Zhang Fei is a frontline anchor; Allain is secondary frontline rather than a tank anchor.
- Roam safety now requires an actual frontline anchor before approving non-anchor Roam picks. Secondary bruiser durability is reported separately and cannot silently satisfy the anchor requirement.
- The Team Composition Detector distinguishes anchor count from secondary frontline count and flags teams without a durable anchor.
- Added a versioned profile API and regression coverage for all 121 heroes, representative support / bruiser / tank distinctions, safety behavior, and PWA loading.
- Preserved account data and schema. The new profile catalogue and classifications are global to every account; personal roster, rank, preferences, and Hero Power remain account-specific.
- Updated the PWA cache and app assets to **v0.23.0**.

## v0.22.0 — Partner-Specific Roam Synergy Catalogue

- Added a data-driven partner catalogue for all **26 Support / Roam Challenge candidates**: 21 standard Support / flex-Roam picks and all five Challenge-only off-meta roam experiments.
- Added **122 teammate pairings**, capped at five per Roamer. Profiles are available regardless of account ownership; an ally only needs to be entered in the draft.
- Each pairing explains its tactical interaction and is categorized as a **kit interaction**, **observed in-game pairing trend**, or **role-fit inference**. Those evidence categories receive different recommendation weights; observed pick frequency is not treated as a win-rate signal.
- Integrated matched partner data into the Roam score, recommendation reason and detail tags. Dolia now explicitly recognizes Allain as a situational Bruiser Ultimate-reset partner, alongside her established reset partners.
- Preserved existing hero eligibility, exclusions, off-meta classifications, and the separate Utility Mid treatment for Dyadia. Added regression checks for all 26 profiles, partner validity, the five-partner cap, off-meta matches and Dolia–Allain.
- Bumped the app and PWA cache to v0.22.0.

## v0.21.1 — Dyadia Utility Mid Dual Classification

- Dyadia remains eligible as a **standard Support Roam** pick under the existing class-based rule.
- Added Dyadia to the Challenge Mid shortlist as a separate **Utility Mid · Experimental** placement, without changing her global primary-lane assignment or standard Roam classification.
- Added a dedicated Mid profile using CC, ally utility, peel and sustain traits, conservative C-tier scoring and Low confidence.
- Added a separate utility-Mid build preview built around control, sustain and defensive utility. It uses no roaming equipment and is explicitly marked experimental; item tuning and Mid-lane performance remain unverified.
- Added regression coverage for both legal role selections, both classifications, scoring labels and the dedicated utility-Mid profile. Updated the PWA cache to v0.21.1.

## v0.21.0 — Off-Meta Roam Challenge Pool

- Expanded the Support / Roam-Only Challenge with a separate **Off-Meta Roam** group: Angela, Garuda, Lady Zhen (displayed as Princess Zhen), Gao Changgong (Prince of Lanling), and Milady.
- Added alias lookup for **Princess Zhen** and **Lanling** without changing the canonical hero records or normal lane assignments.
- The five picks are eligible only for the Challenge's Roam role. They remain ineligible for the Challenge Mid shortlist and are not globally registered as Roam heroes.
- Added explicit Low-confidence experimental profiles using crowd-control and utility traits; these picks retain the normal team-composition safety screen.
- Added a provisional utility / tank Roam build template with roaming equipment, defensive boots and utility / survivability items rather than a pure AD setup. The template is an experiment, not a verified optimal build.
- Dyadia remains in the standard Support-class Roam pool and is not duplicated in the Off-Meta Roam group; v0.21.1 additionally gives her a distinct Utility Mid experiment.
- Kept the existing exclusions for Liu Bang, Wang Zhaojun (Princess Frost), and Ziya. Updated regression coverage and the PWA asset cache to v0.21.0.

## v0.20.0 — Support / Roam-Only Challenge

- Added an account-specific Support / Roam-Only Challenge toggle. It restricts only My Slot and owned-hero recommendations to Roam and Mid Lane; ally, enemy and ban entry remain unrestricted.
- Added ordered primary/secondary/tertiary class metadata for all 121 catalogue heroes. Challenge legality considers only the first two class tags.
- Roam accepts eligible Support-class heroes, while Mage-class heroes require a Roam lane tag. Liu Bang, Wang Zhaojun (Princess Frost), and Ziya are explicit challenge exclusions. Mid uses a curated shortlist with experimental Support-Mid placements; Wang Zhaojun and Ziya are not included.
- Added adaptive rank-band scoring for Mid tempo, macro Roam, dual-lane flexibility and missing frontline coverage. Diamond V–III vs II–I can be selected because the stored rank field does not track Diamond divisions.
- Enforced the same legality predicate before scoring, in the desktop and mobile My Slot pickers, and in direct selection handlers.
- Added standalone regression tests and a GitHub Actions workflow. Upgraded local schema to 162 and refreshed the PWA offline cache.

## v0.18.8 — Side-aware Draft Intelligence

- Added a live Draft Intelligence module with an account-specific Crimson / Red and Azure / Blue side selector.
- Displays the side-relative map orientation and mirrored start / push references.
- Reads visible enemy picks and the existing owned-hero recommendation pool to surface direct matchup counter-picks where recorded, peel / disengage options, and documented flexible-lane choices.
- Macro guidance flags potential early skirmish pressure from visible enemy archetypes and cautions against forced level 1–2 trades when the matchup is uncertain.
- Gold–Platinum Blind Pick suppresses enemy counter-draft claims because enemy picks are hidden.
- Side preference is stored inside each account workspace. Older accounts and backups default to Red; no data-schema migration, roster edits, score changes or Hero Power changes.
- Updated the PWA asset and service-worker cache to v0.18.8.

## v0.18.9 — Collapsible Draft advantage

- Made only the **Draft advantage** subsection collapsible; the map-orientation and Macro / Roam sections remain visible and unchanged.
- The full-width 42px top bar toggles the subsection and displays a chevron plus a context pill: **Enemy hidden**, a counter count, a flex count, or **No enemy picks**.
- Defaults collapsed in Gold–Platinum Blind Pick and whenever no enemy picks are entered; defaults expanded once visible enemy picks are present. Manual toggles remain in effect until that context changes.
- Does not change draft scoring, counter evidence, recommendations, side orientation, or account data.
- Updated the PWA asset and service-worker cache to v0.18.9.

## v0.19.0 — Team Composition Detector

- Added a dependency-free `compDetector.js` module loaded locally before the main app and included in the PWA offline shell.
- Renders side-by-side Ally and Enemy composition cards directly below the draft pick slots, with live 0–5 pick counts.
- Returns up to two primary identities per side: Early-Game, Mid-Game / Snowball, Late-Game, Teamfight / Control Heavy, Poke / Siege, Split-Push / Mobility, and All-Around Balanced.
- Structural warnings are independent: Squishy / Lacks Frontline and weighted Physical / Magical Damage Skewed.
- Damage weighting reduces tank/support contribution; hybrid profiles split their weight; true damage is tracked separately and excluded from physical/magical skew.
- Partial drafts are evaluated live. Curated profiles are distinguished from archetype estimates; unknown heroes remain unclassified.
- Blind Pick includes My Pick in ally evaluation when a free team slot exists; enemy picks remain hidden.
- Adds contextual draft tips and itemization reminders without changing existing draft scoring.
- Updated CI syntax checks and the PWA asset/cache version to v0.19.0.

## v0.19.1 — Live My Pick composition refresh

- Refreshes both Team Composition Detector cards immediately when the desktop recommendation Pick button changes `state.myPick`, matching the touch-first flow.
- No scoring or classification changes; bumps the app asset and PWA cache to v0.19.1.

## v0.19.2 — Da Qiao aliases and Meowsen roster

- Kept Da Qiao as the canonical **Roam** hero with **Mid Lane** secondary eligibility; added `Diao Qiao`, `DiaoQiao`, and `大乔` as searchable and import aliases so alternate spelling resolves to the same hero.
- Added **Meowsen** (also known as CatBoom / Katboom / Shen Mengxi / 沈梦溪) as a **Mid Lane • Artillery Mage**, with a provisional **B-tier** drafting baseline while Global-server post-release performance data develops. He is not registered as a Roamer.
- Both heroes participate in draft search, lane eligibility, owned-hero recommendations, and the Team Composition Detector through the existing archetype profiles. Existing account ownership and saved-data schema are unchanged.
- Bumped the app asset and offline PWA cache to v0.19.2.

# HoK Solo Draft Assistant v0.19.2 — Da Qiao aliases and Meowsen roster

# HoK Solo Draft Assistant v0.19.0 — Team Composition Detector

# HoK Solo Draft Assistant v0.18.9 — Collapsible Draft advantage

# HoK Solo Draft Assistant v0.18.8 — Side-aware Draft Intelligence

## v0.18.7 — Device-Aware Daylight and Night Themes

## v0.18.7 — Device, Light and Dark themes

- Added a compact three-way **Device / Light / Dark** segmented switch beside the Draft, Roster, Power and Accounts navigation, with Monitor, Sun and Moon icons.
- **Device** is the default and follows the operating system's `prefers-color-scheme` signal live, including Windows appearance changes while the assistant is open.
- **Light** and **Dark** are explicit overrides saved in a separate local-storage preference. Returning to **Device** restores live OS following.
- Refined the night palette to midnight navy, slate surfaces, off-white text, clear blue selection and emerald scoring.
- Added a low-glare slate daylight palette with white cards, visible slate borders, ink text, royal-blue selection and forest-green scores. Updated form controls, draft cards, Hero Power, build previews, status states and mobile panels for contrast.
- Preserved account/draft data, recommendation scoring, theme choice outside the saved account schema, and desktop/iPhone/Samsung layouts. Refreshed the PWA asset cache to version 0.18.7.

## v0.18.6 — Compact controls and faster blind-pick actions

## v0.18.6 — Compact controls and faster blind-pick actions

- Replaced the large Gold–Platinum Blind Pick explainer with a slim status banner; the three scoring priorities remain available through an accessible click-to-expand breakdown.
- Reworked Off-Meta Lane Mode into a high-visibility Lab Mode switch with an active purple accent and a short description. The full experimental-placement caveat is tucked into an expandable note.
- Removed the raw UID from the Draft account selector. It now shows the account name with a concise account/rank label; the full UID remains in the Accounts editor.
- Added breathing room and a scroll offset above the Draft tab to prevent the top controls from sitting against the sticky navigation.
- Made all three Quick Decision cards direct My Slot actions and added role-colored primary-lane tags to selected teammate slots.
- Removed repeated Hero Picker helper copy. Preserved recommendation scoring, role eligibility, account storage, and iPhone/Samsung Tap-to-Select behavior. Refreshed the PWA asset cache to version 0.18.6.

## v0.18.5 — Compact Solo Queue recommendations

## v0.18.5 — Compact Solo Queue recommendations

- Reworked the five Solo Queue recommendations into compact, independently expandable cards. The top-ranked hero opens by default; additional cards can remain open together for build comparison.
- Collapsed rows show rank, hero, lane/tier, score, confidence, a concise rationale, and key traits. The five score metrics, matchup/synergy details, safety and patch notes, adaptive build, situational swaps, spell, and Arcana live inside each expanded card.
- Added a direct **Pick** action to each card. It sets the selected hero as **My Slot**, saves the active account, and updates the draft summary without a return trip to the Draft Plan controls.
- Added a subtle blue edge to the #1 card and scroll offset for the recommendation panel so the title and Analyze control remain clear of the sticky tabs.
- Removed repeated Hero Power values from rationale text; the account-power badge is the single numeric display.
- Preserved recommendation scoring, safety gates, saved-data schema, and phone Tap-to-Select behavior. Refreshed the PWA asset cache to version 0.18.5.

## v0.18.4 — Desktop search and draft-speed refinements

- The Hero Picker search spans the available desktop row, with an inline magnifier and a contextual clear button. The Owned-only toggle sits beside it.
- The input uses a 42px desktop target, 15px text, a deep inset background, slate border, and blue focus ring.
- Search results rank exact and prefix name/alias matches ahead of substring matches. The first selectable match is highlighted as **TOP MATCH** once at least two characters are entered.
- Press **Enter** to select the highlighted top match. After a successful selection, the query clears and the search field stays focused so the next hero can be entered immediately.
- The inline **×** clears the query and keeps focus in the search field.
- Phone Tap-to-Select behavior and the account data schema remain unchanged.

## v0.18.3 — Restore the always-visible desktop search

- Restores the desktop **Hero Picker** panel with its search field visible at all times; selecting a teammate, enemy, or ban slot is no longer required before searching.
- Restores Ally / Enemy / Ban group tabs, lane filters, the Owned-only toggle, results list, and paging. Selecting a hero fills the next empty slot in the active group; clicking an empty numbered slot targets that slot. Clearing a slot or changing the role refreshes the list.
- Keeps **My Slot** in the desktop picker, limited to owned heroes eligible for the selected lane unless Off-Meta Lane Mode is enabled.
- The desktop picker is hidden on detected phones. iPhone and Android / Samsung retain the existing Tap-to-Select Draft interface, including the no-keyboard flow.
- No account schema, saved roster, draft scoring, or Mobile Legends logic is changed. The service-worker cache and app asset URL advance to `v0.18.3`.

## v0.18.2 — Device-specific draft input

- The **Tap-to-Select Draft** panel is enabled only on phones: iPhone/iPod and Android phones such as Samsung Galaxy.
- Desktop browsers retain the original click-a-slot, type-to-search workflow for allies, enemies, and bans. Narrow desktop windows do not trigger phone mode.
- Desktop also has a typed **Set My Pick / Change My Pick** control in the Draft Plan summary. It searches owned heroes and respects the selected lane; Off-Meta Lane Mode expands that owned-hero search to experimental lane choices.
- The phone picker remains available on both iPhone and Samsung, with no change to account storage, backups, roster ownership, or draft scoring.
- The app and service-worker asset cache were revised to `v0.18.2` so installed phone PWAs receive the updated input split.

## v0.18.1 — Off-Meta Lane Mode (review branch)

- Added an account-specific **Off-Meta Lane Mode** switch in the Draft section. The selected `Your role` remains the target lane; when enabled, My Slot can browse the entire owned roster, including heroes without documented eligibility for that lane.
- Examples supported by the selector include Devara Mid, Arli Mid, Angela Farm, and Xiao Qiao Farm. These are user-selected experimental placements, **not** added to the roster's documented primary/secondary lane data.
- Off-meta suggestions are labeled **Off-Meta · Experimental**, receive low confidence, use a conservative role-stat cap, and do not inherit the hero's primary-lane S/A tier unchanged. Matchup-lane comparisons use the selected target lane.
- The phone touch picker gains native-lane filters and pagination while Off-Meta Mode is active; desktop accesses the same owned-hero choices through its typed My Pick search.
- Off-meta build previews use an archetype fallback and are explicitly marked unverified; they do not claim to be hero-specific optimized builds. Roam picks remain subject to the existing Roam safety gate.
- The mode is stored in each account workspace. Existing accounts default to Off-Meta Mode off; account backups remain compatible. No roster lane records or saved-data schema version are changed.
- The service-worker and app cache revisions advance to `v0.18.1`.

## Android / Samsung Galaxy PWA

- The assistant can be installed on a Samsung phone as a standalone PWA; no APK or native Android build is required.
- The app uses the existing web engine, 121-hero roster, v0.18.0 draft-safety module, manifest and offline service worker.
- Recommended browser: Chrome for Android. Samsung Internet can add the app to the Home Screen; depending on version, this may be a browser shortcut rather than a standalone PWA.
- Install and data-transfer instructions: [ANDROID_INSTALL.md](./ANDROID_INSTALL.md).
- Browser/device storage is separate. Export the account backup before moving from desktop, iPhone, Chrome or Samsung Internet, then validate and restore it on the Samsung phone.

## v0.18.0 review branch (not merged)

- **Dunshan:** added as the 120th unique hero, primary **Roam**, **S-tier** Vanguard Tank following [HoK Hub’s November 2026 tier list](https://hub-game.com/hok/en/heroes/dunshan). Search aliases: Shield Eternal / 盾山. HoK Hub’s S-tier entry uses official HoK Camp statistics dated **November 6, 2026**, before the November 17 Dunshan buff; retain the S-tier classification as the selected source while treating post-buff performance as pending reassessment. His six-item Roam template remains provisional and is not a verified optimal build. Existing account ownership is **not** automatically changed.
- **October 21, 2026 Global patch:** new Dunshan; patch-review flags for confirmed buffs **Sun Ce, Yuhuan, Lady Sun, Arke** and stat adjustments **Zilong, Lian Po, Dun**. No quantitative draft-score offsets are applied until the changes are independently assessed. Profiles for the seven are flagged for reassessment; the update alone does not establish new roles, reliable matchup data, or guaranteed outcomes.
- **Non-tank Roam composition-safety gate:** verify Clash/Jungle/Mid/Farm lane coverage, distinguish primary-role feasibility from unconfirmed flex-lane assignments, and assess visible frontline anchors, initiation, CC, damage distribution, carry peel, and enemy dive. Uses frontline, rejected, insufficient, manual-review, conditional, ally-compatible (enemies hidden) and recommended (complete draft) verdicts. Severe weaknesses cause rejection. These verdicts concern draft fit, not win probabilities.
- **Conservative rather than impossible standard:** percentage figures are not used as pick guarantees or release locks. In both Ranked and Normal, the assistant can recommend a non-tank Roamer when all four allies have feasible primary-lane coverage and the structural safety checks pass. Blind-pick decisions are labeled **ALLY FIT · ENEMY UNKNOWN**, whereas complete compatible drafts can receive **DRAFT FIT**. Incomplete enemy information requires conditional manual review in higher-rank drafts, and high-risk enemy compositions still block picks. Flex-dependent team lanes are manual-review only.
- **Per-account Ranked versus Normal choice:** controls the recommendation behavior without changing the account's existing Rank or rewriting saved Hero Power. Use Normal for informed practice; Ranked uses conservative auto-picks.
- **Inspect all owned, role-eligible heroes:** new Hero Explorer lists options that did not make the top three/five. A rejected or conditional hero stays inspectable, with reasons. Existing Jungle, Clash and Farm eligibility is unaffected.
- **Account/PWA safety:** no storage-schema migration, no automatic ownership changes, no MLBB changes. Updated app/service-worker cache to version 0180-dunshan.
- **Regression and CI:** `.github/workflows/draft-safety-v0180.yml` runs syntax checks and `node --test tests/*.test.cjs` on the feature branch and pull requests. Historical hero-count/cache expectations were updated; await a passing GitHub Actions run before merge.

**Primary patch source:** [Official October 21 Global server announcement](https://www.honorofkings.com/global-en/news-detail.html?content_id=aca43154a906da4284abe1ea47fe9521f856&father_content_id=aca43154a906da4284abe1ea47fe9521f856&sid=576). The global server announcement was published October 20. Only draft-relevant updates were coded; anniversary cosmetics/events do not influence recommendations.

**Release gate:** Do not merge without the user's approval. Maintain green automated tests, test real draft examples, verify Dunshan's provisional data, and check desktop/iPhone PWA behavior. Recommendation confidence communicates evidence and uncertainty, not a predicted win rate.

---
# HoK Solo Draft Assistant v0.17.5 — Multi-Lane Roster Expansion

Free browser-based draft assistant for Honor of Kings (HoK), with a separate Mobile Legends: Bang Bang (MLBB) workspace. Runs as a desktop web app or an installable iPhone PWA.

## Changes in v0.17.5 — Secondary and tertiary lanes

- Added **31 assignments across 30 existing heroes** to the Global roster. Now **42 of 119 heroes have multiple eligible roles** (46 secondary/tertiary lane entries). Example: **Chicha — Clash/Jungle/Farm**; **Diaochan — Mid/Clash**.
- Existing 15 secondary Roam entries, Roam-specific scoring/builds, all single-lane primaries and existing account data are preserved.
- Non-Roam flex draft scoring and tiers are deliberately **conservative/provisional**. Their role-based confidence is capped at Medium; off-role primary S/A ratings are capped at B pending matchup evidence. A flex pick is *eligible*, not automatically meta-optimal.
- Flex preview uses a **provisional role-appropriate six-item template** rather than a mismatched primary preset: Jungle includes a jungle item and Smite; Chicha's Farm and all secondary Clash/Mid entries have positional fallback loadouts. Actual hero-specific builds should be developed and verified separately.
- No account-save schema changes, no Hero Power resets and no MLBB changes. The v0.17.5 service-worker cache forces a clean PWA refresh.
- Sources: [HoKStats Global heroes/positions](https://hokstats.gg/heroes/), [Liquipedia Chicha](https://liquipedia.net/honorofkings/Chicha), [Liquipedia Diaochan](https://liquipedia.net/honorofkings/Diaochan_%28Honor_of_Kings%29), [Liquipedia Da Qiao](https://liquipedia.net/honorofkings/Da_Qiao), [Liquipedia Lapulapu](https://liquipedia.net/honorofkings/Lapulapu). These describe documented role eligibility, not verified position-specific win rates. The less conventional flexes still need playtesting.
- Regression: `node tests/flex-lanes.test.cjs`.

## Changes in v0.17.4

- Added **Wang Wei** (Mist Sage / 王维), released on the Honor of Kings Global server on **October 8, 2026**, as the **119th** HoK hero.
- Registered as **Mid Lane • Control Mage**, using the existing control-mage trait, composition analysis, and baseline mage build logic. His ultimate provides mist-based traversal and map-wide rotation potential; this is **not** a secondary Roam role assignment.
- Set a **provisional B-tier** drafting baseline, pending real matchup and post-release performance data. No unverified direct counters, individual synergies, or role-specific win rates were invented.
- Added searchable aliases: `Mist Sage`, `Wangwei`, `王维`, `王維`. Existing accounts can mark Wang Wei as owned under **Roster** to include him in draft recommendations; optional Hero Power remains account-specific.
- Preserved all 118 previous hero records, previous recommendations/builds, MLBB files, and saved-account schema. Updated the PWA asset version and service-worker cache to **v0.17.4**.

**Release reference:** [Honor of Kings official Season 16 patch note mirror](https://playaware.gg/games/honor-of-kings/wiki/article/9-23-season-16-flow-as-one-patch-notes) · [Liquipedia Wang Wei hero details](https://liquipedia.net/honorofkings/Wang_Wei)

**Regression test:** `node tests/wang-wei-roster.test.cjs`.

## Changes in v0.17.3

- The 15 secondary Roam heroes now have role-specific **editorial Roam-fit tiers**, separate base scoring stats, and support-oriented utility traits (frontline, initiation, lockdown, peel, sustain and poke). These replace their Clash/Mid scoring attributes **only when Roam is selected**.
- The Roster's Roam filter and the draft recommendations show the Roam-fit tier for these flex picks. All existing primary-lane tiers and item builds are preserved.
- Each flex hero now has a dedicated 6-slot Roam build, a battle spell, and a 30-slot Arcana template. Every Roam build includes roaming equipment and boots. The first displayed full roaming item is an eventual upgrade: start with the basic roaming-income component.
- Anti-heal, defensive/dive/CC and anti-frontline adaptations are available on Diamond+ when opponents are visible. Gold/Platinum blind picks retain the conservative baseline until threats become known.
- Roam build adaptation never replaces the roaming equipment in slot 1. Quick Decision and role-fit explanations also use the Roam-specific traits.
- When enemies have multiple possible lanes, direct same-lane counter labels conservatively use their primary lanes rather than assuming a secondary Roam pick is definitely supporting.
- Updated the offline PWA cache revision and script reference. **No saved account data schema changes or resets.**

### Data caveat and build references

Roam-fit tiers and numerical scores are **editorial drafting heuristics**, not live Roam win-rate estimates or guarantees. Item recommendations are starting templates; actual builds depend on the current in-game patch, team composition, and match conditions.

- [HoK Hub equipment reference — Guardian and Crimson Shadow roaming items](https://hub-game.com/hok/en/items)
- [Mozi sample support configuration](https://hub-game.com/hok/en/heroes/mozi)
- [Yuhuan sample support configuration](https://hub-game.com/hok/en/heroes/yang-yuhuan)
- [Liu Bang support configuration](https://hub-game.com/hok/en/heroes/liu-bang)

### Regression checks

Run `node tests/roam-flex.test.cjs` in the repository to check all 15 role profiles, build slot integrity, role switching, the owned Roam shortlist, and conditional item adjustments.

## Changes in v0.17.2

- Added **Roam as a secondary eligible lane** for Mozi, Lian Po, Xiang Yu, Ziya, Shi, Dun, Flowborn (Tank), Princess Frost (Wang Zhaojun), Guan Yu, Liang, Liu Bang, Yuhuan, Bai Qi, Dharma, and Ata.
- All 15 retain their **original primary lanes**; they are still available for Mid Lane / Clash Lane picks.
- Roam draft recommendations and the Roster and Hero Power lane filters now include those flex heroes when applicable, subject to ownership and draft exclusions.
- Multiple eligible lanes are displayed together; role-specific hero scoring tiers and build presets have **not** been rebalanced in this update.
- Refreshed the iPhone PWA cache and app.js asset revision to distribute the roster change without changing saved-data schema.

## Changes in v0.17.1

- Removed the full **Hero Picker** panel from the HoK Draft tab.
- **Solo Queue Recommendations** now follows **Quick Decision** directly.
- **Clear Draft** remains accessible in the Allies / Teammates section.
- Gold–Platinum: use **Fast Teammate Entry** to record up to four visible allies. Quick Decision works even before all allies are known.
- Diamond+: tap an ally, enemy, or ban slot to open a small contextual hero search; select a hero to fill that slot.
- Updated the service-worker cache identifier to `solo-draft-v0171-clean-layout` for the public PWA update.
- Preserved existing account, roster, Hero Power, draft timer, MLBB workspace, and recommendation-scoring behavior and saved-data schema.

## Basic usage

1. Select the correct account, rank, and preferred lane.
2. For Gold–Platinum, consult the immediate Quick Decision shortlist and add known teammates using Fast Teammate Entry.
3. For Diamond+, tap draft slots to enter observed allies, enemies, and bans; recommendations update as your draft develops.
4. Use **Clear** beside Allies / Teammates to reset the draft.
5. The app does not control the game, automatically read the in-game screen, or automatically start an in-game draft clock.

## Persistence and backups

Data is stored in the browser/PWA's local storage on each origin. Desktop, local staging (`localhost` or a LAN IP), and the published HTTPS site may have separate saved data. Refreshing a local preview does not prove that the published PWA has migrated correctly.

Before publishing, **export a JSON backup from the currently published app** and keep it somewhere safe. Do not delete the installed PWA or clear Safari website data just to force an update: that may remove locally stored profiles and Hero Power. Keep existing backups until the published update is verified.

## Publishing

GitHub Pages is intended to serve the repository's `main` branch from its root. After reviewing and merging the staging pull request, allow GitHub Pages to deploy, then open the published HTTPS page while online. Close and reopen the installed iPhone PWA, and refresh/reopen again if needed so the service worker can activate its new cache. Verify the on-screen version, Hero Picker removal, recommendations, accounts, roster, Hero Power, and offline availability.

This change updates the web/PWA files in the repository root. It does **not** bundle or update a separate Chrome extension; any installed extension requires its own update procedure.
