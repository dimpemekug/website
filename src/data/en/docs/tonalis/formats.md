---
title: "Formats"
description: "The formats Tonalis reads and writes: AAC, Apple Lossless, FLAC, WAV, AIFF, and MP3, with the bit rates, bit depths, sample rates, channels, and tags of each."
project: "tonalis"
order: 9
section: "Reference"
---

## Output formats

| Format | Extension | Quality | Sample rates (kHz) | Channels |
| :--- | :--- | :--- | :--- | :--- |
| **AAC** | `.m4a` | 96, 128, 192, 256, 320 kbps; variable bit rate | 22.05 · 32 · 44.1 · 48 | up to 8 |
| **MP3** | `.mp3` | 96, 128, 160, 192, 256, 320 kbps; variable bit rate | 32 · 44.1 · 48 | mono or stereo |
| **Apple Lossless** | `.m4a` | 16 or 24 bits | 22.05 to 192 | up to 8 |
| **FLAC** | `.flac` | 16 or 24 bits | 22.05 to 192 | up to 8 |
| **WAV** | `.wav` | 16, 24, or 32 bits | 22.05 to 192 | up to 8 |
| **AIFF** | `.aiff` | 16 or 24 bits | 22.05 to 192 | up to 8 |

The sample rates of the lossless formats are 22.05, 32, 44.1, 48, 88.2, 96, 176.4, and 192 kHz. With **Same as original**, if the file's sample rate isn't one of the format's, Tonalis uses the closest (the higher one when two are equally close).

- **AAC and MP3** are lossy: the file is smaller, but part of the sound is lost. For music on an iPhone, AAC at 256 kbps is a good choice; for maximum compatibility with older players, MP3.
- **Apple Lossless and FLAC** are lossless: the sound stays identical to the original and the file usually weighs a little more than half a WAV. Apple Lossless is the format of Music on the Mac and iPhone; FLAC is the most common elsewhere.
- **WAV and AIFF** are uncompressed: they're the formats of audio and video editing software.

MP3 files are created with the LAME 4.0 encoder; the other formats with Core Audio, the audio engine of macOS.

## The size estimate

Below the preset menu Tonalis estimates how much a minute of converted audio weighs: "about 1.9 MB per minute". For AAC and MP3 the estimate comes from the bit rate. For lossless formats it also depends on sample rate and channels: if the preset keeps the sample rate or the channels of the original, the estimate assumes CD audio, 44.1 kHz stereo ("about … per minute with CD audio"). For FLAC and Apple Lossless the estimate counts on compression to about 60 %, which in practice varies with the music.

In the Studio, next to **Export…**, the estimate is for the open file and the chosen part.

## Input formats

Tonalis reads the formats macOS reads: WAV, AIFF, CAF, M4A (AAC and Apple Lossless), M4B, M4R, MP3, MP2, MP1, FLAC, AC3, E-AC3, AMR, AU, SD2, 3GP, and others.

From **MOV, MP4, and M4V** videos it takes only the audio: when it can, it copies the track without re-encoding it, otherwise it decodes it, and then converts it like an audio file.

## Tags in converted files

With **Copy metadata and artwork** on in the preset, title, artist, album, album artist, composer, genre, year, track and disc with their totals, BPM, comment, lyrics, copyright, and artwork carry over to the converted file, in every format:

| Format | How tags are written |
| :--- | :--- |
| MP3 | ID3 |
| AAC and Apple Lossless (`.m4a`) | iTunes atoms |
| FLAC | Vorbis comments |
| WAV | LIST/INFO and ID3 |
| AIFF | ID3 |

To change tags without converting, see [Tags and artwork](/en/projects/tonalis/docs/tags-and-artwork).
