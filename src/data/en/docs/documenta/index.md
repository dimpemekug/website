---
title: "Introduction to Documenta"
description: "What Documenta, the word processor for Mac, is: requirements, the document window, the inspector, the status bar and the app's principles."
project: "documenta"
order: 1
section: "Getting Started"
---

## What is Documenta?

**Documenta** is a word processor for Mac, iPhone and iPad, written in SwiftUI with AppKit on the Mac and UIKit on iPhone and iPad. You write on pages laid out like paper and open, edit and save documents in their own format: Word (`.docx` and `.doc`), OpenDocument (`.odt`), RTF, Markdown and plain text.

**Requirements**: on the Mac, macOS 15 Sequoia or later and an Apple chip (Apple silicon: the app doesn't run on Intel Macs); on iPhone and iPad, iOS and iPadOS 26 or later. The interface is in English and Italian; on the Mac choose the language in **Settings › General › App language** (the app needs a restart).

This guide describes the Mac app; what changes on iPhone and iPad is in [iPhone and iPad](/en/projects/documenta/docs/iphone-and-ipad).

## Principles

1. **The file keeps its format.** DOCX and ODT have their own reader and writer: they don't go through the macOS importers, which lose images, links and tables. An opened document is saved in the same format. What is kept, format by format, is in [Formats and compatibility](/en/projects/documenta/docs/formats-and-compatibility).
2. **No servers.** The app doesn't connect to any server, ours or anyone else's: no accounts, analytics or third-party SDKs. On the Mac the sandbox only has the outgoing connection permission, which WebKit needs to draw Mermaid diagrams in Markdown files: the drawing happens in the app, with no network. Documents stay on your device, in the Documenta folder of your iCloud Drive or in the cloud service you choose.
3. **Everything can be undone.** Undo and redo have no limit; operations on tables, objects and chapters also undo in a single step.

## The document window

- **Toolbar**: to the right of the title, which always stays whole, paragraph style, font and size, bold, italic, underline, color and highlight, alignment, line spacing, indents, lists, table, text box, shapes and the <kbd>+</kbd> button for other insertions; at the far right Find, Focus and the inspector button. In narrow windows the less used commands move into the <kbd>+</kbd> menu or stay in the inspector and the Format menu.
- **Sidebar** (on the left): the **Outline** of headings (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>O</kbd>), indented by level, and the list of **Comments** (**View › Show Comments**). See [Long documents](/en/projects/documenta/docs/long-documents) and [Comments and tracked changes](/en/projects/documenta/docs/comments-and-tracked-changes).
- **Inspector** (on the right, <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>I</kbd>): text, paragraph, page, document and the selected object or table. It reopens as wide as you left it. In **Settings › Appearance › Inspector layout** you choose how it looks:
  - **Cards** (the initial choice): Pages-style tabs with the sections in rounded cards, as on iPad;
  - **Tabs**: Style, Page and Document, as in Pages, plus a tab for the selected table or object;
  - **Sections**: one column of sections you expand and collapse;
  - **Icons**: a bar with one icon per category; the Table panel appears when the cursor is in a table.
- **Status bar** (at the bottom): current page and total (a click opens Go to Page), words and characters, of the selection too, the word goal, open comments, a notice when change tracking is on, the Single Page and Two Pages buttons and the zoom.

## View

From the **View** menu:

- **Zoom** from 25% to 400%: Zoom In (<kbd>⌘</kbd> <kbd>></kbd>), Zoom Out (<kbd>⌘</kbd> <kbd><</kbd>), Actual Size (<kbd>⌘</kbd> <kbd>0</kbd>) and Fit Width.
- **Page Layout**: single page, two pages side by side, or automatic, which puts them side by side when the window is wide enough.
- **Pageless** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>P</kbd>): one continuous sheet. Printing and PDF are still split into pages.
- **Page appearance**: Automatic, Light, Sepia, Gray or Dark. Sepia and Gray sheets and the dark page are on screen only: printouts and files stay black on white.
- **Focus Mode** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>F</kbd>): panels hide and the text outside the cursor's paragraph fades, notes and images included.
- **Typewriter Scrolling** (<kbd>⌃</kbd> <kbd>⌘</kbd> <kbd>T</kbd>): while you type or move the cursor with the keyboard, the cursor's line stays in the middle of the window.
- **Text Analysis**: None, **Syntax** or **Writing Aids**; see [Checking and analyzing text](/en/projects/documenta/docs/checking-and-analyzing-text).
- **Show Ruler** (<kbd>⌘</kbd> <kbd>R</kbd>) and **Show Word Count**.

## Next steps

- [Formats and compatibility](/en/projects/documenta/docs/formats-and-compatibility): what opens, what saves and what is lost.
- [Pages, headers and sections](/en/projects/documenta/docs/pages-headers-and-sections): paper, margins, columns, footers.
- [Formatting and styles](/en/projects/documenta/docs/formatting-and-styles): font, paragraph, lists, styles.
- [Long documents](/en/projects/documenta/docs/long-documents): numbered headings, table of contents, captions, notes.
- [Citations and bibliography](/en/projects/documenta/docs/citations-and-bibliography): sources from a BibTeX file.
- [Tables](/en/projects/documenta/docs/tables), [Objects on the page](/en/projects/documenta/docs/objects-on-the-page) and [Equations](/en/projects/documenta/docs/equations).
- [Comments and tracked changes](/en/projects/documenta/docs/comments-and-tracked-changes): resolved comments, comparing versions, clean copy.
- [Checking and analyzing text](/en/projects/documenta/docs/checking-and-analyzing-text): Check Document, Syntax, writing aids.
- [Protection and form fields](/en/projects/documenta/docs/protection-and-form-fields): protected documents and Word forms.
- [Templates, saving and settings](/en/projects/documenta/docs/templates-saving-and-settings).
- [iPhone and iPad](/en/projects/documenta/docs/iphone-and-ipad): the iPhone and iPad app and how it differs from the Mac.
- [Keyboard shortcuts](/en/projects/documenta/docs/keyboard-shortcuts).
