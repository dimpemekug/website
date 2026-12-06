---
title: "Settings and permissions"
description: "Every Tonalis setting, tab by tab: theme, language, startup, window, destination, simultaneous conversions, notifications, and allowed folders."
project: "tonalis"
order: 8
section: "Reference"
---

Settings open with **Tonalis › Settings…** (<kbd>⌘</kbd> <kbd>,</kbd>) or from the menu bar menu. They have five tabs.

## General

| Setting | Values | Default |
| :--- | :--- | :--- |
| **Theme** | System, Light, Dark | System |
| **Language** | System, Italiano, English | System |
| **Show Tonalis in the menu bar** | on, off | on |
| **Open Tonalis at login** | on, off | off |

- **Theme** changes every window right away; "System" follows the appearance chosen in System Settings.
- **Language** applies from the next launch: Tonalis offers **Relaunch now** or **Later**. "System" uses the Mac's language.
- With the menu bar icon, or with a watched folder, Tonalis stays open even when you close the window. See [Finder, menu bar, and Dock](/en/projects/tonalis/docs/finder-menu-bar-and-dock).

## Conversion

| Setting | Values | Default |
| :--- | :--- | :--- |
| **In the window** | Presets, Format and quality | Presets |
| **Starting Conversion** | Automatic, Manual | Automatic |
| **Save converted files** | Next to the original, In a folder | Next to the original |
| **Recreate dropped subfolders** | on, off | on |
| **Simultaneous conversions** | 1 to 8 | the Mac's performance cores minus one, between 2 and 8 |
| **Notify when conversion finishes** | on, off | on |

- **In the window**: with **Presets** the window shows the preset menu, with **Format and quality** the format buttons and the quality, sample rate, and channel menus.
- **Starting Conversion**: with **Manual**, dropped files wait for the **Convert** button. The Finder service and watched folders always convert right away.
- **In a folder** asks for the folder right away; you change it later with **Choose…**. **Recreate dropped subfolders** appears only with this choice.
- **Simultaneous conversions**: more conversions at once finish sooner, but use more processor.

How these choices work is explained in [Converting files](/en/projects/tonalis/docs/converting-files).

## Presets

The preset list and editor: see [Presets](/en/projects/tonalis/docs/presets).

## Watched Folders

Folders that convert on their own: see [Watched folders](/en/projects/tonalis/docs/watched-folders).

## Permissions

Tonalis runs in the macOS sandbox: it can read the files you drop or choose, but to write to a folder it needs your permission. It asks with a system panel the first time it saves to a new folder (next to the original, in a fixed destination, in a watched folder) and remembers it, even after a restart.

The **Permissions** tab lists the **Allowed Folders**. Tonalis can save to these folders and their subfolders without asking again. For each folder:

- the magnifier button shows it in the Finder;
- **Remove** takes the permission away: Tonalis will ask again the next time it needs to save there;
- if the folder is already included in another one on the list, a note says so ("Already included in "Music": you can remove it").

With **Add Folder…** you can grant permission in advance, for example to the Music folder, so Tonalis doesn't ask anything for the files inside it.
