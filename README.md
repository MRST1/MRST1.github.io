# Robotics & Research Portfolio Website

A static, responsive portfolio featuring robotics, simulation, procedural generation and supporting project materials. The homepage expands into project details; the **Swarm Management Algorithms** tile presents MARStiP and AMaML as separate project cards.

## Presentations

The **Presentations** resource tile now opens a library of six Google Slides decks:

1. Cooperative Object Transport for Multi-Agent Systems
2. Swarm Segregation
3. Research Review: RRT for Narrow Passages
4. Ant Pheromone Trails
5. Discussion: MEMS Systems for Environmental Remediation
6. Technical Breakdown: ARGoS Swarm Simulation Engine

Each card has its own diagram, summary and full description. The Slides embed is loaded **only when a visitor opens a card**; a separate link opens the published deck outside the modal. These iframes depend on Google Slides being reachable and the slide owners keeping each deck publicly published. The title, description, image and embed URL can all be edited later in `editor/` or `assets/site-content.js`.

## Included interactive demos

- `demos/amaml/` — recorded, interactive browser replay of the AMaML simulation (not live model training).
- `demos/planet/` — Three.js viewer of the four included, hand-selected `.glb` worlds.

Each demo has a clearly visible **← Back to portfolio** link that returns to the website homepage. These are **already bundled** with the website. They do not need server-side Python, ROS or Blender. They now support opening the extracted `index.html` directly (`file://`) as well as GitHub Pages. AMaML ships a classic-script replay copy (`demo-data.js`) beside the original JSON; the planet viewer ships per-world `.glb.js` backups beside the original GLBs for browsers that disallow local file fetching. The planet viewer still downloads Three.js from a CDN, so it needs internet access.

## Run locally

For quick inspection, double-click the extracted `index.html`; demo data can load without an HTTP server. If a browser blocks modules or if you want to match GitHub Pages behavior exactly, use a local server instead:

```bash
python3 -m http.server 8000
```

Open **http://localhost:8000/**. The site root must be the folder that contains `index.html`.

## Publish with GitHub Pages

1. In GitHub Desktop, create/open your portfolio repository and commit a backup of any existing website changes.
2. Copy the **contents** of this folder (including `.nojekyll` and `.gitignore`) into that repository's root.
3. Commit and push, then go to **Settings → Pages → Deploy from a branch**, select `main` and `/(root)`.
4. Visit the URL shown by GitHub. This repository is a static website; no build step is required.

### Fill in your external links

In `assets/site-content.js`, the new MARStiP card has **GitHub** and **Paper** buttons, while AMaML has **Demo** and **GitHub**. The AMaML demo and Planet demo already point to local paths. **The GitHub buttons were connected in V16 to the seven verified public repositories; the MARStiP Paper button opens a bundled PDF.** The BURT and Joby video Demo buttons remain placeholders pending the two videos.

## Graphical content editor (local only)

The included `editor/` lets you change project titles, descriptions, images, tags, buttons and other text without editing JavaScript by hand. With the local server running:

1. Open **http://localhost:8000/editor/**.
2. Select a project or website section in the sidebar and edit the fields.
3. Click **Export changes**, which downloads a ZIP containing updated `assets/site-content.js` and any added `assets/uploads/` images.
4. Extract that ZIP and copy **individual files** into the matching locations in your GitHub repository. Commit and push the changes.

**Do not replace the whole `assets/` folder** with an editor export; it contains scripts and styles that must remain intact. Editing in the browser does **not** directly modify the GitHub repository. The editor may keep an unsaved local draft until you export it.

The default `.gitignore` excludes `editor/` from the published repository; keep this folder locally for editing. If it was committed previously, a `.gitignore` entry alone will not untrack it—check GitHub Desktop before publishing. No backend or credential is required for the local editor.

## Folder guide

- `index.html`, `assets/` — main website and editable content data.
- `projects/`, `sections/` — detail and resource pages.
- `demos/` — static demos and asset files.
- `editor/` — local editor; excluded from Git by default.
- `.nojekyll` — allows GitHub Pages to serve the static files without Jekyll transformations.

This retains the V6 visual layout and editable content. This update adds return navigation on both demos, six presentation embeds, and six new presentation thumbnail SVGs. The existing demo-loading mechanisms, original simulation JSON and planet GLBs remain unchanged.


### Demo appearance (V8)

Both embedded demos now use the portfolio's charcoal/white and warm-gold palettes.
The theme is read from the same `portfolio-theme` browser preference, so
navigating from the light-mode site to a demo keeps the light theme. Standalone
published demos default to dark mode when no preference is stored. Swarm family
colors remain distinct because they identify different policies.


## V9: Direct guides and paper files

The **Guides** homepage tile now opens three direct article buttons: `guides/3d-printed-joints.html`, `guides/world-generation.html`, and `guides/scripter.html`. The previous guide landing file remains for compatibility but is not in the homepage path.

- The article images for the 3D-printed Testudrone body are from its team final report. Other outlined figure slots are intentionally marked for the original CAD screenshots and diagrams.
- The Scripter page offers a single corrected desktop-font download and one short introduction. The corrected TTF is bundled at `assets/downloads/ScripterLite-Auto.ttf` and ready to publish.
- The Testudrone collaborative final report is hosted at `papers/testudrone-final-report.pdf` and linked from the remediation project. Check coauthor permissions before publishing this file.
- **V10 papers:** The original MARStiP and EyeMage PDFs are included so their Paper buttons work. The author has clarified that their review-only markings came from unused Overleaf templates and the papers were never submitted for review. The files are included as provided, without altering their title pages.
- GitHub Pages can serve these local PDFs by normal relative URL; no Google Drive embedding is necessary.


## V10: Fixes to paper links and Testudrone buttons

- `papers/eyemage-research-paper.pdf` — original `FReport585.pdf`, referenced by the EyeMage Paper button.
- `papers/marstip-research-paper.pdf` — original `FinalME570-3.pdf`, referenced by the MARStiP Paper button in the split swarm tile.
- `papers/testudrone-final-report.pdf` — existing Testudrone report, unchanged.
- Removed the Testudrone Demo placeholder because no public demo exists. Its GitHub placeholder and Paper button remain.
- Saved local drafts in Portfolio Studio are automatically updated for the above placeholder links; customized working paper URLs stay intact.
- All other projects, guides, demos, presentation embeds and site styles are unchanged.

**Publishing note:** The author confirms that the review/confidential labels visible on the MARStiP and EyeMage PDFs are artifacts of unused Overleaf templates, not submission statuses. They have not been removed from the original PDFs.


## V11: Scripter Lite download and introduction

- The Scripter page (`guides/scripter.html`) includes only a **Download Scripter Lite (.TTF)** button and a short introduction, including the note that uppercase and lowercase letters look identical.
- The desktop-font download URL is `assets/downloads/ScripterLite-Auto.ttf`. The corrected `ScripterLite-Auto.ttf` is included in this website ZIP, so the download works after uploading the complete folder.
- Use the corrected **Auto** edition rather than `ScripterLite-Regular.ttf`; it has the case-insensitive mappings and standard doubled-letter OpenType ligatures described on the page.
- No other site content, PDFs, demos, or project packages were changed.


## Project images and attribution

The homepage includes three images supplied for the portfolio: an AR prototype photo for the physical therapy arm, a generated Blender planet screenshot, and a reference photo of a real Joby eVTOL aircraft. The Joby image is **not** footage of the Gazebo simulation.

**Joby image credit:** *U.S. Air Force photo by Harlan Huntington*, Edwards Air Force Base. Original and attribution: https://www.edwards.af.mil/News/Photos/igphoto/2003310303/ . The published Air Force photo page describes the image as public domain and requests photographer credit. The homepage and expanded project card display this credit as well.

The environmental remediation robot thumbnail is the revised minimalist Testudrone SVG diagram. Its original source is included at `assets/uploads/testudrone-minimal-v2.svg`.


## V16: Verified GitHub repository links

All seven public project repositories are linked in the corresponding project buttons:

| Portfolio project | Repository |
| --- | --- |
| Physical Therapy Arm | https://github.com/MRST1/burt-phystherapy |
| Joby eVTOL Sim | https://github.com/MRST1/jobyS4 |
| Planet Generator | https://github.com/MRST1/planetGen |
| EyeMage Calibrated Tracker | https://github.com/MRST1/Eyemage |
| MARStiP (expanded Swarm tile) | https://github.com/MRST1/MARStiP_Mod |
| AMaML (expanded Swarm tile) | https://github.com/MRST1/AMaML_Mod |
| Environmental Remediation Robot | https://github.com/MRST1/Testudrone |

The built-in graphical editor automatically updates older locally saved GitHub link placeholders to these verified URLs. Existing demo and paper links are unchanged. BURT's older repository link in the fallback static detail page is also updated. **No changes were pushed to these seven GitHub repositories by this site ZIP.**


## Embedded project recordings

- `assets/videos/burt-arm-tracking.mp4` — BURT iPhone AR forearm-tracking demo.
- `assets/videos/joby-hover.mp4` — Joby-inspired Gazebo hover routine (not the full forward-flight sequence).

Both are H.264 MP4 files for browser compatibility. They are embedded on
`projects/burt.html` and `projects/joby.html` with `preload=none`, so they do
not stream automatically when someone opens the portfolio homepage. The
expanded project tiles have Demo links pointing to the respective pages.

The demonstration recordings are distinct from the actual Joby aircraft photo,
which remains credited in the expanded card and project detail page.


## V20: Focused robotics demo pages

The BURT AR tracking and Joby hover/yaw pages now show only one video panel
with title, description, and the H.264 video. Project thumbnail images,
technology cards and secondary placeholder text are intentionally omitted
from these two pages. The descriptions and video assets remain configured
centrally in `assets/site-content.js` for future updates.

The homepage Demos resource tile expands directly to four destinations:
BURT tracking video, Joby hover video, the AMaML recorded replay, and the
planet world viewer. `sections/demos.html` provides a non-modal fallback index.

**Technical wording:** The Joby Rev 11 mixer computes rotor thrust and
tilt commands to meet a requested 5-DOF force/moment vector. The motor model
uses aerodynamic drag, bearing friction and a bounded stiction term for a
finite stop following motor cutoff. The video showcases hover/yaw, not the
other flight sequences.
