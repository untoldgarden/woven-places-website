# Texts

Every text on the site lives here, one folder per language: `sv/` and `en/`. Both folders have the same files. Edit a file, save, and the site updates (`npm start` rebuilds as you save; Netlify rebuilds on push).

If a text is missing in `en/`, the Swedish one is shown instead and the build prints a warning.

## How a file looks

```md
---
title: Om Vävda rum
---

The page text, in Markdown. A blank line starts a new paragraph.
**bold**, _italic_, [a link](https://example.com).
```

The part between the `---` lines holds short fields (titles, labels). Everything below it is the page text. The first paragraph of a page text is shown larger, as the intro.

In the short fields, put quotes around a value that starts with `*`, `[`, `'` or `"`, or that contains `: ` (colon and space), e.g. `title: "*Berget*"`.

## The files

| File | Page | Notes |
|---|---|---|
| `home.md` | Start page | `title` and `title_italic` are the big heading over the video, `map_link` the link to the hosts page. |
| `about.md` | About | Text before the first `## ` heading is the intro. Each `## Heading` starts a section; sections called "Untold Garden" and "Ulrika Flink" get their photo. |
| `faq.md` | FAQ | Text before the first `## ` is the intro. Each `## ` heading is a question, the text under it the answer. |
| `hosts.md` | Hosts | The page intro. The list of hosts and events is data, in `src/data/hosts.json`. |
| `artists/<name>.md` | Each artist's page | `title` is written `Artist, _Work_, 2023`. `list_title` (optional) is a shorter title for the lists, `short` the text in the lists, `links` the links on the page. |
| `ui.md` | Everywhere | Small interface texts: menu, buttons, footer credit, dates, page names (`nav`). |
| `calendar.md` | /kalendarium | Not linked from the menu. |

To add an artist, the file is not enough: the images and URL are set in `src/data/artworks.js`.
