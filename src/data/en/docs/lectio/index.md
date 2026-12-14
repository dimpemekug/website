---
title: "Introduction to Lectio"
description: "What Lectio, the system for the non-touch Kindle 4, does and does not do, which Kindles it is tested on, when it uses Wi-Fi, and where it keeps your data."
project: "lectio"
order: 1
section: "Getting Started"
---

## What is Lectio

**Lectio** is a small operating system for the **Kindle 4** (2011), the non-touch Kindle with a 5-way pad and no keyboard. It replaces Amazon's system software: when the Kindle starts, Lectio runs and shows the book you are reading and the rest of your library. The **Kindle 5th generation** (2012) has the same keys, but Lectio is not tested on it: see [Devices](#devices).

It began as a fork of [minios](https://github.com/ywtak/minos) by **ywtak** and keeps its foundation: starting on Amazon's kernel, the e-ink, key, and USB handling, the install and restore scripts, the core of the reader, and the games. Lectio adds a new interface (after the RoundedRaff theme of CrossPoint Reader), a richer reader, Italian and English, and a simulator for the computer. Documents open with [MuPDF](https://mupdf.com).

The code is on [GitHub](https://github.com/dimpemekug/Lectio), under the **GPL-2.0** license like minios.

## What it does

- **Home**: the cover of the book you are reading, with the author and the share read; below it, Continue reading, Library, Folders, Wi-Fi transfer, Games, and Settings.
- **Three themes** for everything around the books: **Codex** (the default), **Classic**, and **Tactical**. See [Settings, USB, and games](/en/projects/lectio/docs/settings-usb-and-games/#themes).
- **Library**: Recent, Title, and Author tabs, as a list or as covers. See [Library and folders](/en/projects/lectio/docs/library-and-folders/).
- **Reading** EPUB, MOBI, FB2, TXT, and PDF, with contents, bookmarks, notes and links, highlights, a status bar, and night mode. See [Reading](/en/projects/lectio/docs/reading/).
- **Settings** in four tabs, the clock set from the network, sleep screen, USB drive, and games (Sudoku, Checkers, Chess). See [Settings, USB, and games](/en/projects/lectio/docs/settings-usb-and-games/).
- **Wi-Fi transfer**: send, download, and delete books from a browser on your network, after typing the PIN the Kindle shows. See [Wi-Fi transfer](/en/projects/lectio/docs/wi-fi-transfer/).
- Interface in **English** and **Italian**.

## What it does not do

- No Amazon **store**, **Whispersync**, or syncing with Amazon. **Wi-Fi** is on only while the Wi-Fi transfer screen is open, for the books' web page on your network, and for a few seconds at start, at most once a week, to ask an NTP server for the time (turn it off in Settings › System › **Time from the network**). Lectio connects to no other service on the internet.
- No Kindle-format books (**AZW**, **KFX**) and no **DRM**-protected books. DRM-free EPUB, MOBI, FB2, TXT, and PDF work.
- No touch: you use it with the physical keys only.
- No ready-made images to download: everyone builds their own from their Kindle's backup. See [Installation and going back to Amazon's software](/en/projects/lectio/docs/installation/).

## Devices

| Device | Status |
|---|---|
| **Kindle 4** (2011, silver, serial `B00E…`) | Tested: used every day on one unit with firmware 4.1.3, the only one Lectio has run on |
| **Kindle 5th generation** (2012, black, serial `9023…`) | Not tested: the model minios was written for, with the same disk layout and keys, but Lectio has never been installed on one |
| **Kindle Touch, Paperwhite, and later** | Not supported |
| **Kindle Keyboard and older** | Not supported |

Before installing, the Kindle must run Amazon firmware **4.1.x**. With a Kindle 5th generation you would be the first to try it: the disk layout check, before the backup, stops you if yours differs.

## Where your data lives

Lectio mounts the system read-only and keeps everything on the Kindle's USB drive, the one you see from your computer:

| Folder or file | Contents |
|---|---|
| `.lectio/` | reading positions, bookmarks, highlights, finished books, settings, language, reading speed, page counts, the library index, covers, saved games, and the log `log.txt` |
| `.lectio/wifi.txt` | the Wi-Fi network's name and its password, in plain text; next to it, the Wi-Fi logs (`wifi-log.txt`, without the password, and `wifi-time-log.txt` for the time from the network) |
| `.lectio/clock`, `.lectio/timezone` | the last known time and the time zone |
| `books/` | the folder where books sent over Wi-Fi arrive |
| `documents/My Clippings.txt` | highlights and bookmarks with Lectio in English, in the Kindle's format; in Italian `documents/I miei ritagli.txt` |
| `screenshots/` | screenshots taken from the book menu |
| `lectio-flash/` | the install files, the restore images, and the log `flash.log` |

The `.lectio` folder is hidden on the Kindle but visible from the computer: you can copy it as a backup.

## Risks

Installing replaces the Kindle's software and **can leave it unusable**. The full backup is the only way back to Amazon's software. Deep sleep is off by default, so the battery lasts days rather than weeks. The Wi-Fi transfer page is plain HTTP: use it only on your own network. Jailbreaking and the new system are outside the warranty. The details are on the [project page](/en/projects/lectio/) and in [Installation and going back to Amazon's software](/en/projects/lectio/docs/installation/).
