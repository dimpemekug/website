---
title: "Settings, USB, and games"
description: "Lectio's settings and their defaults, the sleep screen, power off, the battery, the Kindle as a USB drive, and the games: Sudoku, Checkers, Chess."
project: "lectio"
order: 5
section: "Features"
---

## Settings

**Settings** opens from Home, by choosing the entry or pressing **Menu**. Up and down choose an entry, centre changes it: on/off entries switch at once, the others open a list of values. **Back** or **Home** return to Home. Your choices are saved in `.lectio/settings`.

| Entry | Values | Default |
|---|---|---|
| **Language** | English, Italiano | English |
| **Library view** | List, Covers | List |
| **Font size** | 16, 18, 20, 22, 24, 28, 32 px | 22 px |
| **Typeface** | Book's own, Serif, Sans serif | Book's own |
| **Alignment** | Book's own, Justified, Left | Book's own |
| **Book's own style** | on, off | on |
| **Margins** | Narrow, Standard, Broad | Standard |
| **Line spacing** | Original, Wide, Extra wide | Original |
| **Full refresh** | Every page, every 3, 6, 10, or 20 pages | Every 6 pages |
| **Status bar** | on, off | on |
| **Time left** | on, off (in the status bar) | on |
| **5-way left/right** | Chapter, Page | Chapter |
| **Night mode** | on, off | off |
| **Sleep screen** | Book cover while reading, Own picture, Lectio logo, Kindle pictures | Book cover while reading |
| **Deep sleep** | on, off | off |
| **Battery** | shows the charge; centre opens the time left estimate | — |

The text entries are the same as in the book's **Text** menu: see [Reading](/en/projects/lectio/docs/reading/). The language is saved separately, in `.lectio/lang`.

## Sleep screen

After **one minute** without keys, Lectio saves your reading position and shows the sleep screen chosen in **Sleep screen**:

- **Book cover while reading**: with a book open, its cover full screen; elsewhere, one of the Kindle's sleep pictures, at random and never the same twice in a row. They are Amazon's pictures, copied from your backup by the build.
- **Own picture**: a `screensaver.png`, `screensaver.jpg`, or `screensaver.jpeg` file in the root of the Kindle drive.
- **Lectio logo**: the name Lectio with "Press any key to wake" ("Press power to wake" with deep sleep on).
- **Kindle pictures**: always the Kindle's sleep pictures.

If the chosen picture is missing, Lectio tries your own picture and then the logo.

To go back to reading, press a key: the page comes back as it was, and the key does nothing else. Plugging in the USB cable also ends the sleep screen.

### Deep sleep

With **Deep sleep** **off** (the default), the Kindle stays on behind the sleep screen with the CPU idling: the battery lasts **days**, not weeks. With **on**, the Kindle suspends as Amazon's software does and wakes with the power key. It is off by default because on the Kindle 4, waking up without Amazon's power daemon sometimes hung the device: if you turn it on, do so knowing this risk. The log `.lectio/log.txt` shows `suspend: resumed` or the error.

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
