---
title: "Shortcuts, Siri, and widgets"
description: "Nabu's Shortcuts and Siri actions on Mac, iPhone, and iPad, from splitting to redacting a PDF, plus the Recent Documents widget and the controls."
project: "nabu"
order: 17
section: "Devices"
---

## Shortcuts

Nabu offers its actions to the Shortcuts app, the same on Mac, iPhone, and iPad. Use them in a shortcut, with Siri, or, on the Mac, as Finder Quick Actions made with Shortcuts.

### Combining and transforming

| Action | Parameters | What it does |
| :--- | :--- | :--- |
| **Combine PDFs** | **Files**: PDFs and images; **Page Size**, **Margins**, **Images per Page**, **Image Quality**, **Clean Up as Scans**, **Recognize Text**, **Bookmark Each Image** (on at first) | One PDF, in the given order, with the files' bookmarks and the choices of [Images to PDF](/en/projects/nabu/docs/images-to-pdf); it stops if a file is protected or unreadable |
| **Split PDF** | PDF, **Split** (**Every Few Pages**, **At Bookmarks**, **By File Size**), **Pages per File** (10 at first), **Maximum Size (MB)** (10 at first) | Several PDFs, like [Split Document](/en/projects/nabu/docs/pages-and-content) |
| **Extract PDF Pages** | PDF, **Pages** (for example `1-3, 5`) | A new PDF with those pages |
| **Rotate PDF Pages** | PDF, **Rotation** (right at first, left, or upside down), **Pages** (empty: all) | The rotated pages |
| **Reduce PDF File Size** | PDF | Like **Reduce file size** in Export |
| **Recognize Text in PDF** | PDF | Adds recognized text to pages that have none |
| **Add Watermark to PDF** | PDF, **Text**, **Diagonal** (on at first) | Writes the text on every page |
| **Export PDF Pages as Images** | PDF, **Format** (PNG, JPEG, HEIC, TIFF), **Resolution (dpi)** from 36 to 600, 150 at first | One image per page |

### Protecting

| Action | Parameters | What it does |
| :--- | :--- | :--- |
| **Redact PDF** | PDF, **Words**, **Data** (email addresses, phone numbers, IBANs, Italian tax codes), **Match Case**, **Whole Words** | Removes the chosen words and data for good, like [Find and Redact](/en/projects/nabu/docs/redacting-and-protecting); it stops if it finds nothing, if a page is a scan without recognized text, or if what you're looking for remains where redaction can't cover it, such as bookmarks or properties |
| **Remove Hidden Information from PDF** | PDF, **Remove Comments Too** | Removes metadata, hidden layers and text, scripts, and attachments |
| **Save PDF as PDF/A** | PDF | A PDF/A-2b copy for archiving |
| **Protect PDF with Password** | PDF, **Password**, **Owner Password** (empty: the same), **Allow Printing**, **Allow Copying**, **Allow Editing** (on at first) | A password to open the PDF, with AES-256 encryption, and the permissions |

### Reading and opening

| Action | Parameters | What it does |
| :--- | :--- | :--- |
| **Get Text from PDF** | PDF | The text in reading order, with a blank line between pages |
| **Summarize PDF** | PDF | The [Assistant](/en/projects/nabu/docs/reading-and-assistant)'s summary, made on the device with Apple Intelligence |
| **Open PDF Read-Only** | **File** | Opens the document in Nabu in [Read Only](/en/projects/nabu/docs/reading-and-assistant) |
| **Open Recent PDF** | **Document** | Opens one of your recent documents in Nabu, found by name |

The actions that return a file work without opening Nabu and give new files, to pass to the shortcut's next action; the originals don't change. **Get Text from PDF** and **Summarize PDF** return text.

### Siri

The ready-made Siri phrases are: “Combine PDFs with Nabu”, “Reduce a PDF with Nabu”, “Recognize text with Nabu”, “Add a watermark with Nabu”, “Split a PDF with Nabu”, “Export pages as images with Nabu”, “Summarize a PDF with Nabu”, “Redact a PDF with Nabu”, “Protect a PDF with Nabu”, and “Open a PDF read-only with Nabu”.

On iPhone and iPad some of the same operations are also in the [Nabu action](/en/projects/nabu/docs/iphone-and-ipad) of the Share menu and the Files app.

## Widget

The **Recent Documents** widget, small, medium, or large, shows the PDFs you opened last in Nabu with a thumbnail of the first page: the small one the most recent, the others up to four or six documents. A tap or a click on a document opens it in Nabu. Until you open a PDF, the widget says “Open a PDF in Nabu and it appears here.” It's on iPhone, iPad, and Mac.

## Controls

- **Scan Document** (iPhone and iPad): in Control Center, on the Lock Screen, or on the Action button it opens Nabu on the camera and makes a new PDF from the scan.
- **New PDF from Clipboard** (Mac): in Control Center or the menu bar it makes a new PDF from what you copied, like **File › New from Clipboard**.

The same two commands are also actions in Shortcuts.
