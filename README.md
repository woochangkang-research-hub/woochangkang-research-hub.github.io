# Research Hub

Research sites, US research sites, Claude artifact workspaces and private research repositories curated by Woo Chang Kang. Workspace and repository links open only when signed in to the owner account.

Public site: https://woochangkang-research-hub.github.io/

This is a standalone static site: `index.html`, `assets/hub.css`, `assets/hub-tabs.js` (tab switching; without JS every panel stays visible), `assets/hub-status.js` (last-deploy status lines, copied from the US hub), and `.nojekyll`. GitHub Pages publishes from the root of the `main` branch. All assets use relative paths and there is no build step.

Preview locally: `python3 -m http.server 8784` and open http://localhost:8784/ .

Update project descriptions and links in `index.html`; update visual styles in `assets/hub.css`. Check desktop/mobile layouts and all project/repository links before publishing. Protected research materials remain on their original sites; this hub only links to them and describes access requirements. No credentials belong in this repository.

The `#research` tab is the single entry to research work: 지금 and 전체 연구 현황 both open the private portfolio map at its plain URL (do not add a hash unless claude.ai is confirmed to pass it through), followed by the per-project dashboards. Old anchors `#workspace`, `#data`, `#practice` and `#us` still work. Never put project status, open decisions, private paths or new private links on this public page.
