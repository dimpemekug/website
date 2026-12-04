---
title: "Introduction to Tonalis"
description: "What Tonalis, the audio converter for Mac, is: its windows, what you need to use it, and how it handles files, all on your Mac with no Internet connection."
project: "tonalis"
order: 1
section: "Getting Started"
---

Tonalis converts audio files on your Mac. Drop files or folders into the window, pick a preset, and Tonalis writes the converted files next to the originals or into a folder of your choice. To work on a single file there's the **Studio**, where you trim, add fades, check the volume, and listen to the result before exporting it.

## Requirements

- **macOS 26 Tahoe** or later.
- A Mac with **Apple silicon**: Tonalis doesn't run on Macs with an Intel processor.

The interface is in English and Italian (see [Settings and permissions](/en/projects/tonalis/docs/settings-and-permissions)).

## Parts of the app

- **The main window**: the area where you drop files, the **Convert to** menu with the presets, the destination, and the conversion queue. See [Converting files](/en/projects/tonalis/docs/converting-files).
- **The Studio**: one file at a time, with a waveform, trimming, fades, loudness and peak meters, and A/B listening between original and converted. See [The Studio](/en/projects/tonalis/docs/studio).
- **The Tags window**: the tags of several files at once, for example a whole album, written without re-encoding the audio. See [Tags and artwork](/en/projects/tonalis/docs/tags-and-artwork).
- **Settings** (<kbd>⌘</kbd> <kbd>,</kbd>): General, Conversion, Presets, Watched Folders, and Permissions.
- **The menu bar icon**: conversion status and watched folders, even with the window closed.

## How it handles files

- **Existing files are never overwritten**: if a file with the same name is already there, Tonalis adds a number ("Name 2.mp3", "Name 3.mp3"…).
- **Originals stay as they are**: a conversion always creates a new file. The only exceptions are the ones you ask for: saving tags to a file (which rewrites the tags without touching the audio) and [watched folders](/en/projects/tonalis/docs/watched-folders) set to move originals aside or into the Trash.
- **Everything on your Mac**: reading, analysis, and conversion happen locally. Tonalis doesn't connect to the Internet and doesn't look up tags online.
- **Sandbox**: Tonalis can open only the files and folders you choose. To write to a folder (next to the original, in a fixed destination, in a watched folder) it asks for permission once and remembers it; the list is in Settings › Permissions.

## MP3 and LAME

MP3 files are created with the **LAME** 4.0 encoder, included in the app under the GNU LGPL; every other format goes through Core Audio, the audio engine of macOS. The license is in Help › LAME License. The changes to the LAME source code are on the [project page](/en/projects/tonalis).
