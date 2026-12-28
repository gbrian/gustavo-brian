# Gustavo Brian — personal profile site

A small, dependency-free static profile site for **Gustavo Brian**, creator of
[codx-junior](https://www.codx-junior.ai/). It promotes his profile, projects and
skills in English and Spanish, with his 25+ years in tech and codx-junior as
his AI alter ego. It also includes a print-ready full CV.

## Stack

- Hand-written HTML, CSS and a small progressive-enhancement JavaScript file.
- Self-hosted fonts: Instrument Serif and Manrope (SIL Open Font License).
- No frameworks, no build step, no external JavaScript or tracking. The visit
  counter is a small self-hosted service on the same server.
- Responsive, keyboard-accessible and reduced-motion aware.

## Files

```text
.
├── index.html                  # English home
├── es/index.html               # Spanish home
├── cv/index.html               # English CV
├── es/cv/index.html            # Spanish CV
├── assets/css/styles.css       # all styles
├── assets/css/llm.css          # styles for the LLM-friendly profile
├── assets/js/main.js           # header, mobile menu, reveal, CV print, marquee, share, visits
├── assets/fonts/               # self-hosted woff2 files
├── assets/img/                 # portrait, mark, social previews
├── assets/img/screens/         # project UI screenshots (WebP)
├── assets/img/logos/           # self-hosted technology logos (SVG)
├── assets/img/archive/         # images for the archive projects (WebP)
├── assets/img/retro/           # retro-project diagrams (SVG)
├── assets/img/flags/           # self-hosted country flags (PNG)
├── assets/img/stickers/        # Ghibli-style Gustavo stickers (transparent WebP)
├── assets/docs/                # downloadable archive PDFs
├── llm/index.html              # clean, no-JavaScript LLM-readable profile
├── llms.txt                    # llmstxt.org index for AI agents
├── llms-full.txt               # full plain-text/Markdown profile
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── ops/visit-counter/          # self-hosted visit counter service (not part of the static site)
├── preview/                    # QA screenshots (not deployed)
└── source/                     # original supplied portrait and sticker sheet (not deployed)
```

## Local preview

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080/>.

Other local routes:

- Spanish home: <http://localhost:8080/es/>
- English CV: <http://localhost:8080/cv/>
- Spanish CV: <http://localhost:8080/es/cv/>

## Pages and languages

- English home: <https://gustavo-brian.codx-junior.ai/>
- Spanish home: <https://gustavo-brian.codx-junior.ai/es/>
- English CV: <https://gustavo-brian.codx-junior.ai/cv/>
- Spanish CV: <https://gustavo-brian.codx-junior.ai/es/cv/>

Each page has a compact EN/ES switch in the header. The home pages also use a
real mobile menu below 960px. `hreflang` alternates and the sitemap cover all
four URLs. The Spanish social image is `assets/img/og-image-es.png`.

## SEO and social metadata

Every page has a unique title and description, a canonical URL, `robots` with
`max-image-preview:large`, and `hreflang` alternates where a translation exists.
All pages expose consistent Open Graph and Twitter card metadata, including
1200×630 preview images with dimensions, type and alt text. The CV titles are
language-specific — **CV (English)** and **CV (Español)** — so the two versions
do not compete with identical titles.

The home, CV and LLM pages carry shared `WebSite` / `ProfilePage` / `Person`
JSON-LD using one stable `#person` identity, with location, languages, skills,
GitHub/LinkedIn `sameAs` links and the codx-junior organization. `llm/` also
keeps its no-JavaScript profile. The sitemap `lastmod` dates are updated with
site changes.

The CV pages contain the full supplied CV and a **Print / Save as PDF** button.
The button opens the browser print dialog; `@media print` in `styles.css` hides
the site header, toolbar and footer, and lays the CV out for A4 with clean page
breaks. Both CVs currently print as four A4 pages. Open the browser print dialog
and choose “Save as PDF” to create a PDF.

## LLM-friendly profile

The site publishes a text-first version for language models and AI agents:

- **`/llm/`** — clean, semantic HTML with the profile, experience, skills,
  projects, education, certifications and contact facts. No JavaScript and no
  images; the only script tag is JSON-LD metadata.
- **`/llms.txt`** — a short `llmstxt.org`-style index with instructions for AI
  agents and links to the full profile and the visual site.
- **`/llms-full.txt`** — the complete profile in plain Markdown.

`robots.txt` points crawlers and agents at the canonical index with explicit
comments. Every page links to `/llms.txt` and `/llms-full.txt` with
`rel="alternate"`, and the footer exposes `/llm/` as “LLM version”. The profile
page carries `Person`/`ProfilePage` JSON-LD and is listed in `sitemap.xml`.

When profile facts change, update `llm/index.html`, `llms.txt` and
`llms-full.txt` together.

## Home page order

The homepages are ordered for a recruiter’s first pass:

1. **Hero** — positioning and the strongest proof of role.
2. **Profile at a glance** — experience, location, languages, career footprint, relocation offer and the CV.
3. **Technology wall** — coding breadth immediately after the profile.
4. **Connect** — contact, sharing and the visit counter, placed early so visitors do not have to scroll to the bottom for it.
5. **International** — nine countries, hybrid travel and EU relocation.
6. **Featured work** — codx-junior and the codx-junior 1.0 architecture.
7. **Skills & focus** — the quick keyword scan.
8. **Approach** — how I build and where the human stays in the loop.
9. **More work** — latest projects, selected screens and earlier work.
10. **From the archive** — older projects, 2015–2018.
11. **Retro projects** — the iAra home-automation platform.

The numbered eyebrows follow that order: 01 — Connect, 02 — Featured work,
03 — Skills & focus and 04 — How I build.

## Section stickers

Six Ghibli-style illustrations of Gustavo act as stickers near the sections
they match. On desktop most sit in the section's top-right padding; the
International sticker sits in the header gap between the heading and lede.
Below 960px they become a small right-aligned illustration above the heading.

- **Profile at a glance** — waving hello with a coffee
  (`assets/img/stickers/hello.webp`).
- **Technology wall** — the backpack full of laptops, blueprints and gears
  (`backpack.webp`), matching “What’s in my backpack”.
- **Featured work** — coding on a laptop next to the codx-junior robot
  (`build.webp`).
- **International** — suitcase and compass (`journey.webp`).
- **Retro projects** — drawing a system blueprint (`blueprints.webp`).
- **Connect** — paper plane and envelope (`connect.webp`).

The supplied sheet (`source/stickers/stickers-sheet.jpg`) had its magenta
background removed with a soft chroma-key edge, then was cut into six
transparent 560px-wide WebPs. Stickers are decorative, use descriptive alt text
in each language, lazy-load, and stop bobbing under `prefers-reduced-motion`.

## Social sharing

The early **Connect** section on both homepages has a **Share this profile** row with
LinkedIn, X, WhatsApp, Telegram, Email and Copy link actions. Each network link
points at the page's own language (`/` or `/es/`). The mobile **Share…** button
appears only when `navigator.share` is available. Copy link uses the Clipboard
API with a textarea fallback and briefly changes to “Link copied”. The network
links are plain anchors; the copy and native-share buttons are revealed by
JavaScript, so they never look interactive when scripts are off.

## International

The softly tinted **International** section sits after Connect and before
Featured work. It uses a compact two-block layout: a smaller slow-rotating
globe card with pinned country tags for the nine countries where Gustavo has
grown his career — Spain, France, Denmark, Sweden, Mexico, Cuba, Germany,
Poland and Italy — beside the hybrid-travel and relocation cards. The
**Where I’ll go next? / Anywhere in the EU.** pill sits below the globe. The
globe map is a recoloured CC0 `Simple world map.svg` by Tom-b from Wikimedia
Commons; the country flags are self-hosted 80px PNGs under
`assets/img/flags/` (sourced from flagcdn.com). The globe animation pauses for
`prefers-reduced-motion`.

The hero carries an **Open to relocate** badge that links to the International
section (Spanish: **Abierto a reubicarme**).

**Profile at a glance** repeats the mobility with a flag/name grid and a large
**Open to → Relocation** offer card (Spanish: **Abierto a → Reubicarme**). The
globe card also shows a **Where I’ll go next? / Anywhere in the EU.** pill
(Spanish: **¿Dónde iré después? / Cualquier país de la UE.**).

## From the archive

The softly tinted **From the archive** section sits after More work and before the Retro
projects section. It brings together four older projects:

- **LucyGrid** (2015) — office workstations turned into a .NET grid-computing
  engine. Uses the supplied LucyGrid graphic and links to the original
  SlideShare deck.
- **Project SIMON** (2018) — a machine-learning pricing strategy, explained
  through the SAIMON contest platform. Links to the original 11-slide pitch.
- **Gamification & Agile Scrum** (2018) — the Trello board turned into a game.
  Links to the original four-page LinkedIn article PDF.
- **A Personal Journey to ML** (PyData Mallorca) — business rules to ML, with
  the hotel-search scoring use case. Links to the original nine-slide talk.

The PDFs are hosted unchanged under `assets/docs/`:

- `project-saimon-pitch.pdf`
- `gamification-agile-scrum.pdf`
- `pydata-personal-journey-to-ml.pdf`

The card images are crops/recompositions of the supplied PDF slides and the
supplied LucyGrid image. No LucyGrid PDF was provided; that card links to the
live SlideShare deck instead.

## Retro projects

The light **Retro projects** section closes the page after the archive.
The first entry is the **iAra Smart Home Platform**: a Java/KNX
home-automation system with five modules — `iAraKNXServer`,
`iAraBeckhoffServer`, `iAraBus`, `iAraCloudServices` and `iAraCommon`.

The panel includes a custom architecture diagram
(`assets/img/retro/iaras-architecture.svg`), the module breakdown and the full
technology stack: Java, Apache Maven, Ant, KNX/Calimero 2.0, Beckhoff PLC,
Netty-Socket.IO, Socket.IO, Liferay Portlet SDK, Java Portlet API, custom XML
datapoint mappings and JSON (`org.json`, FastJson, Boon).

## More work

The `#more-work` section holds the old Work tail: **Latest projects**,
**Selected screens** and **Earlier work**. It sits after Approach and before
From the archive, so the featured codx-junior work and the keyword sections stay
above the fold in the first recruiter pass.

## Technology wall

The home pages include a five-row **technology marquee** directly after
Profile at a glance and before International:

- **Code** — languages, frameworks and API work.
- **Tooling** — UI libraries, docs, editors, test and automation tooling.
- **Run & ship** — cloud, operating systems, containers and networking.
- **Data + AI** — data platforms, model providers, agent frameworks and AI
  concepts.
- **Automate & lead** — industrial automation, protocols and delivery practices.

The 103 items were gathered from the supplied CV and LinkedIn profile, the
current site copy, the codx-junior 1.0 architecture, the archive PDFs and
current project manifests/READMEs. The logos live in `assets/img/logos/`; most
come from the Iconify SVG Logos, TheSVG and Tabler collections, with official
marks for KNX, Beckhoff and Liferay. Some concepts and brands without a
standalone mark (e.g. SQL, NoSQL, PLC, KVM, Agile, Scrum, DevOps, DataOps,
UML, JUNG, LonWorks, RAG, NLP, solution architecture and management practices)
use neutral Tabler line icons. Logos are trademarks of their respective owners.

Each row is duplicated for a seamless CSS loop, pauses on hover, has a
Pause/Play control for keyboard users, and becomes a static wrapped list under
`prefers-reduced-motion`.

## Live deployment

- Server: `gustavo-brian.codx-junior.ai` (ID 99, CJ11 / CX11-equivalent,
  Ubuntu 24.04, nginx static-website app)
- Public URL: <https://gustavo-brian.codx-junior.ai/>
- Document root: `/var/www/html`

To publish changes, stream the site files to the server's document root (rsync
is not installed on the node):

```bash
tar -czf - --exclude=./README.md --exclude=./preview --exclude=./source \
  --exclude=./applications --exclude=./.git --exclude=./.gitignore \
  --exclude=./ops . | ssh -i ~/.ssh/cjc-website_ed25519 -p 27229 \
  root@gustavo-brian.codx-junior.ai \
  'find /var/www/html -mindepth 1 -maxdepth 1 -exec rm -rf -- {} + && tar -xzf - -C /var/www/html/ && chown -R root:root /var/www/html && find /var/www/html -type d -exec chmod 755 {} + && find /var/www/html -type f -exec chmod 644 {} +'
```

SSH access is through the platform edge using the `cj.io/ssh-port` assigned to
the server. Keep the private key safe; it is not part of this repository.

## Visit counter

The **Connect** section of both home pages shows a retro six-digit **Visits**
counter. It is self-hosted and stores no IP addresses or personal data:

- `ops/visit-counter/visits.py` is a standard-library Python HTTP service bound
  to `127.0.0.1:8099`; its only state is `/var/lib/cj-visits/visits.json`.
- `GET /api/visits` returns `{"visits": N, "started": "..."}`; `POST` increments
  the count and returns the same shape.
- nginx proxies the exact `/api/visits` path to the service using
  `ops/visit-counter/nginx-cj-visits.conf`.
- `assets/js/main.js` POSTs once per browser session (tracked in
  `sessionStorage` under `gb-visit-counted`) and uses GET on later pages in the
  same session, so one visit is counted per session.

Install or refresh the service on the server as root:

```bash
tar -czf - -C ops visit-counter | ssh -i ~/.ssh/cjc-website_ed25519 -p 27229 \
  root@gustavo-brian.codx-junior.ai \
  'rm -rf /tmp/cj-visits-install && mkdir -p /tmp/cj-visits-install && tar -xzf - -C /tmp/cj-visits-install && bash /tmp/cj-visits-install/visit-counter/install.sh'
```

The installer writes the systemd unit and nginx snippet, adds the snippet
include to `/etc/nginx/sites-available/cj-static` once, reloads nginx and prints
the current count. The static deploy deliberately excludes `ops/`.

## Latest projects audit

The **Latest** section on the page is based on a review of `/shared` project
folders changed since 26 November 2026. It keeps only projects with a **public,
non-fork GitHub repository** under
[codx-junior](https://github.com/codx-junior) or
[gbrian](https://github.com/gbrian). Eight projects remain, classified and
ranked for visitor interest:

- **AI platforms & agents** — Infinity, codx-junior Cloud, codx-junior-web.
- **Security & developer tools** — Agent Canary, codx-junior DSH plugins,
  codx-finetuner.
- **Community & personal** — codx-help-wanted, We Are Open to Work.

`codx-junior` itself is featured separately above. The `codx-junior-cloud`
folder, `codx-cloud-engine` and `codx-cloud-engine-apps` are represented by the
codx-junior Cloud card; `codx-junior-web` has its own card. Excluded from the
public list: forks, worktrees, private work, internal infrastructure, demo
artifacts, empty scaffolds, and projects whose repositories are not public under
the two accounts above. Re-check the public repo lists and refresh this section
when project status, links or visibility change.

## Project card images

The eight Latest cards and the four Earlier work cards now have 1280×800 WebP
thumbnails.

- **README screenshots used**: Infinity (`docs/screenshots/council-record.png`),
  codx-junior Cloud (`media/screenshots/console-servers.png`), Agent Canary
  (`assets/readme-main-image.jpg`), Grafana Simple SQL Datasource
  (`overview.png`) and Grafana EChart Panel (`src/img/screen_shot1.png`).
- **Existing captures reused**: codx-junior-web, codx-help-wanted and We Are
  Open to Work. As of 27 December 2026 those three repositories are public but
  empty, with no README; their images come from the earlier Selected screens
  captures.
- **No usable README screenshot**: codx-junior DSH plugins (README text only),
  codx-finetuner (README title/description only), Travel-aipi (README badges
  and avatar only) and Thymeleaf Basic Preview (README logo only). Those four
  cards use custom branded covers in the site palette, not fabricated UI
  screenshots. Replace them when real screenshots become available.

The featured codx-junior project card keeps its logo and article layout; its
workspace and review screens appear in the Selected screens gallery.

## Content notes

- Profile, project and contact facts are taken from Gustavo Brian's public
  GitHub profile, the codx-junior repository and public posts, plus his own
  description of his 25+ years in tech and codx-junior as his AI alter ego.
- The hero portrait (`assets/img/gustavo-codx-junior.jpg`) is a 3:4 crop of the
  image supplied by Gustavo, composed to focus on the two figures. The original
  is preserved at `source/gustavo-codx-junior-original.jpg`.
- The section stickers are cut from the Ghibli-style sheet supplied by Gustavo;
  the untouched sheet is preserved at `source/stickers/stickers-sheet.jpg`.
- The CV content was supplied by Gustavo from his LinkedIn profile; the spoken
  language proficiencies (English professional, Spanish and Catalan native) and
  additional programming-language tags were added from his own profile and the
  site’s project evidence. The CV footer records the 27 December 2026 LinkedIn source and the 28 December 2026 wording update. The About section avoids a single-specialism framing and highlights adaptability, curiosity, performance, creativity and research-and-development (R&D) fit.
- Featured and secondary projects: codx-junior, Travel-aipi, Thymeleaf Basic
  Preview, Grafana Simple SQL Datasource and Grafana EChart Panel. Their
  descriptions and start years come from their public repositories.
- The **Selected screens** gallery uses real interfaces from codx-junior,
  Infinity, codx-junior-web, codx-junior Cloud, codx-help-wanted and We Are Open
  to Work. Images were cropped to 16:10 and saved as WebP under
  `assets/img/screens/`. Sources: the public codx-junior and Infinity project
  screenshot folders, a captured codx-cloud-engine console screenshot, and live
  captures of www.codx-junior.ai, the local codx-help-wanted site and the local
  We Are Open to Work site.
- The **codx-junior 1.0 preview** links to the public
  `codx-junior-1-0-0.codx-junior.ai/architecture/` site and shows only the two
  strongest concept views: the cockpit command center and the team portal home.
  Those images are live captures of the architecture mockup pages at 1600×1000,
  resized to 1280×800 WebP. The architecture site describes both interfaces as
  concept mockups proposed for the 1.0.0 review; the 1.0.0 workspace itself is
  in Sprints 1–2. The home page labels the preview “Coming soon”.
- Profile-level narrative (hero, Profile at a glance, CV tagline/About, LLM
  summary) is intentionally human-centred: curiosity, adaptability, creativity,
  productivity, problem-solving and R&D fit. Technology names stay in the
  technology wall, skills, projects and work experience.
- The contact path is LinkedIn; add an email address here when one is meant to
  be public.
- The requested hostname `gustavo-brian.codx-junor.ai` does not resolve because
  the parent domain `codx-junor.ai` is not registered (RDAP returns 404 and the
  `.ai` zone returns NXDOMAIN). The site therefore deploys on the
  platform-managed `codx-junior.ai` hostname. A custom route for the requested
  hostname is registered on the server and returns the site through the edge
  when tested directly; once `codx-junor.ai` is registered and
  `gustavo-brian` points at `135.181.0.35`, the requested URL will work.
