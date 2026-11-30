---
title: 'Building this website'
description: 'Building my own website: the decisions behind a small, careful portfolio website.'
pubDate: 2026-11-27
tags: ['technical', 'webdev']
cover: './cover.png'
coverAlt: 'This website in both desktop and mobile view'
---

I needed a portfolio to show my skills and write about technical and data analysis projects. I wanted it to live somewhere I control, so I built my own website from the ground up. The goal was a small but well-polished site, and to learn professional tooling along the way.

## Choosing the tools

The design vision was a polished yet minimal look, loosely modelled on a newspaper broadsheet. The tools I chose reflect that:

- [Astro](https://astro.build/), which builds a static site and sends readers very little JavaScript, suiting a site that's mostly for reading.
- Plain CSS with design tokens, rather than a framework, to learn the standard properly and keep things minimal.
- Self-hosted open-source fonts[^fonts] so there are no requests to third parties, in keeping with a site that doesn't track its readers.

## Accessibility as a requirement

Building a website comes with the responsibility to make it accessible. I chose [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/) as the target. Some concrete examples of this process:

- Contrast ratios checked for every colour, in both light and dark themes.
- A skip link and a visible focus outline for people who navigate by keyboard.
- The current page announced in the navigation for those who rely on screen readers.
- Tables that scroll on phones, yet stay usable from a keyboard.
- A dark mode that follows the system setting, with a toggle whose animation is switched off for people who prefer reduced motion.

![The site's design in light and dark themes, side by side: the masthead, navigation, an article heading, a paragraph with a link, and swatches of each colour, on grained paper.](./colour-contrast-mockup.png)

| Colour     | Used for                           |                                                                            Light |  Ratio |                                                                             Dark |  Ratio | AA needs | Compliant? |
| ---------- | ---------------------------------- | -------------------------------------------------------------------------------: | -----: | -------------------------------------------------------------------------------: | -----: | -------: | ---------: |
| Paper      | Background                         | <span class="swatch" style="--swatch: #faf9f6" aria-hidden="true"></span>#faf9f6 |      — | <span class="swatch" style="--swatch: #121212" aria-hidden="true"></span>#121212 |      — |        — |        Yes |
| Ink        | Body text, headings, focus outline | <span class="swatch" style="--swatch: #121212" aria-hidden="true"></span>#121212 | 17.7:1 | <span class="swatch" style="--swatch: #faf9f6" aria-hidden="true"></span>#faf9f6 | 17.7:1 |    4.5:1 |        Yes |
| Muted grey | Dates, intros, the tagline         | <span class="swatch" style="--swatch: #5c5c5c" aria-hidden="true"></span>#5c5c5c |  6.3:1 | <span class="swatch" style="--swatch: #a3a19c" aria-hidden="true"></span>#a3a19c |  7.2:1 |    4.5:1 |        Yes |
| Ink blue   | Links and tags                     | <span class="swatch" style="--swatch: #1d4e89" aria-hidden="true"></span>#1d4e89 |  7.9:1 | <span class="swatch" style="--swatch: #8db4e2" aria-hidden="true"></span>#8db4e2 |  8.7:1 |    4.5:1 |        Yes |
| Ochre      | Chart highlights                   | <span class="swatch" style="--swatch: #9a5a12" aria-hidden="true"></span>#9a5a12 |  5.1:1 | <span class="swatch" style="--swatch: #e0a75e" aria-hidden="true"></span>#e0a75e |  8.7:1 |      3:1 |        Yes |

## Working like an engineering team of one

I worked the way a professional team would, with Git for version control and [continuous integration (CI)](https://www.cisco.com/site/us/en/learn/topics/computing/what-is-ci-cd.html) checking every change:

- Feature branches and pull requests, even though I work alone, with the `main` branch protected so it's always deployable.
- Automated checks on every change (linting, formatting, type checks and the build), with automatic deployment to GitHub Pages.
- Small commits with Conventional Commits messages.
- A decision log recording why, not just what, and the associated trade-offs for each decision.

I also used an AI coding assistant, Claude Code, under my direction: for planning, explaining tools, reviewing, and making changes. Every decision stayed mine, including the design choices and the approval of each commit.

## What went wrong, and what I learned

Git, mostly. My university workflow was code, commit, push, repeat. Here, with several branches open at once, each squash-merge left the other branches out of date, and every rebase stopped on a conflict in the decision log, since each branch added an entry to its top. The lesson: merge one branch at a time and rebase the next straight away.

## Where it goes from here

The experience of building this site exposed me to professional workflows: planning before building, documenting decisions, and running automated checks to catch mistakes before deployment. The site is deliberately small, and the next step is filling it with what it was built for: articles analysing public Australian datasets, as well as some of my other tech projects.

[^fonts]:
    Open fonts for this website:
    [Libre Caslon Text](https://fonts.google.com/specimen/Libre+Caslon+Text)
    [IBM Plex Sans](https://www.ibm.com/plex/)
    [Playfair Display](https://fonts.google.com/specimen/Playfair+Display)
