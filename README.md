# angelongit.github.io

Portfolio site for Angel Lopez. Plain HTML, CSS and a little JavaScript, served by GitHub Pages from `main`.

## Files

| File | What it is |
|---|---|
| `index.html` | Home page: intro screen, hero, projects, skills, about, background, contact |
| `vaultlink.html` | VaultLink project page |
| `assets/style.css` | One stylesheet for every page |
| `assets/site.js` | Intro screen, the typeable hero LCD, Spotify embeds, favorites animation |
| `assets/img/` | Images |
| `Angel_Lopez_Resume.pdf` | Resume linked from the Resume buttons. Never put a phone number in it |

## Quick edits

- **Song on repeat:** in `index.html`, paste any Spotify share link into `data-spotify="..."`.
- **Hero LCD text:** `data-line1` and `data-line2` on `#lcd`, 16 characters per line at most.
- **Now line:** the `Now` and `Next` rows in the Outside the lab section.
- **Bench photos:** add an `<li><figure>` to `.bench-strip`, images about 560px tall.
- **Photo and pixel avatar:** uncomment the two lines inside `.party` in the About section and add the images. The slot stays hidden while it is empty.
