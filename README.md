# angelongit.github.io

Portfolio site for Angel Lopez. Plain HTML, CSS and a little JavaScript, served by GitHub Pages from `main`. The page is drawn as one purple circuit board: white silkscreen text, gold pads for links and buttons, a bus trace down the left that lights up to the section you are reading, and gold edge-connector fingers for contact links.

## Files

| File | What it is |
|---|---|
| `index.html` | Home page: intro and LCD, skills drawn as chips, projects, outside the lab, background, contact |
| `vaultlink.html` | VaultLink project page |
| `assets/style.css` | One stylesheet for every page. Colors are the variables at the top |
| `assets/site.js` | Power-on and the typeable hero LCD, the bus-trace scroll light, Spotify embeds, poster flip on touch |
| `assets/fonts/` | Overpass (all text) and Doto (the LCD), self-hosted |
| `assets/img/` | Images. `og.png` is the 1200x630 picture shown when the link is shared |
| `assets/favicon.svg` | Tab icon |
| `Angel_Lopez_Resume.pdf` | Resume linked from the Resume buttons. Never put a phone number in it |

## Quick edits

- **Song on repeat:** in `index.html`, paste any Spotify share link into `data-spotify="..."`.
- **Hero LCD text:** `data-line1` and `data-line2` on `#lcd`, 16 characters per line at most.
- **Now line:** the `Now` row in the Outside the lab section. It goes stale when the season changes, so update it then.
- **Skills:** each chip is an `<article class="ic">` in `#skills`. Add a line as `<li><b>Part</b><span>Where I used it</span></li>`.
- **Project tags:** the `<ul class="tags">` under each project title.
- **Photo and pixel avatar:** uncomment the two lines inside `.party` in the Outside the lab section and add the images. The slot stays hidden while it is empty.
