# HoK Solo Draft Assistant — Chrome Extension v0.18.1

This is the standalone Manifest V3 Chrome extension build of the **v0.18.1 HoK Solo Draft Assistant**. Its embedded recommendation engine is synchronized byte-for-byte with the published desktop / Samsung / iPhone web app.

## Included in v0.18.1

- The complete 120-hero Global roster and existing primary / documented secondary lane eligibility.
- **Off-Meta Lane Mode** in Draft. When enabled, any owned hero can be tested in the selected lane, including Devara Mid, Arli Mid, Angela Farm and Xiao Qiao Farm.
- Off-meta picks are marked **Off-Meta · Experimental**, given Low confidence and conservative role-stat treatment. Their primary-lane tier is not presented as proof that the off-meta placement is established.
- Experimental build previews use explicitly unverified archetype fallbacks; the extension does not claim these are optimized hero-specific builds.
- The full GEEK-inspired **Tap-to-Select Draft** panel, with My Slot, Allies, Enemies and Bans, lane filters and paginated hero cards.
- The current Roam draft-safety module, Hero Explorer, account-specific workspaces, Hero Power tools, backup / restore, timers and adaptive build previews.
- The existing Chrome Camp sync bridge and the same Manifest V3 background launch behavior.

## Install or update the existing unpacked extension

The folder is deliberately still named `chrome-extension-v0161`. **Keep that folder name and the existing extension installation** so you do not accidentally create a second extension identity.

1. Open your current extension and export a JSON backup from **Accounts → Data Safety**.
2. Close the extension's assistant tab.
3. Extract the downloaded ZIP. It contains the `chrome-extension-v0161` folder.
4. Replace the files *inside your existing* `chrome-extension-v0161` folder with the files from the ZIP. Keep the folder at its existing location; do not delete the existing extension from Chrome.
5. Open `chrome://extensions` and click **Reload** on HoK Solo Draft Assistant.
6. Open the assistant and confirm the header / footer show **v0.18.1**. Check your accounts, owned roster, Hero Power and Draft section.
7. Confirm Off-Meta Lane Mode is initially off, then enable it when you want to experiment with nonstandard lanes.

If Chrome shows an extension error after reload, disable and re-enable only after confirming your backup is safely exported. Do not remove the extension before verifying the replacement.

## Data, permissions and operation

The extension retains its existing permissions: `storage`, `tabs` and `downloads`. Account data is local to the extension's own Chrome origin and is separate from the desktop web app and phone PWA. Use the JSON backup / restore tools to transfer data between installations.

The extension does not read the Honor of Kings game screen, automate picks or bans, or control the game. Draft scores and experimental off-meta assessments are advisory heuristics, not win-rate guarantees.

## Offline operation

The draft interface, recommendation logic, roster, touch picker and safety module run from files packaged in the extension. Network access may still be needed to open external reference pages such as HoK Camp.
