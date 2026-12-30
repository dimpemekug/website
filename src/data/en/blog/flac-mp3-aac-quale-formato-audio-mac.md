---
title: "FLAC, MP3, or AAC: Which Audio Format to Use on a Mac"
description: An album in FLAC that Music won't open, a USB stick for a car stereo that only reads MP3, an archive to keep without loss. The differences between AAC, MP3, Apple Lossless, FLAC, and WAV, which to use when, and how to convert on a Mac without losing quality.
seoDescription: "AAC, MP3, FLAC, Apple Lossless, and WAV compared: which audio format to use on a Mac for iPhone, archiving, the car, and editing, and how to convert losslessly."
pubDatetime: 2026-12-04T08:00:00Z
related:
  - tagliare-video-senza-ricodifica-mac
  - convertire-heic-jpeg-mac-iphone
  - vecchio-kindle-senza-kindle-store-2026
relatedProjects:
  - tonalis
sources:
  - title: "RFC 9639: Free Lossless Audio Codec (FLAC)"
    publisher: "IETF"
    url: "https://www.rfc-editor.org/rfc/rfc9639.html"
  - title: "mp3"
    publisher: "Fraunhofer IIS"
    url: "https://www.iis.fraunhofer.de/en/ff/amm/consumer-electronics/mp3.html"
  - title: "Convert a song to a different file format on your Mac with the Apple Music app"
    publisher: "Apple"
    url: "https://support.apple.com/en-us/108961"
  - title: "About lossless audio in Apple Music"
    publisher: "Apple"
    url: "https://support.apple.com/en-us/118295"
  - title: "Lossless audio and ultra-low latency audio come to AirPods Max"
    publisher: "Apple"
    url: "https://www.apple.com/newsroom/2025/03/lossless-audio-and-ultra-low-latency-audio-come-to-airpods-max/"
tags:
  - macos
  - audio
  - content-creation
draft: false
---

You bought an album in FLAC from an independent music store, and the Music app on your Mac ignores it. You need a USB stick for a car stereo that only plays MP3. You want to rip your old CDs once, without having to do it again in ten years. Three different problems, one question behind them: which audio format to use. The answer depends on where you'll listen to the files, and on one simple rule worth remembering: quality lost in a conversion never comes back.

<figure>
  <img
    src="https://images.unsplash.com/photo-1484704849700-f032a568e944?w=1200&q=80"
    alt="Headphones with metal ear cups and a brown leather headband resting on a table, with the cable in the foreground"
    width="1200"
    height="800"
  />
  <figcaption class="text-center">
    The same song can take 2 MB or 10 MB per minute: the difference is in the format, not always in what you hear.
  </figcaption>
</figure>

## Three families of formats

The most common audio formats fall into three groups, and it pays to think about the group before the name.

1. **Lossy: AAC and MP3.** They remove the parts of the sound the ear notices least, which cuts the size a lot. A minute of AAC at 256 kbps takes about 1.9 MB. What's removed can't be recovered.
2. **Lossless compressed: Apple Lossless and FLAC.** They work like a ZIP file for audio: the file is smaller, but once decompressed the sound is identical, bit for bit, to the original. They usually weigh a little more than half a WAV, depending on the music.
3. **Uncompressed: WAV and AIFF.** They hold the audio as it is. A minute of CD audio, 44.1 kHz at 16 bits in stereo, takes about 10 MB.

AAC and Apple Lossless both use the `.m4a` extension: the file name doesn't tell you whether anything was lost, so check the format in the file's information.

## Which to choose, case by case

1. **For listening on iPhone and in Music: AAC at 256 kbps.** It's the format of iTunes Store songs and the one Music uses by default when it imports a CD. For almost everyone it's indistinguishable from the original, and a whole library fits comfortably on a phone. If space isn't a problem, Apple Lossless works everywhere in the Apple ecosystem.
2. **For the archive: FLAC or Apple Lossless.** This is the copy you'll start from for every future conversion. FLAC is the most common lossless format outside the Apple world and it's open: since December 2024 it's also an IETF standard, RFC 9639, which helps keep it readable for the long term. Apple Lossless sounds the same and goes straight into Music.
3. **For the car and older players: MP3.** Practically everything plays it, from a fifteen-year-old car stereo to a digital photo frame. On April 23, 2017, Fraunhofer and Technicolor ended the MP3 licensing program, so you can use it without a second thought. At 256 or 320 kbps, in a car, you won't hear the difference from AAC.
4. **For editing: WAV or AIFF.** Audio and video editing software works best with uncompressed files, often at 48 kHz and 24 bits, the standard rate for video. They're large, but you only need them while you work.

## The FLAC problem on a Mac

Music, Apple's app, doesn't import FLAC files: it ignores them without even an error message. As a result it doesn't sync them to an iPhone either. Third-party players can read FLAC, but if you want all your music in Music, the cleanest route is to convert FLAC to Apple Lossless. Both are lossless, so nothing is taken away in the process: the sound stays identical, only the container changes.

## Rules for not losing quality

1. **There's no going back.** Converting an MP3 to FLAC or WAV improves nothing: Apple says so in its own instructions. The file gets bigger, but it holds the same degraded sound as before.
2. **Avoid going from one lossy format to another.** From MP3 to AAC, or from AAC to a lower-bit-rate MP3, each conversion adds its own losses to the earlier ones.
3. **Always start from the best copy.** If you have a lossless original, convert from that. Apple itself recommends re-importing music from the original source rather than converting an already compressed file.
4. **Remember Bluetooth.** AirPods, like wireless Beats, receive audio as AAC over Bluetooth, which doesn't carry lossless audio. AirPods Max with USB-C play lossless audio, up to 24 bits and 48 kHz, but only when connected with a cable, thanks to an April 2025 update. A FLAC archive still makes sense, but over wireless headphones the difference doesn't reach your ears.
5. **Check the tags.** Title, artist, album, track number, and artwork should carry over to the converted file, or you'll end up with a library full of "Track 01" with no pictures.

> **Tip:** before converting your whole library, try a blind test. Convert a song you know well to AAC at 256 kbps, ask someone to play you the original and the copy in random order on your headphones, and try to guess which is which. If you can't, you've found the right format for everyday listening, and you'll save most of the space.

## How to convert on a Mac

Music can convert the songs in its library: in Music › Settings › Files › Import Settings choose the format (AAC, AIFF, Apple Lossless, MP3, or WAV), then select the songs and use File › Convert › Create Version. It's fine for a few songs, but it has limits: it only works on files already in the library, it doesn't open FLAC, and it uses one format at a time, the one in the import settings.

For whole folders, FLAC included, you need a converter. [Tonalis](/en/projects/tonalis/), for example, is an audio converter for Mac: drop an album's folder, choose among AAC, MP3, Apple Lossless, FLAC, WAV, and AIFF, and the converted files land next to the originals, with tags and artwork, without overwriting anything. Before converting you can listen to the result and compare it with the original. The same principle applies to video: as explained in the guide on [how to trim a video without re-encoding](/en/posts/tagliare-video-senza-ricodifica-mac/), the fewer times you re-encode, the better.

## What to keep in mind

There's no best format overall, but there is a good habit: keep a lossless copy of what you care about, in FLAC or Apple Lossless, and make the compressed versions for your phone, your car, or a USB stick from that. Headphones, speakers, and services will change, and from a lossless archive you can always get whatever format tomorrow needs. From an MP3, there's no way back.
