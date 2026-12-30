---
title: "Templates, daily notes and versions"
description: "Charta's templates in the welcome screen and in folders, the daily note, note version history and the Quick Look preview of Markdown files."
project: "charta"
order: 10
section: "Templates and versions"
---

Charta has two kinds of templates: those for a **new document**, in the welcome screen, and those of a **folder**, which are notes in the folder itself. Folders also have the daily note and note versions. At the end of the page, the Quick Look preview of Markdown files.

## Templates for a new document

Charta has ten ready-made templates, written in the app's language and with today's date: **Blank**, **Notes**, **Meeting**, **Journal** (with a word goal), **Project**, **Article** (with front matter and a `[TOC]` table of contents), **README**, **To-Do**, **Letter** and **Study**.

- **Mac**: the **Welcome to Charta** window has three tabs, **Recent**, **Templates** and **My Templates**. Click a template to open a new untitled document with that text. **File › New from Template…** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>N</kbd>) opens the welcome window on the templates tab.
- **iPhone and iPad**: on the launch screen, **New Document** opens a menu with **Blank Document**, the last four ready-made templates you used (at first **Notes**, **Meeting**, **Journal** and **To-Do**), the **My Templates** submenu, if you have any, and **All Templates…**. That last item opens the **Templates** gallery, with thumbnails of the ready-made ones and of yours: tap one to create the document.

### My templates

A template of your own is a plain Markdown file that stays where you saved it: Charta remembers it, without making copies.

- **Save as Template…** saves the open document's text to a new file and adds it to your templates. On the Mac it's in the **File** menu, on iPhone and iPad in the toolbar's **More** (…) menu; it's also in the command palette.
- **Mac**: in the **My Templates** tab, **Add Template…** adds Markdown files you already have. Right-click a template for **New Document**, **Show in Finder** and **Remove from List**.
- **iPhone and iPad**: at the end of the gallery, under **My Templates**, **Add…** picks files from the Files app. Press and hold one of your templates for **Remove from Templates**.

Removing a template from the list doesn't delete the file.

## Folder templates

In a folder opened as a project, templates are the notes in the `templates` subfolder (the name can be changed in the project settings, see below). **New Note from Template** lists them: on the Mac in the **File** menu and in the sidebar's **+** menu, on iPhone and iPad in the sidebar's **More** menu. In the command palette each template is a "New Note from "…"" item. If the folder has no templates, the menu says where to put them.

The new note is named "Untitled" and is created in the selected folder. These placeholders in the template's text are replaced:

| Placeholder | Becomes |
|---|---|
| `{{title}}` | the note's name |
| `{{date}}` | today's date, for example `2026-12-01` |
| `{{time}}` | the time, for example `14:30` |
| `{{date:dd/MM/yyyy}}`, `{{time:HH.mm}}` | the date or time in the format written after the colon |
| `{{cursor}}` | where the cursor goes; without it, the cursor goes to the end |

Case and spaces inside the braces don't matter; a placeholder Charta doesn't know stays as it is.

## Daily note

**Daily Note** (<kbd>⌘</kbd> <kbd>D</kbd>) opens today's note and creates it if it isn't there: at first it's `Diario/2026-12-01.md`, with any missing folders. On the Mac it's in the **File** menu and in the sidebar's **+** menu; on iPhone and iPad in the sidebar's **More** menu, and with a keyboard <kbd>⌘</kbd> <kbd>D</kbd> too. It's also in the command palette.

**Previous Day** and **Next Day** open (or create) the neighboring daily note: they start from the open daily note, otherwise from today. On the Mac they're always in the **File** menu; in the **+** menu and in the **More** menu on iPhone and iPad they appear when a daily note is open.

A new daily note has the full date as its heading, for example "Tuesday, December 1, 2026". If you chose a template in the project settings, it takes the template's text instead, with the placeholders replaced.

### Project settings

In **Project Settings…** (the project's context menu in the sidebar), the **Daily Note and Templates** section:

| Setting | Values | Default |
|---|---|---|
| Daily Notes Folder | a folder in the project, subfolders included (`Diario/2026`) | `Diario` |
| File Name | the date format, with day (`d`), month (`M`) and year (`y`) | `yyyy-MM-dd` |
| Daily Note Template | **None: the date as the heading** or a note from the folder's templates | None |
| Templates Folder | a folder in the project | `templates` |

Below, Charta shows the file name of today's note. A format without day, month or year isn't valid, and the default is used.

## Note versions

For notes in folders, Charta keeps copies of the text in its own space on the device, never in your folder. It makes a copy when you open a note, when you leave it and when you close it, and while you write at most one every ten minutes, only if the text changed. It keeps every copy from the last 24 hours, then one a day, for 90 days and at most 100 copies per note. If you rename or move a note, its copies follow it. Documents opened on their own don't have these versions.

**Note Versions…** opens the **Versions of "…"** window: on the Mac from the **File** menu, on iPhone and iPad from the **More** menu of the sidebar or of the editor, and from the command palette.

The list shows the copies starting from the latest, with date and time, how long ago, the size, and the lines added and removed compared with the previous copy (+ in green, − in red). Once you pick a copy:

- **Compare**: **With Current Text** or **With Previous Version**. Removed lines are red, added ones green, with three lines around them so you can tell where they are, and the count of lines added and removed.
- **Restore…**: after you confirm, the note's text becomes that of the copy. You can undo it like any other change, and the previous text stays among the versions.

In **Settings › General**, the **Versions** section has **Note Version History** (on at first), the **Space Used** by the copies, and **Delete All Versions…**, which deletes only the copies, not the notes, and can't be undone.

## Quick Look

Charta comes with a Quick Look preview for Markdown files, off at first. With **Settings › Preview › Formatted Preview in Quick Look** on, pressing Space in the Finder (Mac) and previews in the Files app (iPhone and iPad) show the document formatted, with the preview style and your custom CSS. Math and diagrams stay written as in the text, images don't appear, and files over 2 MB are shown as text. When it's off, Quick Look shows the plain text.

On the Mac, to use another app's Quick Look preview, turn off Charta in **System Settings › General › Login Items & Extensions › Quick Look**: turning off the option in Charta isn't enough, because Charta keeps answering with the plain text.
