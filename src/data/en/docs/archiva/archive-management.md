---
title: "Exploring and Selective Extraction"
description: "Tree navigation, preview, compact view, app and package inspection (BundleInspector) and drag-and-drop extraction in Archiva."
project: "archiva"
order: 3
section: "User Guides"
---

## Opening an Archive

Open an archive with **Open Archive…** (<kbd>⌘</kbd> <kbd>O</kbd>), by double-clicking it in the Finder, or by dropping it on the welcome window or the Dock icon. At the bottom of the welcome window, under **Recently Opened**, are the last three archives you opened, which reopen with a click; right-click one to show it in the Finder or take it off the list (**Remove from Recents**). When there are more than three recent archives, the **Recent** button in the toolbar lists them all.

## Exploring Without Extracting

With Archiva you don't need to decompress a huge archive to reach a single document:

- **Expandable folders**: open and close folders with the disclosure triangle or the <kbd>→</kbd> / <kbd>←</kbd> keys. <kbd>⌥</kbd>-click the triangle to expand or collapse a whole branch.
- **Expand or collapse all**: <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>→</kbd> and <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>←</kbd> show or fold the entire structure.
- **Sorting**: by name, size, modification date or kind, ascending or descending; folders stay on top (configurable in Settings).
- **Search**: the search field (<kbd>⌘</kbd> <kbd>F</kbd>) instantly filters even tens of thousands of entries; in the results, the matching part of each name is highlighted.
- **Navigation**: Back (<kbd>⌘</kbd> <kbd>[</kbd>), Forward (<kbd>⌘</kbd> <kbd>]</kbd>), Enclosing Folder (<kbd>⌘</kbd> <kbd>↑</kbd>) and Archive Top Level (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>H</kbd>); from the **Go** menu you can also show only password-protected items.

## Preview

When you select a file, the info panel shows its preview:
- images, PDF documents, text and source code are read directly in memory (with libarchive or `7zz e -so`), without writing temporary files to disk;
- other types (documents, video, audio, fonts) go through Quick Look, which only opens real files: Archiva writes a copy to a private temporary folder and deletes it when the preview is no longer needed.

Press <kbd>Space</kbd> or <kbd>⌘</kbd> <kbd>Y</kbd> to open the macOS Quick Look panel, always on a temporary copy. The size limit for images and PDFs is set in Settings (from 10 to 250 MB); images over 250 million pixels are not shown.

## Info Panel

Below the name of the selected item, the info panel (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>I</kbd>) has three buttons:

- **Extract…**: extracts the item to a folder, like **Extract Selection…**;
- **Preview** opens Quick Look on the file; for a folder, **Open** takes its place and shows its contents;
- **Copy Path** (the link icon) copies the item's path inside the archive.

When the panel is narrow, only the icons remain. **Permissions** are written in words, for example "Owner: read and write · Others: read only" (the group appears only when it differs from others); hover over them to see the short form, such as `-rw-r--r--`. Files that can be run, such as programs and scripts, carry the **Executable** label.

With nothing selected, the panel shows the archive summary: number of files and folders, original and compressed size, space saved, and a chart by type. When less than 10% of space is saved, a sentence explains why in place of the bar (for example, that photos, videos, and PDFs are already compressed).

## Compact View

<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>L</kbd> switches from the full view to a small window, with the list in rows and the essential commands: add, convert and verify sit in the header. Creating and converting have their compact version too.

## Inspecting Apps and Packages (`BundleInspector`)

When an archive contains a Mac app (`.app`), an extension (`.appex`), a plug-in, a framework or an installer package (`.pkg`), Archiva reads `Info.plist`, icons and Mach-O headers in memory and shows in the info panel:

- **Identity and version**: icon, version, build, bundle ID, category and minimum macOS version required.
- **Architectures**: whether the binary is for *Apple Silicon* (`arm64`), *Intel* (`x86_64`) or *universal*.
- **Signing**: presence of the code signature (`_CodeSignature`), the notarization ticket and the Mac App Store receipt (`_MASReceipt`).
- **Installer packages (`.pkg`)**: from the XAR index, without extracting anything, title, version, included components, installed size, install location, scripts and signature.

## Drag-and-Drop Extraction

Archiva uses macOS `Transferable` with `FileRepresentation`:

1. Select one or more files in the list (or drag the large icon from the info panel).
2. Drag them to a Finder folder or the Desktop.
3. Extraction happens only when you drop:
   - for protected files, Archiva asks for the password on drop (and asks again if it's wrong);
   - a banner shows extraction progress;
   - extracted files never overwrite files with the same name already there.

## Extraction on Command (<kbd>⌘</kbd> <kbd>E</kbd> and <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>E</kbd>)

With the button at the bottom of the window (**Extract All** or **Extract N Items**, also with <kbd>↩</kbd>), with **Extract…** in the info panel, from the File menu or from the context menu:
- **Extract Selection…** (<kbd>⌘</kbd> <kbd>E</kbd>): extracts only the selected items.
- **Extract All…** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>E</kbd>): extracts the whole archive.
- **Folders**: if the archive has a single item at its root it's extracted directly, otherwise Archiva creates a folder named after the archive (in Settings you can ask for that folder every time).
- **Destination**: in Settings choose whether to ask every time, extract next to the archive or always use a chosen folder, and whether to show the result in the Finder afterwards.
- **Safety**: extraction blocks paths that would escape the destination folder (`..`, symbolic links); on error or cancellation partial files are removed.

### Free Space and Recovering from Errors

Before writing, Archiva checks that the destination has room for the extracted files. On external drives, USB sticks, exFAT or HFS+ volumes and network drives, macOS often reports 0 bytes free even when there is space: Archiva uses the highest of the system's estimates and, if none is useful, skips the check instead of blocking the extraction.

If an extraction fails, a banner shows the full message and offers a fix that depends on the error:

- **not enough space**: **Choose Another Folder…** or **Extract Anyway**, which extracts without checking the space, for when the system's estimate is wrong (if the disk really fills up, the extraction stops with an error);
- **a folder that can't be written to**: **Choose Another Folder…**;
- **a passing read or write error**: **Try Again**, with the same destination;
- **a damaged or unsupported archive**: just the message, since trying again wouldn't change anything.

When an edit, a verification, a conversion or a creation fails, the banner also shows the full message, which you can select and copy.
