---
title: "Home, library, and folders"
description: "How Lectio finds books on the Kindle and shows them: Home, the Recent, Title, and Author tabs, list or covers, book options, and Folders."
project: "lectio"
order: 3
section: "Features"
---

## Where to put your books

Connect the Kindle to a computer (see [USB drive](/en/projects/lectio/docs/settings-usb-and-games/)) and copy your books into the **`books`** folder, subfolders included. Without a cable, [Wi-Fi transfer](/en/projects/lectio/docs/wi-fi-transfer/) puts books into the same folder from a browser. Lectio actually looks for books on the whole drive, down to four folder levels, skipping `system`, `lectio-flash`, `minios-flash`, `usbnet`, and `extensions`, and the files and folders whose name starts with a dot.

- **Formats**: `.epub`, `.pdf`, `.mobi`, `.fb2`, and `.txt`, without DRM.
- `My Clippings.txt`, `I miei ritagli.txt`, and `You are Jailbroken.txt` are left out.
- The library holds up to 512 books.

### Covers

On the first start, and after each USB connection or Wi-Fi transfer that brings new books, Lectio makes the covers and shows **Preparing covers** with a progress bar. **Back** ("Later") stops after the book in progress: the others show their file name until the next scan makes their cover.

For EPUB the cover is the one declared in the book's metadata, so a book that opens on a title page still shows its real cover; for the other formats it is the first page. Title and author come from the metadata; without a title, the file name stays.

## Home

Home shows the book you are reading: the cover, the title, the author, the share read, and a progress bar. How they are laid out depends on the [theme](/en/projects/lectio/docs/settings-usb-and-games/#themes): a title page with the day in Codex, a gray card in Classic, the cover across the full width with the day and how many books there are, begun and finished in Tactical. Then the menu:

- **Continue reading** (only once you have opened a book)
- **Library**
- **Folders**
- **Wi-Fi transfer**: see [Wi-Fi transfer](/en/projects/lectio/docs/wi-fi-transfer/)
- **Games**
- **Settings**

Up and down choose, centre opens; **Menu** goes to Settings. If you have not opened any book yet, the tile says "No book started yet".

At start, Home appears at once with the books of the last scan; right after, Lectio checks the drive and redraws the screen only if the books changed.

## Library

The **Library** has three tabs:

| Tab | Order |
|---|---|
| **Recent** | first the books you opened, most recent first; then the others, newest file first |
| **Title** | alphabetical |
| **Author** | by author, then by title; books without an author last |

- In the list view, **left** and **right** change tab. From the first row, **up** moves to the tabs: there left and right change tab and centre **reverses** the order (the arrow next to the tab name shows the direction).
- Next to each book you see the share read or **Finished**.
- **View**: in Settings › **Library view**, choose **List** or **Covers**. In the cover grid the arrows move between covers, and every book you started has a progress bar under its cover.
- **Groups**: in the Title and Author tabs, **Back** gathers the books by first letter or by author, with the number of books beside each; centre opens the group. In the Recent tab, Back goes to Home.
- The page forward and back keys move one page of books at a time.

The tab and order you choose are saved.

### Book options

**Menu** on a book opens its options:

- **Open**
- **Information**: title, author, file format and size, place on the drive, how much is read and, once counted, the pages with the current text settings.
- **Mark as finished** / **Mark as not finished**
- **Remove from recents** (only for books already opened): takes the book out of the Recent tab and forgets its reading position.
- **Delete**: after the confirmation ("Delete this book?") it deletes the file and everything Lectio kept about that book, cover included.

## Folders

**Folders** shows the drive as a file explorer: folders first, then files by name. Under each book is its author; under other files their format and size; under folders **Folder** or **Protected folder**.

- Centre enters a folder or opens a book; on a file that is not a book it shows its information (format, size, place, and date changed).
- **Back** goes up one folder; from the top it goes to Home.
- **Menu** on a book opens the same options as in the Library. On another file it offers **Information** and **Delete**; on a folder **Delete folder**, which asks for confirmation with the number of files inside. Books inside leave the library with their data.
- **`lectio-flash`** and **`.lectio`** cannot be deleted: Lectio says "Protected folder" and reminds you that it keeps the backup and restore images there.

The keys of every screen are listed in [Keys](/en/projects/lectio/docs/keys/).
