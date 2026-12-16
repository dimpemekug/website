---
title: "Formats and compatibility"
description: "The formats Documenta opens and saves (DOCX, ODT, DOC, RTF, Markdown with Mermaid, text), the notice for parts it can't keep, exports and known limits."
project: "documenta"
order: 2
section: "Getting Started"
---

## Document formats

| Format | Opens | Saves | How |
|---|---|---|---|
| Word document (`.docx`) | ✓ | ✓ | Documenta's own reader and writer, password-protected files too |
| OpenDocument text (`.odt`) | ✓ | ✓ | Documenta's own reader and writer |
| Markdown (`.md`) | ✓ | ✓ | Documenta's own reader and writer |
| Word 97-2004 document (`.doc`) | ✓ | ✓ | Documenta's own reader and writer, the same on Mac, iPhone and iPad |
| Rich text (`.rtf`) | ✓ | ✓ | Documenta, or the system for the simplest files |
| Rich text with attachments (`.rtfd`) | ✓ (Mac) | ✓ (Mac) | macOS, with images |
| Plain text (`.txt`) | ✓ | ✓ | |

An opened document is saved in its own format, on the Mac as on iPhone and iPad. For new documents, the format offered on the first save is set in **Settings › File › Default format for new documents** (DOCX to start with). Word templates (`.dotx`) work as personal templates: see [Templates, saving and settings](/en/projects/documenta/docs/templates-saving-and-settings).

## What DOCX and ODT keep

Paragraph and character styles, multilevel lists, tables (nested too, with merged cells, borders and shading), images, links and bookmarks, footnotes and endnotes, headers and footers (different on the first page and on even pages too), fields (page number, page count, date, chapter title, file name, references), table of contents and table of figures, sections, columns, page border, watermark, drop caps, objects on the page, WordArt, equations, comments (resolved ones too, with their formatting) and tracked changes, and the language of the text.

Word document protection, protected sections, form fields and objects embedded or linked to an outside file (Excel sheets, LibreOffice objects…) are kept too, and the objects show their preview. Documenta enforces the protection: see [Protection and form fields](/en/projects/documenta/docs/protection-and-form-fields), which also covers password-protected DOCX files.

If a document uses fonts that aren't installed, a bar above the pages tells you: the text uses a similar font and, when saved, the document keeps the original fonts. When macOS offers those fonts, they download with one click. The warning can be turned off in **Settings › File**.

## Parts Documenta doesn't keep

When you open a DOCX, ODT or Markdown file that holds parts Documenta doesn't handle, the notice **Documenta can't keep all of this file** appears with a list of those parts; **Details** explains what happens to each one. On the Mac it's a bar below the pages, on iPhone and iPad an alert. It comes back every time you open the file: to keep those parts, keep a copy of the original file.

| Part | What happens |
|---|---|
| Word and LibreOffice charts | shown as a picture drawn from the saved values, and stay a picture when you save; a LibreOffice chart Documenta can't draw isn't shown and is lost |
| SmartArt diagrams | shown as shapes with their text, and stay shapes |
| Linked images in Markdown | their alternative text stays in their place |

## Markdown

Markdown files open and save like any other document, with headings, lists, tables, links and equations. The images of a Markdown file are separate files: when it opens, their alternative text stands in their place, and **Show Pictures…** in the notice asks for the folder that holds them. Documenta remembers the folder and loads them on its own the next times. When you save, images taken from the folder go back to being links to their files; images added in Documenta are stored inside the file.

**Mermaid diagrams** (```` ```mermaid ```` blocks) are drawn on the page: when the file opens, a box with the diagram's text appears, then the drawing. Saved as Markdown, the diagram goes back to its text block; in other formats and in exports it stays an image. The drawing is made by mermaid.js, built into the app, without connecting to the Internet; on the Mac the app has the sandbox's outgoing connection permission because WebKit, the engine that draws the diagram, asks for it.

## RTF, DOC and plain text

These formats have fewer tools than DOCX and ODT.

- **RTF**: when the document has sections, images, equations, formulas, form fields, objects on the page, comments or tracked changes, Documenta writes and reads the RTF itself; other files go through the system. Sections are kept, comments as Word annotations (with formatting, replies and resolved state), tracked changes like Word's (formatting and paragraph changes too, with the previous formatting), fields and formulas as Word fields, form fields, Word equations, and text boxes, shapes, images on the page, groups and WordArt as Word shapes. This also works for RTF files written by Word.
- **DOC**: page, margins, border, columns, sections, headers and footers with page numbers, lists, footnotes and endnotes, comments (as Word annotations), tracked changes, Word fields (formulas, page numbers, references), form fields, images and objects on the page are kept. Formatting changes tracked in a `.doc` can only be accepted, because the format doesn't save the previous formatting; resolved comments come back open; equations become images.
- **Plain text**: the text stays with tracked changes accepted; comments are lost, text boxes become text, shapes are lost and equations stay as LaTeX between `$` signs.

## Exports

From the **File** menu:

- **Export as PDF…**, with the pages as on screen (of different sizes too, if the document has sections with different paper).
- **Export as Web Page…**: a single HTML file with the images inside, headings from the styles, tables (with merged cells too), lists, equations and notes at the end.
- **Export as Markdown…**.
- **Export as EPUB…**: an EPUB 3 with one chapter for each Title and Heading 1.
- **Print…** (<kbd>⌘</kbd> <kbd>P</kbd>) with the system panel.

When the document has comments or tracked changes, printing and PDF ask whether to produce a **clean copy**, without comments and with the changes accepted, or the document as it appears; the document itself doesn't change. See [Comments and tracked changes](/en/projects/documenta/docs/comments-and-tracked-changes).

**Reduce Image Size…** resamples images that are larger than they appear, to 150 ppi (screen and email) or 220 ppi (print); photos become JPEG, GIFs stay as they are.

## Known limits

- A formatting change tracked by LibreOffice can only be accepted: ODF doesn't save the previous formatting (Documenta adds it to its own files).
- Embedded objects: Documenta doesn't open them, but shows them with their preview and puts them back in the file. Between DOCX and ODT only those saved as an OLE archive carry over; the others become a picture in the other format.
- Sections: on the same page the columns and the left and right margins change; top and bottom margins and headers change from the next page, and with different paper the section starts on the next page, as in Word.
- The macOS grammar checker doesn't follow the language chosen for part of the text (spelling does).
