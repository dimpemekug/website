---
title: "Images to PDF"
description: "How Nabu turns photos and folders into a PDF: dragging onto the Dock, New from Files, page size, margins, quality, cleanup as scans, and text."
project: "nabu"
order: 3
section: "Getting Started"
---

Nabu makes a PDF from photos, images, and folders, even mixed with other PDFs. The choices are the same on the Mac, on iPhone and iPad, in the Nabu action, and in Shortcuts.

## Where to start

**Mac**:

- drag images or folders onto **Nabu in the Dock**, or open them with **Open With › Nabu** in the Finder;
- in the Finder choose **Services › Create PDF with Nabu**;
- **File › New from Files…**;
- **File › New from Clipboard** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>N</kbd>): copied images, PDFs, or files become a new document.

PDFs dragged on their own open as usual. A folder brings along the files it contains.

**iPhone and iPad**: **New Document › New from Files…** on the start screen; on iPad you can also drag photos onto the start screen. The Share menu and the Files app have the **Combine into One PDF** action (see [iPhone and iPad](/en/projects/nabu/docs/iphone-and-ipad)).

## The Create PDF from Images panel

Before the PDF is made, the list of files appears:

- **order**: drag the rows, or **Sort by** **Name**, **Date Taken**, or **Date Modified**;
- **rotation**: **Rotate Right** for each photo;
- on the Mac, in the context menu, also **Rotate Left**, **Quick Look** (or the space bar), and **Remove** to leave a file out; on iPhone and iPad you remove a file by swiping its row.

Then the PDF choices:

| Choice | At first | Values |
| :--- | :--- | :--- |
| **Page size** | Fit to Image | **Fit to Image**, **A4**, **US Letter** |
| **Margins** | No Margins | **No Margins**, **Small**, **Large** |
| **Images per page** | One | **One**, **Two**, **Four** |
| **Quality** | Original | **Original**, **High (300 dpi)**, **Medium (150 dpi)** |
| **Clean up as scans** | Off | Photos of sheets are cropped to the page, squared up, and whitened; text-only pages become black and white |
| **Recognize text** | Off | The PDF can be searched and its text selected; it takes a little longer |
| **A bookmark for each image** | Off | Combined PDFs always get their own bookmark |

With **Original** the images stay as they are; **High** and **Medium** make the file much smaller. With two or four images per page the page is upright, and with **Fit to Image** it becomes A4.

Mac only:

- **Pages go**: at the end of the open document (**At the end of “…”**, with its name) or **In a new document**. Pages added this way come off with a single Undo;
- **Save next to the images**: the Save dialog opens in the photos' folder; otherwise the PDF opens untitled;
- **Show these options next time**: turned off, Nabu makes the PDF right away with your last choices and, if a document is open, only asks whether to add the images there (**Add to Document**) or make a **New Document**.

While it works you see the progress, first of the files and then of the recognized text: **Cancel** stops the preparation, **Skip the Rest** leaves the pages not yet read without text.

## Remembered choices

Nabu remembers your last choices. On the Mac they're also in **Nabu › Settings › Images**, with **Show options first** and **Save next to the images** (see [Settings](/en/projects/nabu/docs/settings)); they also apply to **New from Files…** and **New from Clipboard**.

In Shortcuts, the **Combine PDFs** action has the same parameters (see [Shortcuts, Siri, and widgets](/en/projects/nabu/docs/shortcuts-and-siri)).
