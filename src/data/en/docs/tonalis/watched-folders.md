---
title: "Watched folders"
description: "Tonalis watched folders: audio files that arrive in a folder are converted automatically with its preset. Options, originals, and subfolders."
project: "tonalis"
order: 6
section: "Automation"
---

A watched folder automatically converts the audio files that arrive in it, with the preset chosen for that folder. It's useful for example for a folder where you copy recordings from a recorder, or where another app saves its files.

## Adding a folder

In **Settings › Watched Folders**, click **Add Folder…** and choose the folder. Tonalis starts watching it right away, with the preset selected at that moment in the main window.

Files already in the folder are left as they are. To convert those too, use **Convert Existing Files**.

## Options for each folder

Each folder has its own section, headed by the folder's name with the path of the folder that contains it below:

- **Watch this folder**: turns the folder on and off without removing it. A folder that's off shows only this switch and the buttons at the bottom; the other options come back when you turn it on again.
- **Activity**: how many files the folder has converted since Tonalis opened and which was the last, for example "12 files converted · last: Interview.wav, 10 minutes ago". The count isn't saved and starts again every time the app opens.
- **Preset**: the preset to convert with.
- **Include subfolders**: off by default. When on, Tonalis also converts files that arrive in subfolders.
- **Converted files**: **In the "Converted" subfolder** (default) or **In another folder…**. The other folder can't be the watched folder or one of its subfolders, or converted files would be converted again.
- **After conversion, originals**: **Stay where they are** (default), **Move to "Originals"** (a subfolder), or **Move to the Trash**. Tonalis never permanently deletes a file: you can recover it from the Trash until you empty it.

The buttons at the bottom of the section are **Convert Existing Files** (for folders that are on only), **Show in Finder**, and **Remove**, which stops watching the folder (the files stay where they are).

The "Converted" and "Originals" subfolders take their names in the app's language at the time you add the folder. Tonalis doesn't look at the files inside them. If files arrive in subfolders, the same subfolders are recreated inside "Converted" and "Originals".

## When a file has arrived

Tonalis waits until a file has finished copying before converting it: it considers a file arrived when its size and modification date stay the same for 2 seconds. A large file copied from an external disk or over the network therefore starts only when the copy is done.

## When it works

Watched folders work as long as Tonalis is open, even with just the menu bar icon: with an active watched folder, Tonalis stays open when you close the window. Files that arrived while the app was closed count as already there: to convert them, use **Convert Existing Files**. To keep Tonalis always ready, turn on **Open Tonalis at login** in Settings › General.

Watched folders always convert right away, even with the main window's manual start, and use the folder's destination, not the window's.

## Pausing

**Pause all folders**, at the top of the tab, stops every folder at once. The same switch is in the menu bar menu (**Pause All**), with an item to turn each folder on and off.

## Permission

To watch a folder and write inside it, Tonalis needs the sandbox permission, which it asks for when you add the folder. If the permission is missing (for example because you removed it in Settings › Permissions), **Permission missing** appears next to the path, with an **Allow…** button.
