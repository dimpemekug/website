---
title: "Comparing two versions"
description: "How Nabu compares two versions of the same PDF, as text or by overlaying the pages, with the list of changes and a report as PDF or CSV."
project: "nabu"
order: 11
section: "Reading and Comparing"
---

## Starting a comparison

Open the newer version and choose **Compare With…** (the **File** menu on the Mac, **Tools › Compare With…** in the title menu on iPhone and iPad), then pick the other file. The file you pick is the “before” version; the open document, including unsaved changes, is the “after” version. **Swap Versions** turns them around.

On the Mac the comparison opens in a separate window; on iPhone and iPad full screen, and you close it with **Done**. Neither document is changed. A password-protected file can't be compared.

## Text

**Text** mode compares lines first, then the words within the lines that differ. A paragraph that wraps at a different point, or moves to the next page, doesn't count as a change. In the pages and the list:

- **red**: removed text;
- **green**: added text;
- **orange**: changed text.

It's the right mode for contracts and text documents.

## Graphics

**Graphics** mode overlays pages with the same number: black is what's the same, red what's only in the first version, green what's only in the second. The list shows the areas added, removed, or changed. Use it for drawings, plans, and scans.

- **Align Scans** moves and rotates the second version to match the first, if that really reduces the differences.
- If one version has extra pages, mark them in the **Pages** menu: the others are compared with the right page.

## Moving between changes

- **Previous Change** and **Next Change** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>↑</kbd> and <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>↓</kbd> on the Mac).
- **Changes** shows or hides the side list; clicking an item takes you there.
- On iPhone you see one version at a time: the **Version** picker switches between before and after.

## Exporting the report

Once the comparison is done, **Export Report** saves the text changes to send to whoever has to approve them:

- **PDF with Highlighted Pages…**: a summary with the two versions and how many changes there are, the list of changes (removed text in red, added text in green), and then the affected pages of both versions, with the changes highlighted as in the comparison;
- **CSV Spreadsheet…**: one row per change, with the columns **#**, **Type** (**Added**, **Removed**, or **Changed**), **Page Before**, **Page After**, **Removed Text**, and **Added Text**, to open in Numbers or Excel.
