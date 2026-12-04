# Backroads Pictures — website

The Backroads Pictures home page: a full-screen showreel, the tagline, and a grid of films that preview on hover and open in a player on click.

It's plain HTML, CSS and JavaScript. There's no build step and nothing to install, so anyone on the team can edit it right here on GitHub.

## What's where

```
index.html          The page: text, film cards, Vimeo IDs, SEO tags
css/styles.css      Look and feel: colors and fonts are at the top (:root)
js/main.js          Behavior: intro, menu, cursor, hover previews, player
assets/fonts/       Brand fonts (WOFF2)
assets/images/      Logo, favicon, film stills, social-share image
vercel.json         Hosting settings (caching)
```

## Making a change (no coding tools needed)

1. Open the file on GitHub and click the **pencil** icon.
2. Make your edit.
3. Click **Commit changes…**. For anything bigger than a typo, choose **"Create a new branch… and start a pull request"**. Vercel will post a preview link on the pull request so you can check it before it goes live.
4. When it looks right, merge the pull request. The live site updates on its own a minute later.

## Common edits

**Add a film to the grid**
1. Export a still at **1400 px wide** and **800 px wide** as WebP (Photoshop "Export As", or squoosh.app). Name them like `film-name-1400.webp` and `film-name-800.webp`.
2. Upload both to `assets/images/` (open the folder on GitHub → **Add file → Upload files**).
3. In `index.html`, copy one of the existing film cards (an `<article class="film-card">` block) and change:
   - `data-vimeo` — the full film's Vimeo ID (the number in its Vimeo URL)
   - `data-vimeo-hash` — only for unlisted videos: the code after the ID in the private link, otherwise leave empty
   - `data-preview-id` / `data-preview-hash` — the short loop that plays on hover (can be the same video)
   - the image file names, the title, client and director

**Show or hide a card** — add or remove the word `hidden` in its `<article …>` tag.

**Change the tagline** — edit the words in `<p class="hero-tagline">`. Each word is its own `<span>`; `data-from` sets the direction it flies in from (top, left, bottom, right).

**Change the showreel** — replace the Vimeo ID `985870393` in the hero `<iframe>`.

**Colors and fonts** — the variables at the top of `css/styles.css` (`--flour`, `--mallard`, `--honey` …).

**SEO** — the `<title>`, `description` and `og:` tags at the top of `index.html`. Once the site has its final domain, change `og:image` to the full address (for example `https://yourdomain.com/assets/images/og-image.jpg`) so link previews show the image.

## Previewing on your computer

Download the repo (**Code → Download ZIP**), unzip it, and open `index.html` in a browser. (The Vimeo videos need an internet connection.)

## Still to build

- The menu pages (Work, Directors, Clients, About, Contact) and the footer links currently go nowhere.
- Cards 3–12 are placeholders with made-up titles and are hidden until real films replace them.

## Keeping the repo light

- Videos live on Vimeo. Never upload video files here.
- Stills should be WebP and under about 300 KB each (the two sizes above usually come to ~130 KB per film).
- GitHub won't take a file over 25 MB through the browser, and the whole repo should stay under about 1 GB. Following the two rules above, that's thousands of films.

## Notes

- The fonts (ITC Garamond, Anzeigen Grotesk, Basis Grotesk Mono) are commercial. Make sure Backroads' licenses cover web use.
- Animations use GSAP from cdnjs. If that ever fails to load, the page still shows everything, just without the motion.
- Visitors who turn on "reduce motion" on their device skip the intro and animations.
