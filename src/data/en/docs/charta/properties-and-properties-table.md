---
title: "Properties and the properties table"
description: "A note's front matter as fields to fill in Charta's sidebar, and a table with the properties of every note in the folder."
project: "charta"
order: 9
section: "Folders"
---

Properties are the entries of the front matter, the YAML block at the top of the note between two `---` lines (see [Supported Markdown](/en/projects/charta/docs/supported-markdown)). Since Charta 1.3 you can read and change them as fields, without touching the YAML, and compare them across every note in a folder.

## The Properties tab

**View › Show Properties** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>I</kbd>) opens the sidebar on the **Properties** tab, next to **Outline** and **Backlinks**. On iPad the tab is in the same sidebar; on iPhone **Properties** is in the **More** (…) menu and opens in a sheet. The command is also in the command palette.

Each front matter entry has a row with its name and a field suited to the value:

| Type | When | Field |
|---|---|---|
| Text | the usual case | text field |
| List | several values (`[a, b]` or `- a` lines), or the `aliases` key | comma-separated values |
| Tags | the `tags`, `tag` and `keywords` keys | comma-separated values |
| Number | a number | text field |
| Date | a `yyyy-mm-dd` date, with or without a time; when empty, the `date`, `data`, `created`, `updated`, `due` and `scadenza` keys | date picker |
| Checkbox | `true`, `false`, `yes` or `no` | checkbox (a switch on iPhone and iPad) |

```markdown
---
title: Winter Report
status: draft
due: 2026-12-20
pages: 4
reviewed: false
tags: [report, winter]
---
```

- Changing a field rewrites only that entry's lines: a list written as lines stays as lines, one between `[…]` stays that way. The change can be undone like any other.
- **Add Property** asks for a name (**New Property**) and adds the entry at the end of the front matter, or creates the front matter if the note has none.
- An entry's context menu has **Rename…** and **Delete**; on iPhone and iPad you can also delete by swiping the row.

## Properties table

In folders, **File › Properties Table…** (on the Mac also in the sidebar's **+** menu; on iPhone and iPad in the sidebar's **More** menu; and in the command palette) shows the properties of every note in the folder: on the Mac in a table, one row per note and one column per property; on iPhone and iPad in a list, with the properties under each note's name.

- The columns (the properties shown) are the most used ones, up to eight. With more than five notes, a property gets a column if it appears in at least two.
- **Search Values** keeps the notes that have the text in their name or in a value.
- **Only With** shows only the notes that have a given property (**All Notes** shows them all).
- **Sort** picks the property to sort by (**Sort By**, **Name** at first) and **Ascending**. Numbers and dates sort by value; notes without that value go last.
- Clicking (or tapping) a note's name opens it. On the Mac, below the table, you see how many notes are shown.

Charta reads the front matter from the start of each file (the first 16 KB), without opening the notes.
