---
title: "Formatting, tables and writing"
description: "The Format and Insert menus, tables, find and replace, pasted text, the word goal, Focus Mode and Typewriter Mode."
project: "charta"
order: 4
section: "Writing"
---

Every command writes Markdown into the text: you can always see and fix the marks in the code editor, or with the cursor on them in WYSIWYG.

## Format

On the Mac in the **Format** menu of the menu bar and of the window's toolbar; on iPhone and iPad in the toolbar's **Format** menu and in the [bar above the keyboard](/en/projects/charta/docs/iphone-and-ipad).

- **Bold**, **Italic**, **Strikethrough**, **Code**, **Highlight**: with a selection they add or remove the marks around it; without one they apply to the word under the cursor, or leave empty marks with the cursor in between.
- **Heading**: from **Body Text** to **Heading 6**, on the selected lines.
- **Bulleted List**, **Numbered List**, **Checklist**, **Quote**: add or remove the mark at the start of each selected line.
- **Increase Indent** and **Decrease Indent** (<kbd>⌘</kbd> <kbd>]</kbd> and <kbd>⌘</kbd> <kbd>[</kbd>): indent list items.

Shortcuts are listed in [Keyboard shortcuts](/en/projects/charta/docs/keyboard-shortcuts). The same heading and list menu also opens from the block type on the left of the status bar.

## Insert

On the Mac in the **Insert** menu (and in the toolbar's **Format** menu); on iPhone and iPad in the **Format** menu and in the **+** button above the keyboard:

- **Link**: `[text](url)`. If you selected an address, it becomes the destination and the cursor moves to the text.
- **Link to a Note**: `[[…]]`, with suggestions from the folder's notes.
- **Image**: `![description](…)`.
- **Table**: three columns and two rows, with the first header selected.
- **Code Block**, **Formula**, **Mermaid Diagram**: around the selected lines, or empty at the cursor.
- **Footnote**: the `[^n]` reference at the cursor and the note at the end of the document, with the cursor in the note.
- **Divider**: a `---` line.

## The right-click menu

Right-clicking in the text (on iPhone and iPad, the menu that appears when you tap or select text) shows Charta's commands for what's under the cursor first, then the system's:

- **on a `[[note]]` link**: **Open "…"**, **Backlinks** and **Rename Note…** (in folders), on the Mac and iPad **Open in a Separate Window**; if the note doesn't exist, **Create Note "…"**. Then **Copy Link** and **Remove Link**;
- **on a link**: **Open Link** (or **Go to Heading** for an internal link), **Copy Address**, **Edit Link…**, which selects the address, and **Remove Link**, which keeps the text;
- **with text selected**, in a folder: **New Note from Selection** moves the text into a new note next to this one and leaves the link in its place; **Link to a Note…** turns the selection into `[[|text]]` and suggests notes; **Search in Folder** searches every note for it. With any selection there's also **Copy as Rich Text**;
- **in a table**: the **Row** (**Insert Row Above**, **Insert Row Below**, **Delete Row**) and **Column** (insert left or right, delete, align) submenus, and **Format Table**;
- **in a checklist item**: **Check** or **Uncheck**, **Check All** and **Uncheck All** (nested items included);
- **on a heading**: **Copy Link to Heading** (a `[[note#heading]]` in folders, a `#heading` link in a document) and **Move Section Up** or **Down**, which swaps the heading and its text with the neighboring section of the same level; then **Fold Section** or **Expand Section** and the versions for all sections;
- **on a tag**: **Notes Tagged #…** searches every note in the folder for the tag;
- **in a code block**: **Copy Code** and the **Language** submenu; **in math or a diagram**: **Copy Source**; **on a footnote reference**: **Go to Footnote**;
- **in plain text**: the **Format** and **Turn Into** submenus (text, headings, lists, quote).

## Lists and quotes

Return in a list item or a quote continues the mark on the new line (numbers go up, checkboxes start empty). Return on an empty item removes the mark and leaves the list. Tab and <kbd>⇧</kbd> Tab on list items indent and outdent them.

## Tables

With the cursor in a table:

- **Tab** moves to the next cell, <kbd>⇧</kbd> Tab to the previous one;
- **Return** moves to the row below and adds one after the last; Return on an empty last row leaves the table;
- **Format Table** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>F</kbd>) aligns the columns in the text;
- **Add Row**, **Add Column**, **Delete Row**, **Delete Column**;
- **Move Row Up/Down** and **Move Column Left/Right**, on the Mac with <kbd>⌥</kbd> <kbd>⌘</kbd> and the arrow keys;
- **Align Left**, **Align Center**, **Align Right** for the cursor's column (from the status bar menu; on the Mac also in **Format › Table**, on iPhone and iPad under **Align** in the **Format** menu).

On the Mac the commands are in **Format › Table**, in the status bar menu and in the right-click menu; on iPhone and iPad in the **Edit Table** menu above the keyboard, in the toolbar's **Format** menu (with the cursor in a table), in the status bar menu and in the text menu.

## Find and replace in the text

**Find…** (<kbd>⌘</kbd> <kbd>F</kbd>) searches the open document; <kbd>⌘</kbd> <kbd>G</kbd> and <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>G</kbd> move to the next and previous result.

- **Mac**: in the **Edit › Find** menu, with **Find and Replace…**. It isn't available in **Preview Only**.
- **iPhone and iPad**: **Find…** in the toolbar's **More** (…) menu; it works in **Preview Only** too. On iPad with a keyboard the same shortcuts work.
- Everywhere: **Find…** and **Find and Replace…** are also in the command palette.

To search every note in a folder, see [Folders and linked notes](/en/projects/charta/docs/folders-and-linked-notes).

## Pasting

Text copied from a web page or from a formatted document (headings, bold, links, lists, tables) becomes Markdown when you paste it. Text coming from a code editor stays plain text, and inside code blocks the text is always pasted as it is. On the Mac, **Edit › Paste and Match Style** (<kbd>⌥</kbd> <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>V</kbd>) always pastes plain text.

With **Dim Pasted Text**, pasted text looks lighter than what you typed: see [Style check and pasted text](/en/projects/charta/docs/style-check-and-pasted-text).

Images pasted or dropped into the text are saved as files next to the note: see [Folders and linked notes](/en/projects/charta/docs/folders-and-linked-notes).

## Word goal

In the status bar, the word count is also a button: click it to open **Word Goal**, type the number and choose **Set**. The goal is written into the document's front matter (`goal: 1500`), so it travels with the file; **Remove Goal** removes it (and the front matter, if it was left empty). With a goal, the status bar shows a ring and "135 of 600 words".

## Focus Mode and Typewriter Mode

On the Mac in the **View** menu, on iPhone and iPad in **More › Writing**; also in the command palette:

- **Focus Mode** (<kbd>⌃</kbd> <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>F</kbd>) highlights the block you're writing in and dims the rest;
- **Typewriter Mode** (<kbd>⌃</kbd> <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>T</kbd>) keeps the cursor's line halfway down the visible area, even in an empty document, and fades the text as it gets farther away.

**Bigger Text** and **Smaller Text** (<kbd>⌘</kbd> <kbd>+</kbd> and <kbd>⌘</kbd> <kbd>-</kbd>) change the font size of WYSIWYG and the code editor in every window; **Actual Size** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>0</kbd>) goes back to the defaults. The shortcuts work on the Mac and on iPad with a keyboard; on iPhone the commands are in the command palette.

## Spelling and punctuation

Spell checking is on at first; **Smart Quotes and Dashes** is off, because straight quotes and hyphens matter in Markdown. Change them in **Settings › Editor › Writing** on the Mac and in the **Writing** section of Settings on iPhone and iPad.

On the Mac the **Edit** menu also has:

- **Spelling and Grammar**: **Show Spelling and Grammar** (<kbd>⌘</kbd> <kbd>:</kbd>), **Check Document Now** (<kbd>⌘</kbd> <kbd>;</kbd>) and **Check Spelling While Typing**;
- **Substitutions**: **Smart Quotes and Dashes**;
- **Transformations**: **Make Upper Case**, **Make Lower Case** and **Capitalize**, on the selection or the word at the cursor. Code, addresses, math and `[[note]]` links stay as they are.
