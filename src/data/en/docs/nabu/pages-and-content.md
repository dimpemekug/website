---
title: "Pages and content"
description: "How to rotate, crop, trim, extract, and split pages in Nabu, and how to manage page labels, headers, watermarks, bookmarks, and attachments."
project: "nabu"
order: 5
section: "Editing"
---

## Organizing pages

On the Mac the commands are in the **Pages** menu and the thumbnails' context menu; on iPhone and iPad in the **Pages** sheet (the button with the squares in the top bar) and the **Pages** submenu of the title menu.

- **Rotate Left** and **Rotate Right** (<kbd>⌘</kbd> <kbd>L</kbd>, <kbd>⌘</kbd> <kbd>R</kbd>).
- **Insert Blank Page** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>N</kbd>).
- **Insert Pages from File…**: PDFs and images, several files at once, after the current page.
- **Duplicate Pages** and **Delete Pages** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>⌫</kbd>, or <kbd>⌫</kbd> in the thumbnails).
- **Reordering**: drag the thumbnails. On iPad, dragging a thumbnail into another Nabu window copies the page into the other document.
- **Crop to Selection** (<kbd>⌘</kbd> <kbd>K</kbd>): draw an area with **Rectangular Selection** and crop the page to it. On iPhone and iPad choose **Crop Page** (in the **Pages** submenu of the title menu or a thumbnail's menu) and drag over the part to keep. Cropping can be undone.

On iPhone and iPad, in the **Pages** sheet, a tap goes to the page; **Select** lets you pick several; the **+** button offers **Blank Page**, **Pages from Files…**, and **Scan Pages…**, which adds pages from the camera.

## Trim Margins and Same Page Size

**Pages › Trim Margins…** and **Pages › Same Page Size…** (on iPhone and iPad in the **Pages** submenu of the title menu) open the same panel; the **Action** at the top switches between them.

- **Trim Margins**: the visible area of each page tightens around the content, leaving the chosen **Margin** (**No Margin**, **Narrow Margin**, **Medium Margin**, **Wide Margin**). Nothing is erased: Undo brings the old margins back.
- **Same Page Size**: every page takes the same **Size** (**A4**, **US Letter**, **US Legal**, **A5**, **A3**), each in its own orientation. Larger pages are scaled down, smaller ones stay as they are and are centered, unless you turn on **Enlarge Smaller Pages**. Text, links, and comments stay in place.

On the Mac the **Pages** field limits the command to some pages (empty means all). Confirm with **Apply**.

## Extracting pages

**Extract Pages…** copies the chosen pages into a new PDF and leaves the original as it is. On the Mac you type the range in **Pages**, for example `1-3, 5, 8-` (page labels work too); on iPhone and iPad you pick the pages in the **Pages** sheet. Areas marked for redaction come out already redacted.

## Splitting the document

**Split Document…** turns one PDF into several files, without changing the original. On the Mac it's in the **File** and **Pages** menus, on iPhone and iPad in the **Tools** section of the title menu. The document needs at least two pages. How to split:

- **Every Few Pages**: one file every **Pages per file** (10 at first);
- **At Bookmarks**: one file for each top-level bookmark, named after it;
- **By File Size**: files no bigger than the **Maximum size** in MB (10 at first); a page that alone goes over the limit gets a file of its own.

**Split…** saves the files with the document's name and a number, like “Contract – 1.pdf”. On the Mac they go into the folder you choose, on iPhone and iPad they're saved together in a folder. Each file keeps its bookmarks, and areas marked for redaction come out already redacted.

## Page labels

**Page Labels…** changes the number pages show, useful when a book has its introduction in Roman numerals. For each range choose the **Style** (1, 2, 3 · I, II, III · i, ii, iii · A, B, C · a, b, c · **Prefix Only**), a **Prefix**, and **Start At**; **Add Range** adds another, **Use Page Numbers** goes back to plain numbering. Labels are used in the thumbnails, in **Go to Page…**, and in page ranges.

## Header and footer

**Header and Footer…** writes text in six positions: header and footer, left, center, and right. At first there's the page number at the bottom center. In the text you can use placeholders:

| Placeholder | Becomes |
| :--- | :--- |
| `{page}` | the page number |
| `{pages}` | the total number of pages |
| `{date}` | today's date |
| `{file}` | the file name |
| `{bates}` | the Bates number |

You also choose the number pages start from, the Bates prefix, first number, and digits, the **Text size** (8 to 16 pt), the **Distance from the edge**, and the pages to write on. A preview shows the result. The text becomes part of the page, in black Helvetica, and can only be removed with Undo.

## Watermark

**Watermark…** writes a text on every page, **Diagonal** or **Horizontal**, with a **Largest size** (the text shrinks to fit the page), a **Color**, and an **Opacity** (red at 25% to begin with). Like the header, it becomes part of the page and can only be removed with Undo. Watermarks are text only.

On iPhone and iPad, header, watermark, and labels are in the **Pages** submenu of the title menu.

## Bookmarks, attachments, and layers

On the Mac they're in the sidebar; on iPhone and iPad in the **Contents** sheet (the list button: in the middle of the top bar on iPad, in the **…** menu on iPhone).

- **Bookmarks**: **Add Bookmark** (<kbd>⌘</kbd> <kbd>D</kbd>) points to the current page; then **Rename…** or **Delete**. The [Assistant](/en/projects/nabu/docs/reading-and-assistant) can suggest better names.
- **Bookmarks from Headings…** (on the Mac in the **Go** menu and the sidebar, on iPhone and iPad in the **Contents** sheet and the **Tools** section of the title menu) makes bookmarks from the document's headings: those tagged as headings in an accessible PDF or, if there are none, the lines written larger than the text. Choose the **Levels** (**Main Headings Only** or **Down to Level** 2, 3…), turn off the headings you don't need, and decide whether to **Replace Existing Bookmarks**; then **Create Bookmarks**. A scan needs **Recognize Text** first.
- **Attachments**: **Attach File…** or drag files into the sidebar; each attachment can be opened or removed, and on the Mac saved with **Save As…**. On the Mac you can also drag a file onto a spot on the page to attach it there.
- **Layers**: if the document has any, you show or hide them. The choice applies to viewing, printing, and exporting.
