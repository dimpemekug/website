---
title: "Finder, menu bar, and Dock"
description: "Using Tonalis without opening its window: the services in the Finder's contextual menu, Open With, the Dock icon, the menu bar, and opening at login."
project: "tonalis"
order: 7
section: "Automation"
---

## The Finder's contextual menu

When you right-click a file in the Finder, under **Quick Actions** or **Services**, Tonalis adds three items:

| Item | On | What it does |
| :--- | :--- | :--- |
| **Convert with Tonalis** | audio files, videos, folders | Converts right away with the preset (or format) and destination chosen in the window, even with the manual start |
| **Open in Tonalis Studio** | audio and video files | Opens the file in the [Studio](/en/projects/tonalis/docs/studio) |
| **Edit Tags with Tonalis** | audio files, folders | Opens files and folders in the [Tags window](/en/projects/tonalis/docs/tags-and-artwork) |

The items work even when Tonalis is closed: the app opens on its own. macOS registers the services when Tonalis is in the Applications folder; if you don't see them, check that they're turned on in System Settings › Keyboard › Keyboard Shortcuts › Services.

## Open With and the Dock

- **Open With › Tonalis** in the Finder opens the file in the Studio. Tonalis doesn't become the default app for audio files: it's listed among the alternatives.
- A file dragged onto the **Tonalis icon in the Dock** opens in the Studio.
- During a conversion, the Dock icon shows how many files are left and a progress bar.

## The menu bar

The Tonalis icon in the menu bar is on by default; during a conversion it becomes filled. Its menu contains:

- the status: "Converting 4 files · 52%" with **Cancel All**, or "No conversions in progress";
- **Open Tonalis**, **Convert Files…**, and **Open in Studio…**;
- if there are [watched folders](/en/projects/tonalis/docs/watched-folders), an item to turn each one on and off, and **Pause All**;
- **Settings…** and **Quit Tonalis**.

With the menu bar icon, or with an active watched folder, Tonalis stays open even when you close the last window. The icon is turned off with **Show Tonalis in the menu bar** in Settings › General.

## Opening Tonalis at login

**Open Tonalis at login**, in Settings › General, is off by default. When on, Tonalis opens when you log in to your account on the Mac, so watched folders work from the start. Turn it off with the same setting or in System Settings › General › Login Items.

## Notifications

If Tonalis is behind other apps when a conversion ends, a notification says how many files are ready and how many failed, with **Show in Finder**. Turn it off with **Notify when conversion finishes** in Settings › Conversion, or in System Settings › Notifications.
