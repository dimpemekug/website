---
title: "Reading"
description: "Reading with Lectio: formats, text, contents, bookmarks, notes and links, highlights in the clippings file, status bar, time left, and night mode."
project: "lectio"
order: 4
section: "Features"
---

## Formats

- **EPUB, MOBI, FB2, and TXT** are laid out for the screen with the text settings.
- **PDF**: each page is cropped to its content and fitted to the screen width. A page that is too tall is shown in pieces that overlap a little, and the page keys move from one piece to the next. PDFs have no **Text** menu.

DRM-protected books and Kindle formats (AZW, KFX) do not open.

## Turning pages

- **Next page**: the page forward keys on either side, **down**, or the **centre** of the 5-way.
- **Previous page**: the page back keys or **up**.
- **Left** and **right** go to the start of the previous or next chapter, following the contents when the book has them. In Settings › **5-way left/right** you can turn them into page keys.
- **Back** closes the book and returns to where you opened it; **Home** goes to Home.

Your place is saved every 10 pages or every minute, and always when you close the book, before the sleep screen, and before USB mode. It stays right even if you change the font or margins.

Lectio keeps the previous and next pages ready, so turning is quick both ways. Every 6 pages (the default) it fully refreshes the screen to clear e-ink ghosting; change this in Settings › **Full refresh**.

## The book menu

**Menu** while reading opens the menu, titled with the book's name:

| Entry | What it does |
|---|---|
| **Contents** | the book's contents, with the current entry already chosen (only if the book has contents) |
| **Go to %** | picks a percentage: left and right change it by 1, up and down by 10 |
| **Add bookmark** / **Remove bookmark** | a folded corner at the top right marks the page; up to 40 bookmarks per book |
| **Bookmarks** | the list of bookmarks, with their percentage (only if there are any) |
| **Time left** | the time to finish the chapter and the book, and your measured speed in seconds per page |
| **Text** | the text settings (not for PDFs) |
| **Night mode** | white text on black, on or off |
| **Status bar** | on or off |
| **Notes and links** | the internal links on the page (only if the page has any) |
| **Highlight** | chooses a passage to highlight |
| **Highlights** | the passages highlighted in the book (only if there are any) |
| **Screenshot** | saves the page, without the menu, as a PNG in `screenshots/` |
| **Back to books** | closes the book |

## Text

**Menu › Text** changes how the text looks. The same entries are also in Settings.

| Entry | Values | Default |
|---|---|---|
| **Font size** | 16, 18, 20, 22, 24, 28, 32 px | 22 px |
| **Typeface** | Book's own, Serif, Sans serif | Book's own |
| **Alignment** | Book's own, Justified, Left | Book's own |
| **Book's own style** | on, off (use or ignore the book's CSS) | on |
| **Margins** | Narrow, Standard, Broad | Standard |
| **Line spacing** | Original, Wide, Extra wide | Original |

After every change Lectio lays the book out again and returns to the same place.

## Navigation

- **Contents**: entries are indented by level; centre goes to the chosen entry.
- **Go to %**: goes to the chosen percentage of the book.
- **Bookmarks**: centre on a bookmark takes you to that page. As on a Kindle, each bookmark also goes into the clippings file ("Your Bookmark at 34%", in Italian "Il tuo segnalibro al 34%"); removing it leaves its entry.

Bookmarks made with Amazon's software, which sit in the clippings file as "Your Bookmark on Location 3120" (on an Italian Kindle "Segnalibro Pos. 3120"), can be brought into Lectio from a computer with the repository's `scripts/kindle_bookmarks.py`: it reads the text at that location in the book's MOBI, finds the same words in its EPUB, and adds a bookmark there ("Kindle, pos. 3120"). Without `--write` it only shows what it would do; run again, it adds nothing twice.

## Notes and links

**Menu › Notes and links** highlights the internal links on the page one at a time, such as a footnote or a contents entry inside the book. The 5-way chooses, **OK** (the centre) follows the link, **Back** closes. Links to the web are ignored.

After following a link, **Back** takes you to the page you came from instead of closing the book.

## Highlights

**Menu › Highlight** chooses a passage on the page, word by word:

1. left and right (or the page keys) move from word to word, up and down change line; press **OK** on the first word;
2. then move to the last word and press **OK** to highlight.

The passage stays on the page with a light gray background, and is found again even after a change of font or margins. It is also added to the end of the clippings file, in the Kindle's own format (title and author, percentage and date, the text), so you can read it from your computer. With Lectio in English the file is **`documents/My Clippings.txt`**; in Italian it is **`documents/I miei ritagli.txt`**, the file an Italian Kindle keeps, written the same way ("La tua evidenziazione al 34% | Aggiunto il …"), so new passages join the ones made before Lectio. Up to 64 highlights per book.

**Menu › Highlights** lists the passages with their percentage: for each one you can choose **Go to** or **Remove highlight**. As on a Kindle, removing a highlight does not delete it from the clippings file.

## Status bar

At the bottom of the page, when the **Status bar** is on:

- on the left, the chapter title (from the contents) or the book title;
- on the right, the **time left** in the chapter, the **page out of the total**, and the **percentage**.

The pages of the whole book are counted one chapter at a time while you read, when the keys pause for a moment, and are saved for next time; until counting is done the bar shows only the percentage. The time left is based on your speed: Lectio measures how long you stay on a page, leaving out quick flicks under 3 seconds and pauses over 5 minutes. The estimate starts at one minute per page and adapts as you read. Turn the time left in the bar off in Settings › **Time left**.

## Night mode

**Menu › Night mode** inverts the page: white text on a black background. On e-ink, light strokes on black look thin and gray, so Lectio makes the text one pixel wider and brightens the mid tones; it also fully refreshes the screen on every page for a clean black.

The reader's keys are listed in [Keys](/en/projects/lectio/docs/keys/).
