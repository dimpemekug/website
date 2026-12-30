---
title: "Opening, creating, and combining documents"
description: "How to open PDFs in Nabu, use tabs and the welcome window on the Mac, create a document from several files or the clipboard, and move to another device."
project: "nabu"
order: 2
section: "Getting Started"
---

## Opening a document

- **Mac**: **File › Open…** (<kbd>⌘</kbd> <kbd>O</kbd>), a double-click on the file if Nabu is your default PDF app, or the welcome window. **Open in New Tab…** (<kbd>⌘</kbd> <kbd>T</kbd>) puts the chosen files in tabs of the front window.
- **iPhone and iPad**: pick the file in the document browser on the start screen, or from **Recents** in the title menu (the last ten). On iPad each recent document can also open in a new window.
- **Widget**: the **Recent Documents** widget shows the PDFs you opened last, with a thumbnail of the first page; a tap or a click opens one in Nabu. See [Shortcuts, Siri, and widgets](/en/projects/nabu/docs/shortcuts-and-siri).

A protected PDF asks for its password. A PDF encrypted for certificates opens with the key in your keychain or in a certificate file. A digitally signed file opens in **Read Only**, and so does a PDF that Nabu's engine can't read: in that case **Create Editable Copy…** redraws the pages in a new PDF and leaves the original as it is. The copy loses layers, attachments, digital signatures, and the structure for screen readers.

### Welcome window (Mac)

It shows **Open…**, **New from Files…**, and **Recent Documents**, up to ten, even if recent documents are set to “None” in System Settings. The context menu opens a document, shows it in the Finder, or removes it from the list; **Clear Recent Documents** empties the list. The **Show at Launch** switch decides whether it appears when you open Nabu.

### Tabs (Mac)

At first documents open in tabs of the same window; in [Settings](/en/projects/nabu/docs/settings) you can choose separate windows or the macOS behavior. With at least two tabs, <kbd>⌘</kbd> <kbd>1</kbd>…<kbd>8</kbd> goes to the tab with that number and <kbd>⌘</kbd> <kbd>9</kbd> to the last one. A tab's tooltip shows the folder and page, and a mark flags unapplied redactions, a protected file not yet unlocked, or text recognition in progress. When you close a window with several changed documents, macOS decides, as in other apps: it saves them by itself or asks about each one, depending on System Settings.

## Creating a document

- **New from Files…** combines several PDFs and images into a new document. Before combining them it shows the list of files, to put in order and rotate, and the choices for images (page size, margins, quality…): see [Images to PDF](/en/projects/nabu/docs/images-to-pdf). Each file becomes a bookmark to its first page, holding the bookmarks the PDF already had; for images the bookmark is optional. Password-protected or unreadable files are skipped, with a notice. On the Mac it's in the **File** menu and the welcome window, on iPhone and iPad under **New Document**.
- **New from Clipboard** makes a document from copied PDFs, images, or files: on the Mac in **File** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>N</kbd>), on iPhone and iPad under **New Document**, together with **New Blank PDF**.
- On the Mac, images and folders dragged onto Nabu in the Dock or sent with **Services › Create PDF with Nabu** in the Finder become a PDF; PDFs dragged onto the Dock simply open.
- **Scan Documents** (iPhone and iPad) creates a PDF from the camera: see [Scans and recognized text](/en/projects/nabu/docs/scans-and-recognized-text).
- On the Mac, the system command **Import from iPhone or iPad** inserts after the current page a scan or photos taken with the nearby device (Continuity Camera).

To add pages to an open document, see [Pages and content](/en/projects/nabu/docs/pages-and-content).

## Moving to another device

- **Handoff**: the document you're reading appears on your other device, at the same page and with the same tool. It works with files in iCloud Drive, shared folders included; when you pick it up on the other side, Nabu saves the document.
- **Send with AirDrop…** (the **File** menu on the Mac; on iPhone and iPad **AirDrop**, in the first row of the title menu) sends the file to a nearby device; use it for files that aren't in iCloud. It saves your changes first. If there are areas marked for redaction, it sends an already-redacted copy.
