# braden-luancing.github.io

Source for my personal site: games, software, music and a blog. It's live at **https://braden-luancing.github.io**.

The site is built with [Jekyll](https://jekyllrb.com/) through the `github-pages` gem and uses the [Minimal Mistakes](https://mmistakes.github.io/minimal-mistakes/) theme (`dirt` skin), loaded as a `remote_theme`. GitHub Pages hosts it.

---

## Requirements

- **Ruby 3.x** with a dev toolchain. On Windows, use [RubyInstaller](https://rubyinstaller.org/) **"with Devkit"** and let it run `ridk install` at the end.
- **Bundler**: `gem install bundler`
- **Git**

## Install

```sh
git clone https://github.com/Braden-Luancing/braden-luancing.github.io.git
cd braden-luancing.github.io
bundle install
```

The `Gemfile` already includes the Windows-only gems (`wdm`, `tzinfo-data`) and `webrick`, which `jekyll serve` needs on Ruby 3+.

## Run locally

```sh
bundle exec jekyll serve
```

Then open http://localhost:4000.

| Flag | What it does |
| --- | --- |
| `--drafts` | Also builds the files in `_drafts/`, using their last-modified date |
| `--livereload` | Refreshes the browser automatically when a file changes |
| `--future` | Shows posts dated in the future |

Notes:

- **`_config.yml` is not reloaded by `serve`.** Stop the server (Ctrl+C) and start it again after you edit it.
- The theme is downloaded on every build (`remote_theme`), so you need to be online.
- The output goes to `_site/`, which is gitignored. Never edit files there.
- To do a one-off build without a server, run `bundle exec jekyll build`.

## Deploy

Push to `main`. GitHub Pages rebuilds and publishes the site automatically, which usually takes a minute or two. You can watch the build under the repo's **Actions** tab, and the source branch is set in **Settings → Pages**.

GitHub Pages builds in safe mode, so only the plugins in `_config.yml`'s `whitelist` are available. Custom plugins in `_plugins/` won't run there.

## Updating dependencies

```sh
bundle update github-pages   # just the GitHub Pages bundle (Jekyll and its plugins)
bundle update                # everything
```

Run the site locally to check it still works, then commit `Gemfile.lock`. The `github-pages` gem pins the same Jekyll and plugin versions that GitHub uses in production, so keeping it current keeps local builds matching the live site.

**Theme:** `remote_theme: "mmistakes/minimal-mistakes"` always pulls the latest theme release. If an update ever breaks something, pin a version in `_config.yml`, for example `remote_theme: "mmistakes/minimal-mistakes@4.27.3"`. Check that `_layouts/single.html` (a local override of the theme's layout) still lines up with the theme's own copy after major theme updates.

---

## Repository layout

| Path | What's there |
| --- | --- |
| `_config.yml` | Site-wide settings: title, author sidebar, footer links, skin, collections, front matter defaults |
| `index.html` | Home page: hero banner, intro blurb, featured projects, latest post |
| `_pages/` | Standalone pages: About, Projects, Music, Blog |
| `_posts/` | Published blog posts |
| `_drafts/` | Unpublished posts |
| `_projects/` | One file per code/game project (the `projects` collection) |
| `_music/` | One file per band or musical project (the `music` collection) |
| `_data/navigation.yml` | Links in the top navigation bar |
| `_data/project_types.yml` | Project categories: filter buttons and card labels |
| `_data/project_statuses.yml` | Project statuses: badge text, icon and color |
| `_data/releases.yml` | Every music release (singles, EPs, albums) |
| `_includes/` | Custom snippets: project/music cards, release list, Bandcamp player, etc. |
| `_templates/` | Starter files to copy for new projects, releases and writeups (not built into the site) |
| `_layouts/single.html` | Override of the theme's `single` layout. Adds the release box, band logo and music footer |
| `assets/css/main.scss` | Custom styles on top of the theme |
| `assets/js/project-filter.js` | Category filter on the Projects page |
| `assets/images/` | Images, grouped by section (see [Images](#images)) |

---

## Adding and editing content

All content is Markdown with YAML front matter (the block between the `---` lines). Most layout settings come from `defaults` in `_config.yml`, so the front matter only needs the fields below.

### Blog posts

Create `_posts/YYYY-MM-DD-some-title.md`:

```yaml
---
title: "Some Title"
date: 2026-12-14
# optional:
# tags: [gamedev, music]
# categories: [devlog]
# header:
#   teaser: /assets/images/...
---

Post text goes here. The first paragraph becomes the excerpt shown in lists.
```

Posts automatically show up on the **Blog** page (paginated, 5 per page), and the newest one shows on the Home page.

### Drafts

Put work-in-progress posts in `_drafts/some-title.md`, with **no date in the filename**. They aren't published. Preview them with `bundle exec jekyll serve --drafts`.

To publish a draft, move it to `_posts/` and add the date prefix, for example `_drafts/writhe.md` becomes `_posts/2026-12-20-writhe.md`.

### Code and game projects

Copy `_templates/project.md` to `_projects/<slug>.md` and fill it in. It starts with `published: false`; remove that line to publish. The page will be served at `/projects/<slug>/`. See `_projects/bingus-the-timelord.md` (game) and `_projects/multimiditoguitarpro.md` (software) for examples.

```yaml
---
title: "My Game"
date: 2026-12-05            # controls sort order (newest first)
featured: true              # also show under "Project Highlights" on the Home page
project_type: [game]        # one or more values from _data/project_types.yml
status: in-development      # badge: in-development, complete or on-hold; leave out for none
excerpt: "One or two sentences shown on the project card."
header:
  teaser: /assets/images/projects/my-game/cover.jpg         # card image
  overlay_image: /assets/images/projects/my-game/banner.jpg # optional hero banner
  overlay_filter: 0.4                                       # darkens the banner (0–1)
  actions:                                                  # buttons in the banner
    - label: "Play on itch.io"
      url: "https://bordinpls.itch.io/"
gallery:                    # optional screenshots
  - url: /assets/images/projects/my-game/shot-1.png
    image_path: /assets/images/projects/my-game/shot-1.png
    alt: "Screenshot description"
---

Write about the project here.

{% include gallery caption="Click an image to enlarge." %}
```

- `header.actions` buttons only appear when the page also has an `overlay_image`. Without a banner, put a link in the body instead: `[View on GitHub](https://github.com/...){: .btn .btn--primary}`
- Put the project's images in `assets/images/projects/<slug>/`.

**To add a new project category**, such as "Art", add an entry to `_data/project_types.yml`:

```yaml
- value: art          # what goes in project_type
  label: "Art"        # filter button text
  singular: "Art"     # label on each card
```

The Projects page filter button and the card labels pick it up automatically.

**Project status:** `status` shows a badge on the project's card (Projects and Home pages) and at the top of its page. To add or rename a status, edit `_data/project_statuses.yml`.

### Music projects (bands)

Create `_music/<slug>.md`. The page will be served at `/music/<slug>/`. See `_music/void-deliverance.md` for a working example.

```yaml
---
title: "Band Name"
order: 2                    # position on the Music page (lowest first)
excerpt: "Short description shown on the Music card."
role: "Guitar, writing"     # shown as a label on the card
logo: assets/images/music/band-logo.png  # card image and top of the band page
# logo_alt: "Band Name logo"             # optional; defaults to "<title> logo"
header:
  teaser: /assets/images/music/band-emblem.png  # social previews; card image if no logo
links:                      # buttons under the bio; entries with an empty url are hidden
  - label: "Bandcamp"
    icon: "fab fa-bandcamp"
    url: "https://..."
  - label: "Spotify"
    icon: "fab fa-spotify"
    url: "https://..."
---

The band's bio goes here.
```

The link buttons and a **Releases** list (every release in `_data/releases.yml` whose `project` matches this file) are added automatically at the bottom of the page.

### Music releases

Releases aren't individual pages. Each one is an entry in **`_data/releases.yml`** (paste in `_templates/release.yml` to start a new one):

```yaml
- id: vd-writhe                 # unique key
  project: void-deliverance     # filename in _music/ without .md
  title: "Writhe"
  date: 2025-08-29
  type: single                  # single | ep | album
  bandcamp:
    kind: track                 # track | album
    id: 1523968817
    url: "https://voiddeliverance.bandcamp.com/track/writhe"
  spotify: ""                   # optional link; leave empty to hide the button
  # embed: '<iframe ...>'       # optional raw embed HTML, used instead of the Bandcamp player
```

**Finding the Bandcamp `kind` and `id`:** on the release's Bandcamp page, click **Share / Embed → Embed this track/album** and look at the `src` of the generated code. In `.../EmbeddedPlayer/track=1523968817/...`, the kind is `track` and the id is `1523968817`. Albums get a taller player that includes the tracklist.

Releases appear newest first in two places: under **Latest Releases** on `/music/` (the 5 newest) and on their band's page (all of them).

### Release writeups

A writeup is a normal blog post (or draft) with a `release:` field:

```yaml
---
title: "Writhe"
release: vd-writhe     # an id from _data/releases.yml
---
```

The post gets a box at the top with the release info, the player and the streaming links, and the release in the music lists gets a **"Read the writeup →"** button. To start one, copy `_templates/release-writeup.md` to `_drafts/<title>.md`.

### Pages and navigation

- **Top navigation:** `_data/navigation.yml`
- **New page:** add `_pages/<name>.md` with a `title` and `permalink: /<name>/`, then add it to the navigation if you want it in the menu.
- **About page** (`_pages/about.md`): each section is a list in the front matter (`intro`, `games`, `music`), rendered with `{% include feature_row id="..." type="left|right" %}`. Each entry takes `image_path`, `alt`, `title`, `excerpt`, and optionally `url` / `btn_label` / `btn_class`.
- **Home page** (`index.html`): the banner image (`header.image`), tagline (`excerpt`) and intro blurb (`intro`) are set in its front matter.

### Site-wide settings

These live in `_config.yml`. Restart `serve` after editing it.

- `title`, `subtitle`, `description`: site name and tagline
- `minimal_mistakes_skin`: color scheme
- `author`: sidebar name, avatar, location and profile links
- `footer.links`: footer icons
- `paginate`: posts per Blog page
- `og_image` / `teaser`: default images for link previews and cards

Icons use [Font Awesome](https://fontawesome.com/search?ic=free) classes, such as `fab fa-github` and `fas fa-link`.

### Styling

- `assets/css/main.scss`: custom CSS. It imports the theme first, so rules added here override it.
- `_includes/head/custom.html`: extra `<head>` tags. The Google Fonts (Cinzel, Marcellus) are loaded here, and favicons would go here too.

### Images

Keep images in `assets/images/`, grouped by where they're used:

| Folder | For |
| --- | --- |
| `assets/images/` (root) | Site-wide images: avatar (`bordin.jpg`) and home banner |
| `assets/images/about/` | About page images |
| `assets/images/games/` | Game screenshots used on the About page |
| `assets/images/music/` | Band logos and emblems |
| `assets/images/highlights/` | Home page highlight images |
| `assets/images/projects/<slug>/` | A project's teaser, banner and gallery |

In front matter, write image paths starting with `/assets/...`. Keep files reasonably small (resize to ~1600px wide max) because everything is served as-is.

**To put an image in the middle of a writeup**, add this on its own line, with a blank line above and below:

```liquid
{% include image.html src="games/planetarium-panic_title.PNG" alt="Title screen" caption="The title screen" size="medium" %}
```

- `src`: path inside `assets/images/`. Upper/lower case must match the filename exactly (`.PNG` is not `.png`): a mismatch works on Windows but breaks on the live site.
- `alt`: short description for screen readers.
- `caption`: optional text under the image. Markdown works. If it contains double quotes, wrap the whole caption in single quotes.
- `size`: optional, `small` (half width) or `medium` (three quarters). Leave it out for up to full text width. Phones always get full width.

Clicking the image enlarges it. Keep images below the first paragraph, since that paragraph becomes the excerpt.

---

## Useful references

- [Minimal Mistakes docs](https://mmistakes.github.io/minimal-mistakes/docs/quick-start-guide/): [configuration](https://mmistakes.github.io/minimal-mistakes/docs/configuration/), [layouts](https://mmistakes.github.io/minimal-mistakes/docs/layouts/), [helpers](https://mmistakes.github.io/minimal-mistakes/docs/helpers/) (`feature_row`, `gallery`, etc.) and [utility classes](https://mmistakes.github.io/minimal-mistakes/docs/utility-classes/) (buttons, alignment)
- [Jekyll docs](https://jekyllrb.com/docs/): [front matter](https://jekyllrb.com/docs/front-matter/), [collections](https://jekyllrb.com/docs/collections/), [data files](https://jekyllrb.com/docs/datafiles/)
- [GitHub Pages + Jekyll](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll)

## License

See [LICENSE](LICENSE).
