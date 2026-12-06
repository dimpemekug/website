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

While converting, the area shows "Converting 8 files", how many are done ("4 of 8"), the progress bar, and how long is left ("about 40 s left"; in the first few seconds "Estimating time left…"). Below are the files being worked on, each with its own small bar (beyond three, "and 2 more in progress"), and **Cancel**. With the manual start, files dropped while the queue is working wait for the **Add to Queue** button.

At the end the area says how many files are ready and how much space they saved, for example "58 MB smaller · −53 %" (orange if the files grew), with **Show in Finder** and **New conversion**. Below, the **Drag the files from here** pill takes all the converted files at once to the Finder, Music, Mail, or another app.

Below, the **Queue** lists every file. It's open at first and Tonalis remembers if you close it; when closed, its header sums up how many files are done, failed, and still to do. Making the window larger lets the list grow until it shows every file. During conversion the list scrolls by itself to the files being worked on, except while the pointer is over it.

The pills at the top filter the list, each with its count: **All**, **To Do** (waiting or converting), **Failed** (cancelled ones included), and **Done**. At the end, the "2 failed" button opens the queue already filtered on the failed files.

For each file the row shows:

- the name of the file produced, from which format to which, and how its size compares with the original, for example "FLAC → AAC · 13.7 MB → 6.4 MB · −53 %"; if the converted file is larger, the percentage is orange. The source format comes from the extension: an `.m4a` file shows as "M4A", whether it's AAC or Apple Lossless;
- a completed row can be dragged to the Finder or another app, to copy the converted file there;
- for a waiting file, its place in line ("Waiting · #3"); for one being converted, the progress bar;
- for a file that failed, the error on one line (the full text is in the tooltip) and **Try again**;
- on hover, buttons to show it in the Finder and to open it in the Studio.

You can select several rows with <kbd>⌘</kbd> or <kbd>⇧</kbd> and a click, and act on all of them at once:

- **double-click** or <kbd>↩</kbd>: opens the selected files in the Studio;
- **space bar**: Quick Look, as in the Finder (of the converted file if there is one, otherwise of the original);
- <kbd>⌫</kbd>: removes the finished files in the selection from the queue; the ones still to do stay;
- **right-click**: **Open in Studio** (with a single file), **Show in Finder** and **Edit Tags** (of the converted files), **Copy Error** (with a single failed file), **Try again**, **Cancel**, and **Remove from queue**, depending on the state of the selected files.

Files dropped onto the list are added as they are on the drop area. At the top of the queue there are also **Retry Failed** and **Remove Completed**.

Tonalis converts a few files at a time: how many is set in Settings › Conversion › **Simultaneous conversions** (1 to 8; at first the Mac's performance cores minus one, between 2 and 8).

## Dock and notification

While converting, the Dock icon shows how many files are left and a progress bar. If Tonalis is behind other apps when it finishes, a notification says how many files are ready and how many failed, with a **Show in Finder** button. Permission for notifications is requested at the first conversion; the notification is turned off with **Notify when conversion finishes** in Settings › Conversion.
