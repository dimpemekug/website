---
title: "Saving, exporting, and printing"
description: "Nabu's export formats: reduced, web-optimized, PDF/A, and accessible PDFs, images, Word, Markdown, HTML, Excel, and CSV, plus booklet printing."
project: "nabu"
order: 14
section: "Saving"
---

## Saving

Nabu saves to the file you opened. With **Optimize for web** turned on in [Settings](/en/projects/nabu/docs/settings), saving also writes a PDF that shows its first page while the rest downloads; signed files and files with a password aren't optimized.

## Export

**Export…** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>E</kbd> on the Mac; on iPhone and iPad in the first row of the title menu) writes a new file and leaves the original as it is. First choose the **Format**. In every format, areas marked for redaction come out already redacted.

### PDF

| Option | What it does |
| :--- | :--- |
| **Flatten annotations into the pages** | Annotations become part of the page and can no longer be moved |
| **Reduce file size** | Brings images down to 150 ppi and saves them as JPEG, only where the file gets smaller; on the Mac it shows the current size |
| **Optimize for web** | The first page shows while the rest downloads; not for files with a password |
| **Make scanned text searchable (OCR)** | Recognizes the text of pages that have none |
| **Make accessible** | Adds the structure for VoiceOver and other screen readers |
| **Save as PDF/A for archiving** | Writes a PDF/A-2b, suited to long-term storage: it removes attachments, scripts, and media, and has no password |
| **Remove hidden information** | Like [Remove Hidden Information](/en/projects/nabu/docs/redacting-and-protecting), but comments stay |

They're all off at first; the ones you always use can be turned on in [Settings](/en/projects/nabu/docs/settings) (the first four, on Mac, iPhone, and iPad).

**Make accessible** also asks for the **Document Language** (Nabu suggests it) and the **Image Descriptions**, the text VoiceOver reads instead of each image. **Suggest** and **Suggest All** write them with Apple Intelligence on device, from macOS and iOS 27 on models that can look at images. **Declare PDF/UA** marks the file as meeting the accessibility standard, and a list shows what's still missing.

### PDF of images

Every page becomes an image: no more text to copy, useful for sending a document that shouldn't be edited. Resolution 150, 200, 300 (at first), or 600 dpi, **Compression** JPEG (smaller file) or **Lossless**, and **Grayscale**.

### Images

One image per page, as **PNG** (at first), **JPEG**, **TIFF**, or **HEIC**, at 72, 150 (at first), 300, or 600 dpi. In **Pages** choose all or a range such as `1-3, 5`. The files are named after the document with the page number; on iPhone and iPad they go into a folder.

### Text document

The document's text as **Word** (at first), **HTML**, **Markdown**, or **Plain Text**, with headings, bold and italic, lists, tables, and images. Headers, footers, and page numbers are left out.

### Tables

The document's tables as an **Excel Workbook** (at first), one sheet per table, with numbers, percentages, and dates as real values; or as **CSV**, one file per table, collected in a .zip archive if there's more than one. A table that continues on the next page stays one table. Scans need OCR first.

On the Mac you can also export a single table: right-click it and choose **Export Table as Excel Workbook…** or **Export Table as CSV…**.

### Annotation summary

See [Annotations and comments](/en/projects/nabu/docs/annotations-and-comments).

### Other new files

- To split the document into several PDFs there's **Split Document…** (see [Pages and content](/en/projects/nabu/docs/pages-and-content)).
- A comparison report can be exported as PDF or CSV (see [Comparing two versions](/en/projects/nabu/docs/comparing-two-versions)).
- To reduce, save as PDF/A, or protect many PDFs at once, the Mac has [Batch Processing](/en/projects/nabu/docs/batch-processing).

## Printing

**Print…** (<kbd>⌘</kbd> <kbd>P</kbd>) uses the system print dialog. **Print Layout…** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>P</kbd>; on iPhone and iPad **Print…** in the title menu) arranges the sheets in ways the system dialog doesn't:

- **Layout**: **One Page per Sheet**, 2, 4, or 6 pages per sheet, **Booklet**, **Poster on 4 Sheets**, or **Poster on 9 Sheets**;
- **Pages**: all, odd pages only, or even pages only;
- **Print Annotations** (on at first);
- **Paper**: A4 or US Letter, suggested from your region.

A **booklet** arranges the pages so that, printed double-sided flipping on the short edge and folded in half, it reads in order; pages are padded to a multiple of four. The sheet count updates as you choose. The result can be printed or saved as a PDF.
