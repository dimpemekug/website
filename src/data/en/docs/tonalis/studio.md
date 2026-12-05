---
title: "The Studio"
description: "The Tonalis Studio: waveform, trimming, fades, zoom, loudness and peak meters, A/B listening between original and converted, and exporting."
project: "tonalis"
order: 4
section: "Studio and Tags"
---

The Studio works on one file at a time. It's for trimming the start and end, adding fades, checking the volume, and hearing how the file will sound after conversion, before you export it.

## Opening a file

- **File › Open in Studio…** (<kbd>⌘</kbd> <kbd>O</kbd>), or the same item in the menu bar menu.
- **Open a File in Studio…** below the main window's area, or dragging a file onto the area while holding <kbd>⌥</kbd>.
- Double-clicking a row of the queue, or **Open in Studio** from its contextual menu.
- From the Finder: **Open With › Tonalis**, the **Open in Tonalis Studio** service, or dragging the file onto the Tonalis icon in the Dock.

Each file opens in its own window: a file dragged onto a Studio that's already open also opens in another Studio, and the open one stays as it is. Videos open too: the Studio uses their audio.

## The top bar

- The file name with format, bit depth, sample rate, channels, and duration.
- **A · original** and **B · converted**: what you hear, the original or the file as it will be after conversion.
- The menu of the preset used for side B and for exporting.
- The **Tags** button (<kbd>⌘</kbd> <kbd>I</kbd>), which opens the tag panel (see [Tags and artwork](/en/projects/tonalis/docs/tags-and-artwork)).

## Waveform and trimming

- **Clicking** the waveform moves the playhead; the **space bar** starts and stops playback.
- The arrows button next to **Play**, **Loop Selection** (<kbd>L</kbd>), starts playback again from the beginning of the selection when it reaches the end. The choice is remembered for later Studios.
- Hovering over the waveform shows the time at that point, to the tenth of a second; the same happens while you drag the handles and fades.
- **The orange handles** at the sides mark the start and end of the part to keep: drag them, or type the times in the **Start** and **End** fields, to the tenth of a second.
- While listening, <kbd>I</kbd> sets the start at the playhead and <kbd>O</kbd> the end.
- The scissors menu offers **Trim silence at the edges** and **Whole file**.
- Stretches of silence at the edges appear shaded on the waveform.

### Fades

The **Fade in** and **Fade out** menus set the length of the fade: off, 0.5, 1, 2, 3, 5, or 10 seconds. You can also drag the orange dots near the handles.

### Undo

<kbd>⌘</kbd> <kbd>Z</kbd> undoes changes to trimming and fades, <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>Z</kbd> redoes them. A drag counts as a single step.

### Zoom

The magnifier buttons at the bottom right, <kbd>⌘</kbd> <kbd>+</kbd>, and <kbd>⌘</kbd> <kbd>−</kbd> zoom the waveform in and out: 1×, 2×, 4×, 8×, 16×, 32×, and 64×. <kbd>⌘</kbd> <kbd>0</kbd> goes back to the whole file. On a trackpad, pinch and horizontal scrolling work. While playing, the view follows the playhead.

### Moving with the keyboard

The **Studio** menu gathers the commands for moving without a mouse: <kbd>←</kbd> and <kbd>→</kbd> move the playhead by 1 second, with <kbd>⇧</kbd> by 10 seconds; <kbd>↖</kbd> (the Home key, <kbd>fn</kbd> <kbd>←</kbd> on Mac keyboards) takes it to the start of the selection. While you type in the Start and End fields, letters and arrows go to the field. The full list is in [Keyboard shortcuts](/en/projects/tonalis/docs/keyboard-shortcuts).

## The meters

Below the waveform, three panels describe the file:

- **Integrated loudness**, in LUFS, with a mark for the preset's target when the preset normalizes.
- **Sample peak**, in dBFS, with a mark at −1 dBFS: above that value "May distort" appears.
- **Silence at the edges**: how much silence there is at the start and end, with a **Trim** button that moves the handles to where the sound begins and ends.

Below the loudness and peak bars is a scale from −40 to 0, in steps of 10; the peak bar marks the zone above −1 dBFS. On side B the meters also show the values after conversion ("after: −19.9 LUFS").

### Normalize This File

If the preset doesn't normalize, **Normalize This File** appears under the loudness: it brings the volume to −16 LUFS with peaks below −1 dBFS, for the file open in the Studio only. **Don't Normalize** goes back.

## A/B listening

With **B · converted**, Tonalis prepares a copy of the file converted with the chosen preset, trimming, fades, and normalization included, and plays it instead of the original. Switching between A and B lets you hear the difference: for example how much an MP3 at 96 kbps loses, or how the volume changes with the Podcast preset. The copy is kept in a temporary folder of the app and deleted when the Studio closes.

## Exporting

At the bottom left is the format that will come out, at the right the size estimate ("about 6.8 MB") and **Export…** (<kbd>⌘</kbd> <kbd>E</kbd>). The panel suggests the original's folder and the name given by the preset. The exported file contains the chosen part, with fades and the preset applied, and the tags from the Tags panel, even if you didn't save them to the original. When it's done, **Show in Finder** appears.
