# Site context for project repositories

A brief on Daniel Stacy's personal website, for use when writing the `CLAUDE.md` of a new project repository. Copy the relevant sections into the new file, or reference this file from it. The site's source is at `https://github.com/danielStacy/danielStacy.github.io`, and its own `CLAUDE.md` is the authority if the two disagree.

## The site

- **What it is:** a personal site with a resume, a portfolio of projects, and articles written from those projects. Live at `https://danielstacy.github.io/`.
- **Who it's for:** recruiters, especially in the Australian public sector, and peers on LinkedIn. They should be able to read the work, trust the expertise behind it, and hire Daniel.
- **Who Daniel is:** a graduate analyst with degrees in mathematics and statistics, and computer science (Murdoch University). He is looking for a graduate analyst role, ideally in the public sector.
- **Built with:** Astro (static output), TypeScript, plain CSS, pnpm, and GitHub Pages deployed by GitHub Actions.
- **Tone:** modern editorial and minimal, like The New York Times. Serious and careful, with a little playfulness.

Projects are done in their own repositories. The site only takes their finished outputs.

## What a project gives the site

A finished project can produce any of these:

1. **An entry on the Projects page** (always).
2. **One or two articles.** Some topics get both a non-technical version and a technical one.
3. **Files:** chart images, a PDF report or slides, and small JSON or CSV files. Interactive charts are a maybe-later feature, so don't plan on them without asking.

Raw data, notebooks and the analysis code stay in the project repository. That repository is public and linked from the site, so it is part of the portfolio too.

### Projects page entry

Each project is one object in `src/pages/projects.astro`:

| Field     | Notes                                                                                                                           |
| --------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `kind`    | One word shown as the kicker, for example `Analysis`                                                                            |
| `title`   | Sentence case, plain and descriptive                                                                                            |
| `summary` | Two or three sentences: what was asked, the method and data, and the main finding, worded as an association unless it is causal |
| `year`    | The year the work was finished                                                                                                  |
| `tools`   | The main tools, for example `['Python', 'pandas', 'Tableau']`                                                                   |
| `article` | Optional: the folder name of the article written from the project                                                               |
| `links`   | The code repository, plus any files. Links to files give their type and size: `Report (PDF, 640 KB)`                            |
| `data`    | The data sources, each linked                                                                                                   |

### Articles

- Each article is a folder: `src/content/articles/<slug>/index.md`, with its images beside it. The slug becomes the URL `/articles/<slug>/`, so choose it carefully. It can't change after publishing.
- Markdown by default. Use MDX only for an article that needs interactive pieces.
- Required frontmatter: `title`, `description` (one or two sentences), `pubDate` (`YYYY-MM-DD`), `tags`, `cover` and `coverAlt`.
- Tags come from a fixed list in `src/content/tags.ts`. A new topic tag has to be added there first, with a lowercase, hyphenated key and a sentence-case label.
- Cover: PNG for charts, JPEG for photos. It must be 16:9, at least 1600 × 900, with metadata stripped. Link previews crop it to 1200 × 630 from the centre.
- Supported Markdown: `##` and lower headings, images, GitHub tables (right-align number columns), and footnotes.
- Keep articles short and clear. The site publishes about monthly.

### Charts and figures

- Charts are exported as images (PNG) and resized and compressed by the site at build time.
- Alt text gives the chart's takeaway, not just its type.
- The site's colours:

  | Token               | Use                                             | Light     | Dark      |
  | ------------------- | ----------------------------------------------- | --------- | --------- |
  | `--ink`             | Text, axes, main data                           | `#121212` | `#faf9f6` |
  | `--paper`           | Background                                      | `#faf9f6` | `#121212` |
  | `--muted`           | Secondary text, labels, context data            | `#5c5c5c` | `#a3a19c` |
  | `--rule`            | Gridlines and thin dividers                     | `#d6d3cc` | `#3a3936` |
  | `--accent`          | Ink blue: links only, not chart data            | `#1d4e89` | `#8db4e2` |
  | `--chart-highlight` | Ochre: the one series or value a chart is about | `#9a5a12` | `#e0a75e` |

- Mostly greys, with ochre for the point of the chart. Don't use ink blue in charts.
- Text and meaningful marks must meet WCAG AA contrast against the paper: 4.5:1 for text, 3:1 for marks.
- Fonts: IBM Plex Sans for chart labels and numbers, Libre Caslon Text for any chart title.
- **Not yet decided:** how static chart images should look in dark mode. Ask before settling on an approach.

### PDF reports and slides

- They go in the site's `public/reports/` folder, with descriptive lowercase, hyphenated names, for example `covid-mortality-analysis.pdf`.
- Export them as tagged (accessible) PDFs with the Title metadata set.
- Check them before publishing. Leftover placeholders, wording that claims cause from correlation, and numbers that differ between the report and the slides are the usual problems.

## Writing standards

- Use Australian English (`en-AU`) everywhere: code comments, docs, commit messages and site copy. Follow the Australian Government Style Manual, for example an unspaced en dash for year ranges (2022–2024).
- Use sentence-case headings.
- State what the data can and cannot support. Report associations as associations, give the uncertainty, and name the limitations.
- Cite every data source with its retrieval date.
- Short and clear beats long and complete.

## How Daniel works

Carry these into every project's `CLAUDE.md`:

- **Teaching mode.** Daniel is using these projects to learn professional tools and practice. When something new comes up, explain it in a short paragraph with an example. He will say per task whether he wants "explain as you go" or "do it, then summarise".
- **Ask before architectural decisions.** Give 2 or 3 options with trade-offs and a recommendation, then wait.
- **Plan first** before any change that touches several files.
- **Push back** on over-engineering, poor naming and skipped tests. Keep projects small and polished.
- **Ask first** before adding or upgrading dependencies, deleting files, or changing config files.
- **Git:**
  - Use feature branches and pull requests, with `main` always working. Branches are named `feat/...`, `fix/...`, `docs/...` and `chore/...`.
  - Use small commits with Conventional Commits messages (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`, `ci:`).
  - Never commit or push unless asked. Suggest a branch name and a commit message instead.
- **Documentation:**
  - Keep a current `README.md` covering what the project is, how to run it, and where the data comes from.
  - Record architectural decisions in `docs/decisions.md`, newest first, giving the decision, why and the trade-offs.
  - Comment the why, not the what.
- **Data stack:** Python with pandas, Parquet for stored data, and Tableau or Power BI for visualisation. R is fine where it fits. Daniel works in VS Code on Debian Linux, so prefer portable commands.
- **Privacy:** repositories are public. Never commit phone numbers, addresses, referee details, credentials or personal data in datasets.
