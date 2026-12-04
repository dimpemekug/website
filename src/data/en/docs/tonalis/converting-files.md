---
title: "Converting files"
description: "How to convert files and folders with Tonalis: the drop area, automatic or manual start, destination, the queue, the Dock, and the notification when done."
project: "tonalis"
order: 2
section: "Getting Started"
---

## Adding files

The main window gives Tonalis files to convert in several ways:

- **Drag them** onto the "Drop audio here" area: single files or whole folders. From folders, Tonalis takes the audio files in every subfolder, in name order, skipping hidden files.
- **Click the area** to choose them in a panel.
- Use **File › Convert Files…** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>O</kbd>), or the same item in the menu bar icon's menu.
- From the Finder, with **Convert with Tonalis** in the contextual menu (see [Finder, menu bar, and Dock](/en/projects/tonalis/docs/finder-menu-bar-and-dock)).

Besides audio files, Tonalis accepts **MOV, MP4, and M4V** videos: it converts only their audio. The full list is in [Formats](/en/projects/tonalis/docs/formats).

If you drag while holding <kbd>⌥</kbd>, the files aren't converted: they open in the [Studio](/en/projects/tonalis/docs/studio). The **Open a File in Studio…** button below the area does the same.

## Choosing the preset

Below the area, the **Convert to** menu picks the preset to convert with. Under the menu there's a summary of the preset (for example "AAC · 256 kbps") and a size estimate: "about 1.9 MB per minute". The button next to the menu shows the preset's settings and leads to **Edit Preset…**.

The five presets that come with the app, and how to make new ones, are explained in [Presets](/en/projects/tonalis/docs/presets).

### Format and quality in the window

If you'd rather pick the format and quality each time, choose **Format and quality** in Settings › Conversion › **In the window**. Instead of the preset menu you get:

- the six formats as side-by-side buttons: **MP3, AAC, ALAC, FLAC, WAV, AIFF** (compressed first, then lossless);
- three menus: **Quality** (bit rate and variable bit rate, or bit depth), **Sample rate**, and **Channels**.

Your choices are remembered between launches. Converting this way doesn't normalize the volume or trim silence, copies the original's tags, and keeps the original file name. Presets are still used by the Studio and by watched folders.

## Automatic or manual start

In Settings › Conversion › **Starting Conversion**:

- **Automatic** (default): files are converted as soon as you drop them.
- **Manual**: dropped files stay in the area in a list ("3 files to convert"). You can add more, remove one with its cross, empty the list with **Clear**, and change the format. Start with **Convert** or <kbd>↩</kbd>.

The Finder's **Convert with Tonalis** service and watched folders always convert right away, even with the manual start.

## Where files go

The menu below the preset ("Save next to the original") chooses the destination:

- **Next to the original** (default): each converted file goes into its original's folder.
- **In a folder**: every file goes into the folder chosen with **Choose Folder…**. With **Recreate dropped subfolders** (on by default, in Settings › Conversion), the subfolders of a dropped folder are recreated in the destination: `Album/CD1/01.flac` becomes `Album/CD1/01.m4a` inside the destination folder.

The converted file's name comes from the preset: usually it's the original name with the new extension.

### Permission for the folder

Because of the macOS sandbox, dropping a file gives access to that file only. The first time Tonalis needs to save next to a file in a new folder, it shows a panel to allow that folder; the permission also covers its subfolders and is kept in Settings › Permissions. If you drop a whole folder, permission is already there and no panel appears. If you cancel the panel, the files in that folder are skipped and the window says so. See [Settings and permissions](/en/projects/tonalis/docs/settings-and-permissions).

## The queue

While converting, the area shows "Converting 8 files", the progress bar, the file being worked on, and **Cancel**. With the manual start, files dropped while the queue is working wait for the **Add to Queue** button. At the end you get **Show in Finder** and **New conversion**.

Below, the **Queue** lists every file:

- the name of the file produced and how its size compares with the original, for example "−53 %"; if the converted file is larger, the percentage is orange;
- for a file that failed, the full error and **Try again**;
- on hover, buttons to show it in the Finder and to open it in the Studio;
- double-clicking a row opens the file in the Studio;
- right-clicking gives **Open in Studio**, **Show in Finder**, **Edit Tags** (of the converted file), **Try again**, **Remove from queue**, and, during conversion, **Cancel**.

At the top of the queue are **Retry Failed** and **Remove Completed**.

Tonalis converts a few files at a time: how many is set in Settings › Conversion › **Simultaneous conversions** (1 to 8; at first half the Mac's cores, between 2 and 6).

## Dock and notification

While converting, the Dock icon shows how many files are left and a progress bar. If Tonalis is behind other apps when it finishes, a notification says how many files are ready and how many failed, with a **Show in Finder** button. Permission for notifications is requested at the first conversion; the notification is turned off with **Notify when conversion finishes** in Settings › Conversion.
