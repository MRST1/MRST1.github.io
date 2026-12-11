# Engineering portfolio — local demo, version 3

## Open locally
Unzip the folder, then double-click `index.html`. For reliable localStorage theme persistence, run this from inside the extracted folder:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000 in your browser. Stop with Ctrl+C. No installation or build step is required.

## Version 3 changes
- Header navigation is independently centered on the page axis; at smaller widths it occupies its own centered row.
- Project, resource and expanded image frames are rounded rectangles.
- Presentations now opens its dedicated page directly. Each presentation tile expands to a wide responsive viewer. No iframe exists before opening, and the iframe is removed immediately on closing.
- Three clearly labeled local sample viewers demonstrate slide navigation without internet access. No real PowerPoint files or embed URLs were supplied.

## Add presentations
Edit `assets/presentation-content.js`. Add one object per deck with `title`, `summary` (short tile description), `description` (expanded abstract), `image`, `embedUrl` and optional `links`. Paths are relative to `sections/presentations.html`. Remove `sample: true` when replacing an example with a real deck.

For PowerPoint: save the deck to OneDrive with public viewing access, open PowerPoint for the web, choose File → Share → Embed this Presentation, then copy the URL inside the generated iframe's `src` attribute into `embedUrl`. Do not paste the entire iframe tag. Check that anonymous visitors can view the embed and that the host permits framing. A separate-view link is provided for real decks. A raw `.pptx` path is not a browser slide viewer. See https://support.microsoft.com/en-us/powerpoint/embed-a-presentation-in-a-web-page-or-blog

## Retained version 2 features
- Animated day/night capsule: moon and stars for dark mode, sun and clouds for light mode. Theme preference is saved locally when supported.
- Eight homepage tiles expand into a native modal dialog on normal click, Enter, or Space. Close via X, Escape or outside click. Focus returns to the original tile. Reduced-motion settings are honored.
- Each expanded tile has artwork, a description, optional technology tags and two independently editable link buttons.
- Existing project/collection pages are retained as no-JavaScript fallbacks (and can be used as real button destinations). Modified clicks may open these fallback pages normally.
- Unfinished destinations open a clearly marked local placeholder page. The BURT GitHub button uses the existing repository URL; no other project URLs have been invented.

## Customize
All expanded content lives in `assets/tile-content.js`. Each entry has `title`, `category`, `image`, `description`, `tags` and `links`. Example:

```js
links: [
  {label: 'GitHub', url: 'https://github.com/MRST1/burt-modelling'},
  {label: 'Demo', placeholder: true}
]
```

When a link is ready, replace `placeholder: true` with `url: 'YOUR_REAL_URL'`. Labels can be anything, e.g. Paper, Video, GitHub, Demo. Local relative paths are supported. External HTTP(S) URLs open in a new tab. Unfinished links use dashed outlines and a note to distinguish them from ready destinations. Remove placeholders before publishing the final portfolio.

To change images, put a WebP/JPEG/PNG into `assets/` and update the `image` path in `tile-content.js` plus the homepage `<img src>` in `index.html` (and the fallback page if desired). Existing SVGs are illustrative placeholders. Colors are CSS variables at the top of `assets/style.css`. The modal and new toggle styles are at the bottom.

## GitHub Pages
Upload the **contents** of the extracted folder to the root of your GitHub Pages repository. Relative paths work for either user or project sites. No framework, package manager, external fonts, CDN or server-side runtime is needed. This demo has not been published.
