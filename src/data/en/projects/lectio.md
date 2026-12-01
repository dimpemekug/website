---
title: "Lectio"
seoTitle: "Lectio: Open-Source System for Kindle 4 and Kindle 5"
applicationCategory: "OperatingSystem"
seoDescription: "A system for the Kindle 4 and Kindle 5th generation: library, EPUB and PDF reader, bookmarks and highlights. Free, open source, and with no ads."
description: "A small operating system for the non-touch Kindle 4 and Kindle 5th generation: it replaces Amazon's software and opens on your EPUB, MOBI, FB2, TXT, and PDF books, with no store and no network. Free and open source, with no ads or purchases."
pubDatetime: 2026-12-01T00:00:00+01:00
draft: false
tags: ["Kindle", "e-reader", "open source", "Linux"]
source: "https://github.com/dimpemekug/Lectio"
---

## What is Lectio?

Lectio is a small operating system for two older Kindles with keys: the **Kindle 4** from 2011 and the **Kindle 5th generation** from 2012. It takes the place of Amazon's system software and, when it starts, shows the book you are reading, with the library, folders, games, and settings. No store, no sync, no ads.

It began as a fork of [minios](https://github.com/ywtak/minos) by **ywtak**, which provides its foundation: starting on Amazon's kernel, the e-ink, key, and USB handling, installing and restoring, the core of the reader, and the games. Lectio adds a new interface, a richer reader, Italian and English, and a simulator for the computer. Documents open with [MuPDF](https://mupdf.com). The code is licensed under GPL-2.0, like minios.

There are no ready-made images to download: the system image contains Amazon's kernel modules and sleep pictures, which the build copies from **your own** Kindle's backup. So everyone builds their own, following `INSTALL.md` in the repository, and must not share it.

Lectio's data (reading positions, bookmarks, settings, covers, a log) stays on the Kindle, in the `.lectio` folder of the USB drive: you can see it from your computer and copy it as a backup. Lectio does not use the network, and Wi-Fi stays off.

## Key Features

- **Home on the book you are reading**: the large cover with the author and the share read, then Continue reading, Library, Folders, Games, and Settings
- **Tabbed library**: Recent, Title, and Author, as a list or as covers, with a reversible order, groups by letter or by author, and a progress bar on every book you started
- **Book options**: information, mark as finished, remove from recents, delete
- **Formats**: EPUB, MOBI, FB2, and TXT laid out for the screen; PDF cropped to its content and fitted to the width. EPUB covers come from the book's metadata
- **Text your way**: font size from 16 to 32 px, typeface, alignment, margins, line spacing, and the book's own style on or off; your place stays the same after every change
- **Navigation**: contents, go to a percentage, bookmarks, next and previous chapter on the 5-way
- **Notes and links**: follow a footnote or a contents entry inside the book and come back to the page with Back
- **Highlights**: choose a passage word by word; it stays gray on the page and goes into `documents/My Clippings.txt`, in the Kindle's own format
- **Status bar**: chapter, page out of the total, percentage, and the time left at your own reading speed
- **Night mode**: white text on black, with bolder strokes so it stays readable on e-ink
- **Folders**: every file on the drive with its format and size; delete files and folders, but not `lectio-flash` (which holds the backup and the restore images) or `.lectio`
- **Sleep screen**: the cover of the book you are reading, the Kindle's pictures, a picture of your own, or the Lectio logo
- **USB drive**: connected to a computer, the Kindle becomes a drive to copy books onto
- **Games**: Sudoku, Checkers, and Chess, with the Kindle's strength set by Elo
- **In English and Italian**
- **Free and open source**: GPL-2.0 license, with no ads and no purchases

## Supported devices

| Device | Status |
|---|---|
| **Kindle 4** (2011, silver, serial `B00E…`) | Supported: used every day on one unit with firmware 4.1.3 |
| **Kindle 5th generation** (2012, black, serial `9023…`) | Supported: the model minios was written for, with the same disk layout and keys |
| **Kindle Touch, Paperwhite, and later** | Not supported: touch-only, firmware 5.x, different display and disk layout |
| **Kindle Keyboard and older** | Not supported: different chip, display, and disk layout |

Before installing, the Kindle must run Amazon firmware **4.1.x**. To build, you need a computer with Linux, Windows with WSL, or macOS. Lectio has been tested on one unit only: the installation checks the disk layout and stops if your Kindle differs.

## Risks

**Installing Lectio replaces the Kindle's system software and can leave it unusable.** Read the whole `INSTALL.md` guide before you start.

- **Bricking**: installing rewrites the system partition. If Lectio then fails to start *and* the USB drive does not appear, getting back needs the chip's USB recovery mode: on the Kindle 4 you can enter it without opening the device, but writing the backup back from there has not been tried yet.
- **The backup is the only way back**: the full backup of the Kindle is the **only** way back to Amazon's software, and it works only for your Kindle. Keep two copies, one outside your computer.
- **No Amazon services**: the store, Whispersync, Wi-Fi, Kindle-format books (AZW, KFX), and DRM-protected books do not work. DRM-free EPUB, MOBI, FB2, TXT, and PDF do.
- **Battery**: deep sleep is off by default, because on the Kindle 4 waking up without Amazon's power daemon sometimes hung it. The sleep screen still shows, but the battery lasts days rather than weeks. You can turn deep sleep on in the settings, at your own risk.
- **Warranty**: jailbreaking and replacing the system software are outside what Amazon supports.

You install Lectio at your own risk: the software comes with no warranty, as the GPL-2.0 license states.
