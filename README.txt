PATHWAY TO LIFE – INSTALLABLE APP
=================================

WHAT'S IN THIS FOLDER
  index.html            the app
  manifest.webmanifest  tells phones/computers it can be installed (name, icon, colors)
  sw.js                 lets it open with no internet after the first visit
  jszip.min.js          used by "Download Word file" (now bundled, works offline)
  icons/                home-screen icons

PUT IT ONLINE (GitHub Pages)
  1. Create a public repository, e.g. "pathway-to-life".
  2. Upload everything in this folder (keep the icons folder) to the main branch.
  3. Settings > Pages > Source: "Deploy from a branch", Branch: main / (root) > Save.
  4. After a minute the app is at https://<your-username>.github.io/pathway-to-life/
  It must be served over https; opening index.html straight from a computer will
  run but won't install or work offline.

HOW PARTICIPANTS INSTALL IT
  iPhone/iPad (Safari): open the link > Share button > "Add to Home Screen".
  Android (Chrome):     open the link > menu (three dots) > "Install app" / "Add to Home screen".
  Windows/Mac (Chrome or Edge): click the install icon at the right end of the address bar.

GOOD TO KNOW
  - Checkmarks and journal entries are stored on each person's own device. Nothing is
    sent to you or anyone else. A new phone, or deleting the app, starts fresh, so
    remind people to use "Download Word file" on the Journal tab to keep a copy.
  - On iPhone, the home-screen app keeps its own data, separate from Safari. Have people
    start using the installed icon, not the Safari tab.

UPDATING THE APP LATER
  Replace the changed files in the repository AND change the VERSION line at the top
  of sw.js (any new text, e.g. ptl-2027-01-15). Installed copies update the next time
  they're opened with internet.
