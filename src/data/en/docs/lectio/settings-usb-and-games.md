---
title: "Settings, USB, and games"
description: "Lectio's settings in four tabs, the three themes, the time from the network, the sleep screen, power off, the Kindle as a USB drive, and the games."
project: "lectio"
order: 5
section: "Features"
---

## Settings

**Settings** opens from Home, by choosing the entry or pressing **Menu**. It has four tabs: **Text**, **Reader**, **Display**, and **System**. Left and right (or the page keys) change tab, up and down choose an entry, centre changes it: on/off entries switch at once, the others open a list of values. **Back** or **Home** return to Home. Your choices are saved in `.lectio/settings`.

| Tab | Entry | Values | Default |
|---|---|---|---|
| Text | **Font size** | 16, 18, 20, 22, 24, 28, 32 px | 22 px |
| Text | **Typeface** | Book's own, Serif, Sans serif | Book's own |
| Text | **Alignment** | Book's own, Justified, Left | Book's own |
| Text | **Book's own style** | on, off | on |
| Text | **Margins** | Narrow, Standard, Broad | Standard |
| Text | **Line spacing** | Original, Wide, Extra wide | Original |
| Reader | **Status bar** | on, off | on |
| Reader | **Time left** | on, off (in the status bar) | on |
| Reader | **5-way left/right** | Chapter, Page | Chapter |
| Reader | **Night mode** | on, off | off |
| Reader | **Full refresh** | Every page, every 3, 6, 10, or 20 pages | Every 6 pages |
| Display | **Language** | English, Italiano | English |
| Display | **Theme** | Codex, Classic, Tactical | Codex |
| Display | **Library view** | List, Covers | List |
| Display | **Sleep screen** | Book cover while reading, Own picture, Lectio logo, Kindle pictures | Book cover while reading |
| System | **Deep sleep** | on, off | off |
| System | **Time from the network** | on, off | on |
| System | **Battery** | shows the charge; centre opens the time left estimate | — |

The text entries are the same as in the book's **Text** menu: see [Reading](/en/projects/lectio/docs/reading/). The language is saved separately, in `.lectio/lang`. In the Tactical theme a panel under the entries says what the chosen one does.

## Themes

**Settings › Display › Theme** changes the look of everything around the books: Home, the Library, Settings, menus, the USB and Wi-Fi screens, and the logo on the sleep screen. The pages of the books and the game boards are the same in every theme.

- **Codex**, the default: the look of a book. Everything in Times; Home is a title page with the day, the cover in a ruled frame, "Now reading", the title and the author, then an index with dotted leaders to the share read and the number of books. A black bookmark ribbon marks the chosen entry, set in italic.
- **Classic**: the look Lectio has always had, made tidier. Home is a gray card with the cover, title, author, and progress, then the entries with icons; in the Library, books you have started show a rounded bar.
- **Tactical**: in the style of a field device. At the top, the section's code on a black plate, the title in spaced capitals, the time (once the clock is set), and the battery. Home shows the cover across the full width inside a sight, with the day and the share read, and how many books there are, how many begun and how many finished; in the Library progress is a gauge of five cells.

## Clock

The Kindle has a battery-backed clock that keeps the time even when it is off. Lectio sets it in two ways:

- **Time from the network** (Settings › System, on by default): at start, if you saved a network for [Wi-Fi transfer](/en/projects/lectio/docs/wi-fi-transfer/), Lectio turns Wi-Fi on in the background, asks an NTP server for the time (`pool.ntp.org`, then Cloudflare's), sets the clock, and turns Wi-Fi off again. Home works meanwhile. It does this at most once a week, or whenever the clock has no valid time. Opening Wi-Fi transfer, plugging in the USB cable, deep sleep, or switching off stop it. What it did is in `.lectio/wifi-time-log.txt`.
- **From the browser**: when you open the Wi-Fi transfer page, the phone or computer sends its time and time zone.

The time zone comes from the browser; until there is one, Lectio in Italian uses Rome's. If the clock loses the time, at start Lectio goes back to the last time it knew. With the clock set, highlights and bookmarks get the right date, Home in the Codex and Tactical themes shows the day, and the Tactical theme shows the time at the top.

## Sleep screen

After **one minute** without keys, Lectio saves your reading position and shows the sleep screen chosen in **Sleep screen**:

- **Book cover while reading**: with a book open, its cover full screen; elsewhere, one of the Kindle's sleep pictures, at random and never the same twice in a row. They are Amazon's pictures, copied from your backup by the build.
- **Own picture**: a `screensaver.png`, `screensaver.jpg`, or `screensaver.jpeg` file in the root of the Kindle drive.
- **Lectio logo**: the name Lectio drawn in the theme you use, with "Press any key to wake" ("Press power to wake" with deep sleep on). In the Codex theme it is a title page with "A library of your own"; in Classic and Tactical (white on black, with "Personal archive") it also shows the book you are reading and how far you are.
- **Kindle pictures**: always the Kindle's sleep pictures.

If the chosen picture is missing, Lectio tries your own picture and then the logo.

To go back to reading, press a key: the page comes back as it was, and the key does nothing else. Plugging in the USB cable also ends the sleep screen.

### Deep sleep

With **Deep sleep** **off** (the default), the Kindle stays on behind the sleep screen with the CPU idling: the battery lasts **days**, not weeks. With **on**, the Kindle suspends as Amazon's software does and wakes with the power key. It is off by default because on the Kindle 4, waking up without Amazon's power daemon sometimes hung the device: if you turn it on, do so knowing this risk. The log `.lectio/log.txt` records each suspend: the time and battery before, the seconds asleep, the time after. A suspend the Kindle never came back from is reported at the next start, and the kernel's messages of the last suspend are kept in `.lectio/suspend-dmesg.txt`.

## Power off

The **power** key switches the Kindle off from any screen. The screen keeps showing "Lectio is off", with the cover of the last book read, the battery charge, and "Press the power key to switch it on". Press it again to start Lectio.

## Battery

The charge appears at the top right of the main screens and in Settings › **Battery**. Centre on this entry shows "About … h … min left" at the current drain, "Charging" if the cable is in, or "Estimating, try later".

## USB drive

When you connect the Kindle to a computer, Lectio saves your place and shows the **USB** screen ("Connected to a computer"), with the formats to copy (EPUB, PDF, MOBI, TXT, FB2), the free space, the number of books, and the charge. The Kindle appears on the computer as a drive named **Kindle**.

1. Copy your books into the `books` folder (see [Home, library, and folders](/en/projects/lectio/docs/library-and-folders/)).
2. Eject the drive on the computer and unplug the cable.

Lectio goes back to Home, looks for new books, and prepares their covers. While the cable is in, the keys do nothing. If you put `DO_INSTALL` or `DO_RESTORE` in the `lectio-flash` folder, this is when Lectio installs the update or goes back to Amazon's software: see [Installation](/en/projects/lectio/docs/installation/).

With deep sleep on, plugging in the cable may not wake the Kindle: press power, and USB mode starts.

If you plug in the cable during [Wi-Fi transfer](/en/projects/lectio/docs/wi-fi-transfer/), Lectio switches Wi-Fi off and moves to the USB screen.

## Games

From Home, choose **Games**: **Sudoku**, **Checkers**, and **Chess**. Games are saved in `.lectio` and resume where you left them. **Menu** opens the game's menu, **Back** leaves (in Checkers and Chess it first drops the chosen piece), **Home** goes to Home.

### Sudoku

- **Difficulty**: Easy, Medium, or Hard; every puzzle has exactly one solution.
- The arrows move the cursor; centre on a square that is not part of the starting puzzle opens the **1–9** and **Erase** row: left and right choose, centre confirms, Back cancels.
- Menu: **New game**, **Check** (marks wrong numbers: "N wrong" or "No mistakes so far"), **Show conflicts: on/off**, **Quit**.
- A timer runs: at the end, "Solved" shows the time taken.

### Checkers

- **Mode**: vs Kindle or 2 players.
- **Difficulty** against the Kindle: Easy, Normal (default), or Hard.
- Centre picks up a piece that can move; dots mark the squares it can reach, and centre on a dot makes the move. "Jump again" means a multiple capture.
- Against the Kindle the menu also has **Undo last move**.

### Chess

- The Kindle's **Strength** in Elo: 400, 600, 800, 1000, 1200 (default), 1400, 1600, 1800, or 2000. The numbers are approximate. The Kindle thinks for at most 3 seconds a move.
- **Play as**: White or Black; with Black the board flips.
- All the rules: castling, en passant, promotion, check, checkmate, stalemate, the 50-move rule, and insufficient material. Pawns always promote to a queen, and threefold repetition is not a draw.
- Dots mark the possible moves of the chosen piece, and the last move is marked on the board. The menu has **Undo last move**.
