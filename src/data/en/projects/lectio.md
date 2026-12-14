---
title: "Lectio"
seoTitle: "Lectio: Open-Source System for the Non-Touch Kindle 4"
applicationCategory: "OperatingSystem"
seoDescription: "A system for the non-touch Kindle 4: library, EPUB and PDF reader, highlights, and books over Wi-Fi. Free, open source, and with no ads."
description: "A small operating system for the non-touch Kindle 4: it replaces Amazon's software and opens your EPUB, MOBI, FB2, TXT, and PDF books, sent over USB or Wi-Fi, in three themes, with no store. Free and open source, with no ads or purchases."
pubDatetime: 2026-12-01T00:00:00+01:00
draft: false
tags: ["Kindle", "e-reader", "open source", "Linux"]
source: "https://github.com/dimpemekug/Lectio"
---

## What is Lectio?

Lectio is a small operating system for an older Kindle with keys, the non-touch **Kindle 4** from 2011. It takes the place of Amazon's system software and, when it starts, shows the book you are reading, with the library, folders, Wi-Fi transfer, games, and settings. No store, no sync, no ads. The **Kindle 5th generation** from 2012, which minios was written for, has the same keys and disk layout, but Lectio has never been tried on one.

It began as a fork of [minios](https://github.com/ywtak/minos) by **ywtak**, which provides its foundation: starting on Amazon's kernel, the e-ink, key, and USB handling, installing and restoring, the core of the reader, and the games. Lectio adds a new interface, a richer reader, Italian and English, and a simulator for the computer. Documents open with [MuPDF](https://mupdf.com). The code is licensed under GPL-2.0, like minios.

There are no ready-made images to download: the system image contains Amazon's kernel modules and sleep pictures, which the build copies from **your own** Kindle's backup. So everyone builds their own, following `INSTALL.md` in the repository, and must not share it.

Lectio's data (reading positions, bookmarks, settings, covers, a log) stays on the Kindle, in the `.lectio` folder of the USB drive: you can see it from your computer and copy it as a backup. Wi-Fi is on only while the **Wi-Fi transfer** screen is open, where the Kindle joins your network and shows the address of a web page to open on a phone or computer on the same network, and for a few seconds at start, at most once a week, to ask an NTP server for the time. Apart from the time, Lectio connects to no service on the internet, and the time from the network can be turned off in the settings too.

## Key Features

- **Home on the book you are reading**: the cover with the author and the share read, then Continue reading, Library, Folders, Wi-Fi transfer, Games, and Settings
- **Three themes**: *Codex*, the default, with the look of a book (a title page, Times type, dotted leaders to the share read); *Classic*, rounded and with icons; *Tactical*, in the style of a field device. They change everything around the books, not the pages
- **Tabbed library**: Recent, Title, and Author, as a list or as covers, with a reversible order, groups by letter or by author, and a progress bar on every book you started
- **Book options**: information, mark as finished, remove from recents, delete
- **Formats**: EPUB, MOBI, FB2, and TXT laid out for the screen; PDF cropped to its content and fitted to the width. EPUB covers come from the book's metadata
- **Text your way**: font size from 16 to 32 px, typeface, alignment, margins, line spacing, and the book's own style on or off; your place stays the same after every change
- **Navigation**: contents, go to a percentage, bookmarks (also written to the clippings file, as on a Kindle), next and previous chapter on the 5-way
- **Notes and links**: follow a footnote or a contents entry inside the book and come back to the page with Back
- **Highlights**: choose a passage word by word; it stays gray on the page and goes into the Kindle's clippings file, in the same format: `documents/My Clippings.txt` in English, `I miei ritagli.txt` in Italian, together with the clippings made before Lectio
- **Status bar**: chapter, page out of the total, percentage, and the time left at your own reading speed
- **Night mode**: white text on black, with bolder strokes so it stays readable on e-ink
- **Folders**: every file on the drive with its format and size; delete files and folders, but not `lectio-flash` (which holds the backup and the restore images) or `.lectio`
- **Sleep screen**: the cover of the book you are reading, the Kindle's pictures, a picture of your own, or the Lectio logo drawn in the theme you use
- **Settings in four tabs**: Text, Reader, Display, and System
- **Clock**: set at start from the saved network (NTP, at most once a week) or by the browser that opens the transfer page; it keeps the time when switched off
- **USB drive**: connected to a computer, the Kindle becomes a drive to copy books onto
- **Wi-Fi transfer**: choose the network on the Kindle and type the password on the on-screen keyboard; then open the address it shows in a browser on the same network, type the 5-digit PIN the Kindle shows, and send, download, or delete books. Wi-Fi goes off when you leave, with the USB cable, or after 10 minutes without use
- **Games**: Sudoku, Checkers, and Chess, with the Kindle's strength set by Elo
- **In English and Italian**
- **Free and open source**: GPL-2.0 license, with no ads and no purchases

## Supported devices

| Device | Status |
|---|---|
| **Kindle 4** (2011, silver, serial `B00E…`) | Tested: used every day on one unit with firmware 4.1.3, the only one Lectio has run on |
| **Kindle 5th generation** (2012, black, serial `9023…`) | Not tested: the model minios was written for, with the same disk layout and keys, but Lectio has never been installed on one. You would be the first |
| **Kindle Touch, Paperwhite, and later** | Not supported: touch-only, firmware 5.x, different display and disk layout |
| **Kindle Keyboard and older** | Not supported: different chip, display, and disk layout |

Before installing, the Kindle must run Amazon firmware **4.1.x**. To build, you need a computer with Linux, Windows with WSL, or macOS. Lectio has been tested on one Kindle 4 only: before the backup, a check of the disk layout stops you if your Kindle differs.

## Risks

**Installing Lectio replaces the Kindle's system software and can leave it unusable.** Read the whole `INSTALL.md` guide before you start.

- **Bricking**: installing rewrites the system partition. If Lectio then fails to start *and* the USB drive does not appear, getting back needs the chip's USB recovery mode: on the Kindle 4 you can enter it without opening the device, but writing the backup back from there has not been tried yet. For this reason `flash.sh` writes only the system partition, the diagnostics partition, and the diagnostics kernel slot, and refuses any other direct write to the memory (bootloader, the Kindle's identity data, Amazon's kernel) until USB recovery has been verified.
- **The backup is the only way back**: the full backup of the Kindle is the **only** way back to Amazon's software, and it works only for your Kindle. Keep two copies, one outside your computer.
- **No Amazon services**: the store, Whispersync, syncing with Amazon, Kindle-format books (AZW, KFX), and DRM-protected books do not work. DRM-free EPUB, MOBI, FB2, TXT, and PDF do.
- **Wi-Fi transfer**: the web page opens only with the 5-digit PIN shown on the Kindle, new each time; after five wrong PINs it stays closed until you ask for a new one with OK. But the page is plain, unencrypted HTTP: on an open or shared network, someone listening to the traffic can read the PIN and the books on their way. Use it only on your own network. The network password is kept in plain text in `.lectio/wifi.txt` on the Kindle's drive. WEP and company (802.1x) networks do not work, and the Kindle 4 sees only 2.4 GHz networks.
- **Battery**: deep sleep is off by default, because on the Kindle 4 waking up without Amazon's power daemon sometimes hung it. The sleep screen still shows, but the battery lasts days rather than weeks. You can turn deep sleep on in the settings, at your own risk: since version 1.2 the log records each suspend and resume, but it has not yet been tried at length on a Kindle.
- **Warranty**: jailbreaking and replacing the system software are outside what Amazon supports.

You install Lectio at your own risk: the software comes with no warranty, as the GPL-2.0 license states.
