---
title: "Presets"
description: "Tonalis presets: the five that come with the app, how to make new ones, loudness normalization, silence trimming, tag rules, and file names."
project: "tonalis"
order: 3
section: "Converting"
---

A preset is a conversion recipe: format, quality, sound processing, tags, and file name. It's used by the main window (the **Convert to** menu), the Studio, and watched folders. Presets are edited in **Settings › Presets**.

## Built-in presets

| Preset | Format | Quality | Other |
| :--- | :--- | :--- | :--- |
| **iPhone and Music** | AAC | 256 kbps | original sample rate and channels |
| **Podcast** | MP3 | 128 kbps | 44.1 kHz, mono, normalized to −16 LUFS, silence trimmed, rule "Genre becomes Podcast" |
| **Lossless archive** | FLAC | 24-bit | original sample rate and channels |
| **Maximum compatibility** | MP3 | 320 kbps | 44.1 kHz, stereo |
| **Video editing** | WAV | 24-bit | 48 kHz, stereo |

Built-in presets can be edited and renamed, but not deleted: **Restore original values**, at the bottom of the editor, puts them back as they were.

## Creating, deleting, and ordering

- The **+** button below the list creates a new preset by copying the selected one ("Podcast copy").
- The **−** button deletes the selected preset (only the ones you made).
- Drag presets in the list to change their order, which is also the order of the **Convert to** menu.

Every change is saved right away. At the top of the editor you choose the preset's symbol and name.

## Format

- **Format**: AAC, Apple Lossless, FLAC, WAV, AIFF, or MP3.
- **Bit rate** (AAC and MP3): from 96 to 320 kbps. **Variable bit rate (VBR)** lets the bit rate change with the music, around the chosen value.
- **Bit depth** (lossless formats): 16 or 24 bits; WAV also 32 bits.
- **Sample rate**: **Same as original** or a fixed value among those the format can write. If the original's sample rate isn't one of them, Tonalis uses the closest.
- **Channels**: **Same as original**, **Stereo**, or **Mono**. MP3 goes up to two channels.

When you change format, values the new format doesn't accept move to the closest allowed one. The values for each format are in [Formats](/en/projects/tonalis/docs/formats).

## Processing

### Normalize loudness

With **Normalize loudness** on, Tonalis measures the file's integrated loudness (to EBU R128, in LUFS) and raises or lowers the volume to reach the value set with the **Loudness** slider: from −24 to −9 LUFS, in steps of 1. When you turn it on the value is −16 LUFS, the one usually used for podcasts.

The gain stops before the sample peak goes above **−1 dBFS**: Tonalis doesn't compress or limit the sound. A file with very high peaks can therefore stay below the chosen loudness. The [Studio](/en/projects/tonalis/docs/studio) shows loudness and peak before and after.

### Remove silence at the start and end

Removes silence at the edges of the file: everything below −50 dBFS before the first sound and after the last, keeping a 0.05-second margin. Silence in the middle of the file stays.

## Tags

**Copy metadata and artwork** carries the original's tags over to the converted file: title, artist, album, track, disc, composer, BPM, lyrics, artwork, and the rest. It works with every output format.

### Tag rules

Rules change the tags of every file converted with the preset, from the Finder and watched folders too. **Add Rule** adds a row with three parts: the field, the action, and, when needed, the value.

- **becomes**: the field takes the text you type next to it, for example "Genre becomes Podcast".
- **takes the folder name**: the field takes the name of the folder that contains the file, for example the album from a "Live 2024" folder. Not available for number fields.
- **is removed**: the field is emptied. For **Artwork** it's the only possible action.

Rules are applied in order: if two touch the same field, the last one wins. The button at the right of each row removes it.

## File name

The **Parts** make up the converted file's name. Add them with **+** and remove them with their cross:

- **Original name**: the source file's name, without extension.
- **Date**: the date of the conversion, in the form 2026-12-04.
- **Preset name** and **Format** (for example "MP3").
- **Tags**: Track, Disc, Artist, Title, Album, Album Artist, Year, Genre. The track always has two digits ("03"); with no title the original name is used; other missing tags are left empty.
- The separators **Underscore "_"**, **Hyphen "-"** (with a space before and after), and **Space**.

The **Example** row shows the result with a sample file. The characters "/" and ":" become "-". The extension comes from the format.
