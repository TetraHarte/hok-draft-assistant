# Install HoK Solo Draft Assistant on a Samsung Galaxy

The Android version is an installable Progressive Web App (PWA), not a separate APK. It uses the same web app, recommendation engine, manifest, and offline service worker as the desktop and iPhone versions.

## Recommended: install with Chrome

1. Open **Google Chrome** on your Samsung phone.
2. Navigate to the published HTTPS HoK Solo Draft Assistant page.
3. Tap the three-dot menu beside the address bar.
4. Choose **Install and create shortcut**, then tap **Install**. Some Chrome versions show **Install app** instead.
5. Open **HoK Draft** from the Home Screen or app list.

Google's current Android instructions are documented at [Use web apps in Chrome for Android](https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid&hl=en).

## Alternative: Samsung Internet

1. Open the assistant in **Samsung Internet**.
2. If a **+** icon appears in the address bar, tap it and choose **Homescreen**.
3. Otherwise, open the browser menu and select **Add to home screen**.
4. Launch the new icon from the Home Screen.

Samsung's browser documentation describes [adding web apps to the Home Screen](https://samsunginternet.github.io/docs/homescreen).

Depending on browser version, Samsung Internet may create a Home Screen shortcut rather than a standalone installed PWA. Chrome is the recommended option when you specifically want the app-style standalone launch.

## Offline use and saved data

Open the assistant once while online so the service worker can cache the app shell, JavaScript, styles, icons and MLBB workspace. The draft assistant's core UI and recommendation logic then have an offline cache. External reference pages still require a connection.

Each browser keeps its own local website storage. Chrome data and Samsung Internet data are separate, and the phone's data is separate from desktop or iPhone data. Before switching browsers or devices:

1. On the old browser/device, open **Accounts → Data Safety → Export Backup**.
2. Transfer the JSON backup to the Samsung phone.
3. Open the installed assistant and go to **Accounts → Data Safety → Validate & Restore**.
4. Check account names, owned heroes, Hero Power history and draft preferences before deleting the old copy.

Do not clear browser storage or uninstall an existing installation before exporting a backup.

## Notes

- The PWA requires the HTTPS-hosted site for installation and service-worker caching.
- The install button in the app appears only when the browser exposes its native installation prompt. The browser-menu instructions above remain available if it does not.
- This port does not request Android permissions, access the game screen, automate picks/bans, or install an APK.
