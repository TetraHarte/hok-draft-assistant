# HoK Solo Draft Assistant — Chrome Extension v0.17.6

This is the standalone Chrome extension build of the **published HoK Solo Draft Assistant v0.17.6**. It is intentionally kept separate from the iPhone PWA and the unreleased v0.18.0 draft branch.

## What's updated from v0.16.2

- Updated the extension's manifest and visible app version to **0.17.6**.
- Replaced the old v0.16.1/v0.16.2 app code with the published **v0.17.6** HoK app.
- Includes the 120-hero Global roster, including Dunshan (Support/Tank, Roam, Vanguard Tank) at **S tier per HoK Hub’s November 2026 ranking** ([source](https://hub-game.com/hok/en/heroes/dunshan)). The source’s HoK Camp snapshot predates the November 17 Dunshan buff, so post-buff performance remains under review. The roster has 42 heroes with multiple eligible roles (46 secondary/tertiary lane entries).
- Includes v0.17.3 Roam-specific scoring/build profiles and the v0.17.6 multi-lane roster expansion.
- Includes the v0.17.1 clean draft layout, contextual high-rank draft-slot entry, Quick Decision, adaptive builds, Hero Power tracking, and account/backup tools.
- Keeps the existing extension storage integration and Chrome permissions.
- Does not include MLBB or the unreleased v0.18.0 work.

## Install or update

The extension folder is deliberately named `chrome-extension-v0161` to preserve the existing unpacked-extension path and ID where you update the existing installation.

1. In the existing extension folder, export a JSON backup from **Accounts → Data Safety** before replacing files.
2. Close the extension's assistant tab.
3. Replace the files inside your existing `chrome-extension-v0161` folder with the files from this folder. Keep the folder at its existing path.
4. Open `chrome://extensions`.
5. Click **Reload** on HoK Solo Draft Assistant.
6. Click the extension icon and confirm the footer/status displays **v0.17.6**.
7. Check your accounts, owned roster, Hero Power, draft preferences, and backup/restore screen.

Do not remove the existing extension and load a different folder unless you intend to reinstall it. Replacing files in place and reloading is the intended upgrade path.

## Data and permissions

The extension retains the existing `chrome.storage.local` integration and declares only the existing permissions: `storage`, `tabs`, and `downloads`. The app's account data remains in the extension's local storage; it is separate from the iPhone PWA's Safari storage.

The extension does not read the Honor of Kings game screen, automate picks/bans, or control the game. Hero recommendations and role-fit values are draft-assistance heuristics, not win-rate guarantees.

## Offline use

The extension UI and recommendation logic run locally from the packaged files. Network access may still be needed for external reference pages or future manual information updates, but the core draft interface does not require a live server.
