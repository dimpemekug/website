---
title: "Batch Processing (Mac)"
description: "How to apply the same actions to many PDFs at once with Nabu for Mac: text recognition, headers, watermark, smaller size, PDF/A, and passwords, with presets."
project: "nabu"
order: 15
section: "Saving"
---

**File › Batch Processing…** opens a window that applies the same actions to many PDFs at once. It works with no document open, too. The originals don't change: Nabu writes a new file for each one.

## The files

Drag PDFs or folders into the window (**Drop PDFs or Folders Here**): a folder adds all its PDFs, including those in subfolders. Or use **Add Files…**. **Remove** takes the selected files off the list.

## The actions

Turn on the ones you need. They run in this order:

| Action | Choices |
| :--- | :--- |
| **Recognize Text** | — |
| **Header and Footer** | **Header**, **Footer Left**, **Footer Center**, and **Footer Right**, with the placeholders `{page}`, `{pages}`, `{date}`, `{file}`, and `{bates}`; the page number at first |
| **Watermark** | **Text** (“DRAFT” at first), **Direction** **Diagonal** or **Horizontal**, **Opacity** |
| **Reduce File Size** | — |
| **Remove Hidden Information** | **Also remove comments** |
| **Save as PDF/A** | — |
| **Protect with a Password** | **Password** |

The actions do what the commands with the same name do in a document: see [Pages and content](/en/projects/nabu/docs/pages-and-content), [Redacting and protecting](/en/projects/nabu/docs/redacting-and-protecting), and [Saving, exporting, and printing](/en/projects/nabu/docs/saving-exporting-and-printing). A PDF/A can't have a password: you choose one or the other. The password is never saved.

## Where the files go

In **Save**:

- **Next to the Originals**: the new file takes the original's name plus what you type in **Add to the name** (“-processed” at first). If Nabu can't yet write in one of those folders, it asks you to allow it (**Allow**);
- **In a Folder**: choose the **Folder** with **Choose…**.

If a file with the same name is already there, Nabu adds a number and doesn't overwrite it.

## Presets

In the **Presets** menu, **Save as Preset…** gives the chosen actions a name, so you can find them next time; the same menu picks or deletes a preset.

## Starting and stopping

**Process** starts. The list shows the state of each file and the progress is at the bottom; **Stop** stops after the current file and skips the others. At the end a summary says how many files were processed, which ones failed (with the reason in the list), and how many were skipped; **Show in Finder** opens the results folder.

To work on a single file without opening Nabu there are also [Shortcuts](/en/projects/nabu/docs/shortcuts-and-siri) and, on iPhone and iPad, the [Nabu action](/en/projects/nabu/docs/iphone-and-ipad).
