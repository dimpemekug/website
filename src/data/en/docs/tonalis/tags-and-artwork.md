---
title: "Tags and artwork"
description: "How Tonalis reads and writes tags: the Studio panel, the Tags window for a whole album, tags from file names, track numbering, and artwork."
project: "tonalis"
order: 5
section: "Studio and Tags"
---

Tonalis handles tags in two ways: it carries them over to converted files (see [Presets](/en/projects/tonalis/docs/presets)) and it edits them in files you already have, without converting them. Everything happens on your Mac: there's no online tag lookup.

## The fields

- **Track**: Title, Artist, Album, Album Artist, Composer, Genre, Year, Track "of" total tracks, Disc "of" total discs, BPM.
- **More**: Comment, Lyrics, Copyright.
- **Artwork**.

## Where they're saved

Tonalis rewrites tags without touching the audio in **MP3, M4A, FLAC, WAV, and AIFF**:

- in MP3 files it writes ID3v2.4 tags and updates the old ID3v1 tag, if the file had one;
- tags Tonalis doesn't handle (for example ReplayGain or MusicBrainz) stay in the file, as do Finder tags and the creation date.

Other formats (M4B, videos, and less common ones) are read only: their tags carry over to converted files, but can't be saved to the original. In the Tags window these files have an icon that says so.

Known limits: compressed or encrypted ID3 frames are lost when the file is rewritten; APEv2 tags are left as they are.

## In the Studio

The **Tags** button (<kbd>⌘</kbd> <kbd>I</kbd>) opens the panel with the tags of the open file on the right.

- **Save to File** (<kbd>⌘</kbd> <kbd>S</kbd>) writes the tags to the file, without re-encoding the audio.
- **Revert Changes** puts the tags back as they are in the file.
- **Restore Original** puts the file back as it was before the first save.
- When you export, the exported file gets the panel's tags, even if you didn't save them.

Closing the Studio with unsaved tags doesn't ask for confirmation: the changes are lost.

## The Tags window

For several files at once, for example a whole album, open the Tags window:

- **File › Edit Tags…** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>T</kbd>);
- the Finder's **Edit Tags with Tonalis** service;
- **Edit Tags** in the contextual menu of a converted file, in the queue.

Drag files or whole folders into the window, or use **Add Files…**. On the left is the list with an artwork thumbnail, track number, title, artist, album, and file name; on the right, the tags of the selected files. Clicking a column header sorts the list (by track: first all the tracks of disc 1, then disc 2); right-clicking the header lets you also show the **Genre** and **Year** columns.

### Several files at once

Select several files with <kbd>⌘</kbd> or <kbd>⇧</kbd> and a click. Where the files have different values, the field shows "Multiple values"; a field you type applies to every selected file. The other fields stay as they were in each file.

In the toolbar:

- **Tags from File Name**: fills the tags of the selected files from their names, following a pattern: "Track - Title", "Track Title", "Track. Title", "Artist - Title", "Track - Artist - Title", or "Artist - Album - Track - Title". Track and year must be digits; files whose names don't follow the pattern are left as they are.
- **Number Tracks**: numbers the selected files in list order, 1, 2, 3…, and writes the total. If you sorted the list by a column, that order counts.
- **Revert Changes**: puts the tags of the selected files back as they were.
- **Save** (<kbd>⌘</kbd> <kbd>S</kbd>): writes the changed tags to the files.

Right-clicking a file gives **Show in Finder**, **Open in Studio**, **Revert Changes**, **Restore Original**, and **Remove from List** (also with <kbd>⌫</kbd>). If you remove files with unsaved changes, Tonalis asks for confirmation.

## Artwork

The **Artwork** panel shows the image with its size and weight. To change it:

- drag an image onto the panel, or use **Choose…**;
- from the menu next to it: **Paste**, **Resize** to 600 × 600, 1400 × 1400, or 3000 × 3000 px (the image is never enlarged), **Save Artwork…** to a file, **Remove Artwork**.

With several files selected, the new artwork goes into all of them; if they had different artwork, the panel says so.

## Restore Original

The first time you save a file's tags, Tonalis keeps a copy of it in its own container. **Restore Original** puts that copy back as long as the Studio or the app stays open; when they close the copy is deleted, and from then on the tags are changed like any others.

Saving prepares the new file in a temporary folder and then copies it over the old one: for the Finder it stays the same file, with its tags and aliases.
