---
title: "Presentations"
description: "Present a Charta document as full-screen slides: how it's split into slides, how to start, and the keys to move around, on Mac, iPhone and iPad."
project: "charta"
order: 11
section: "Sharing"
---

Since Charta 1.3 any document can be shown as full-screen slides, without preparing a separate file: the slides come from the Markdown you've already written.

## Starting a presentation

- **Mac**: **View › Present** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>↩</kbd>) starts from the first slide; **View › Present from This Slide** (<kbd>⌥</kbd> <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>↩</kbd>) from the one where the cursor is.
- **iPhone and iPad**: in the toolbar's **More** (…) menu, **Present › From the Beginning** or **From This Slide**. On iPad with a keyboard the Mac shortcuts work too.
- Everywhere: **Present** and **Present from This Slide** in the command palette.

## How the document is split

- If the document has `---` dividers (at the top level, not inside a quote or a list), each divider starts a new slide.
- Without dividers, each level 1 or 2 heading (`#` and `##`) starts a slide.

```markdown
# Weather Station

November report

---

## Power

Fog cuts the panel's output in half.

---

## Next steps

- a second panel
- a heater for the rain gauge
```

The front matter doesn't go on the slides. Footnotes and the [bibliography](/en/projects/charta/docs/citations-and-bibliography) go on a last slide. Notes embedded with `![[note]]` appear inside the slide and don't create new ones, even if they contain `---`.

Slides use the preview style (**GitHub**, **Paper** or **Compact**) and your custom CSS, if you use one (see [Export and print](/en/projects/charta/docs/export-and-print)), with math, diagrams, images and highlighted code. A slide is 16:9 and scales up to fill the screen; on a portrait screen, like an iPhone held upright, it turns portrait. The slide number ("2 / 5") is at the bottom right.

## Moving between slides

| Keys or gesture | Effect |
|---|---|
| <kbd>→</kbd> <kbd>↓</kbd> <kbd>↩</kbd> <kbd>Space</kbd> | next slide |
| <kbd>←</kbd> <kbd>↑</kbd> <kbd>⌫</kbd> | previous slide |
| <kbd>↖</kbd> · <kbd>↘</kbd> | first and last slide |
| <kbd>⎋</kbd> | ends the presentation |
| click (Mac), tap or swipe (iPhone and iPad) | forward; on the left quarter of the screen, back |

On iPhone and iPad, **Done** at the top right ends the presentation. On the Mac the presentation opens in a full-screen window.
