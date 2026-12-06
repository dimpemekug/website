---
title: "Tonalis"
seoTitle: "Tonalis: Audio Converter for Mac (MP3, AAC, FLAC)"
applicationCategory: "MultimediaApplication"
seoDescription: "Convert audio on your Mac to MP3, AAC, FLAC, WAV, and AIFF, with presets, loudness normalization, tags, and watched folders. Free, with no ads."
description: "Audio converter for Mac: drop files or folders, pick a preset, and get MP3, AAC, Apple Lossless, FLAC, WAV, or AIFF, with normalized loudness, tags, and artwork. A Studio to trim and listen, and watched folders. Free, with no ads or in-app purchases."
pubDatetime: 2026-12-04T00:00:00+01:00
draft: false
tags: ["macOS", "desktop", "audio", "privacy"]
storeStatus: "coming-soon"
privacyDataTypes: "the audio and video files you choose to convert, open in the Studio, or edit the tags of, their metadata (title, artist, album, artwork, and the other tags), the files that arrive in watched folders, the files created or changed at your request, and the app's preferences and presets"
privacyStorageNote: "Files are read, analyzed, and converted entirely on your Mac: Tonalis doesn't connect to the Internet and no data reaches the developer. Preferences, presets, and allowed folders stay in the app's container."
privacyUpdatedAt: "December 4, 2026"
privacyUrl: "/en/projects/tonalis/privacy/"
---

## What is Tonalis?

Tonalis converts audio files on your Mac. Drop them into the window, pick a preset, and find the converted files next to the originals or in the folder you prefer, without ever overwriting the files already there. For a single file there's the Studio, where you trim, add fades, and listen to the result before exporting it. Everything happens on your Mac: Tonalis doesn't connect to the Internet.

## Key Features

- **Drop and convert**: single files or whole folders, subfolders included, converted a few at a time; the queue shows progress and time left, with filters to find the files to do, failed, or done, errors with Try Again, how each file's size compares with the original, and the space saved; converted files can be dragged to the Finder or another app
- **Automatic or manual start**: files start as soon as you drop them, or wait for the Convert button, so you can add more and change the format before you begin
- **Six output formats**: AAC, Apple Lossless, FLAC, WAV, AIFF, and MP3 (with the LAME encoder); input from the formats macOS can read and the audio of MOV, MP4, and M4V videos
- **Your choice of quality**: constant or variable bit rate, sample rate, bit depth, and channels, from mono to stereo; with an estimate of how much a minute of converted audio takes
- **Ready-made presets**: iPhone and Music, Podcast, Lossless archive, Maximum compatibility, and Video editing, plus the ones you make
- **The right volume**: normalization to the loudness you choose (from −24 to −9 LUFS, measured to EBU R128) without letting the peak go above −1 dBFS, and trimming of silence at the start and end
- **File names from pieces**: original name, date, preset name, format, tags such as track, artist, and title, and your own text
- **Studio**: a waveform with start, end, and fades you can drag or type, zoom up to 64×, looped playback of the selection, undo, integrated loudness, peak, and edge silence; A/B listening between the original and the preset's result before you export
- **Tags and artwork**: title, artist, album, track, disc, composer, BPM, lyrics, and artwork carry over to the converted file, in every format
- **Tag editing without converting**: in MP3, M4A, FLAC, WAV, and AIFF, without touching the audio and with Restore Original; a whole album at once, in a list with artwork and sortable columns, with track numbering and tags taken from file names
- **Tag rules in presets**: for example "Genre becomes Podcast" or the album taken from the folder name
- **Watched folders**: audio files that arrive in a folder are converted automatically with that folder's preset; Tonalis waits until the copy has finished, shows how many files each folder has converted, and originals stay, move aside, or go to the Trash
- **Always at hand**: a menu bar icon, "Convert with Tonalis", "Open in Tonalis Studio", and "Edit Tags with Tonalis" in the Finder's contextual menu, progress on the Dock icon, and a notification when it's done
- **Private**: no account and no Internet connection; the folders Tonalis can access are listed in Settings and you remove them with one click
- **Light, dark, or system appearance**: interface in English and Italian
- **No subscription**: free, with no ads and no in-app purchases

## Platforms

Available on **macOS** 26 Tahoe or later, for Macs with Apple silicon only.

## LAME License

Tonalis creates MP3 files with [LAME](https://lame.sourceforge.io/) 4.0, distributed under the GNU LGPL and included in the app as a separate library. It's built from the [original source code](https://downloads.sourceforge.net/project/lame/lame/4.0/lame-4.0.tar.gz) with small changes that only fix compiler and static analyzer warnings and don't change how LAME works: they're in the file [tonalis-changes.patch](/en/projects/tonalis/tonalis-changes.patch), to apply with `patch -p1` in the `lame-4.0` folder. The license text is in the app, under Help › LAME License.
