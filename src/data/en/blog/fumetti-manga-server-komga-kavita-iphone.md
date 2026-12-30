---
title: "Comics and manga from your own server on iPhone and iPad: Komga, Kavita or Jellyfin"
seoTitle: "Komga, Kavita or Jellyfin: comics from your server on iPhone"
description: A collection of comics and manga as CBZ files on a NAS or an old computer can be read anywhere, without copying the files to every device. What Komga, Kavita and Jellyfin do, which to pick and how to read on iPhone and iPad.
seoDescription: "Read comics and manga from your NAS on iPhone and iPad: what Komga, Kavita and Jellyfin do, how OPDS works and how to reach your server from outside."
pubDatetime: 2026-12-18T09:00:00Z
related:
  - backup-iphone-webdav-s3
  - local-first-app-offline-sincronizzazione-2026
  - vecchio-kindle-senza-kindle-store-2026
relatedProjects:
  - legendum
sources:
  - title: "Read with any OPDS reader"
    publisher: "Komga"
    url: "https://komga.org/docs/guides/opds/"
  - title: "Read with Kobo"
    publisher: "Komga"
    url: "https://komga.org/docs/guides/kobo/"
  - title: "OPDS"
    publisher: "Kavita"
    url: "https://wiki.kavitareader.com/guides/features/opds/"
  - title: "Kavita+"
    publisher: "Kavita"
    url: "https://wiki.kavitareader.com/kavita+/"
  - title: "Books"
    publisher: "Jellyfin"
    url: "https://jellyfin.org/docs/general/server/media/books/"
tags:
  - mobile
  - open-source
  - privacy
draft: false
---

Anyone with a digital collection of comics and manga soon ends up with hundreds of CBZ and CBR files scattered across a computer, an external drive and the NAS. Copying them to an iPhone and iPad by hand eats storage, and you lose your place every time you switch devices. A **reading server** fixes this: it keeps the files in one place, sorts them into series with covers, and sends them to your reading app when needed, remembering where you left off. The three most popular are Komga, Kavita and Jellyfin, and all three are free and open source.

<figure>
  <img
    src="https://images.unsplash.com/photo-1601639426179-45168809390a?w=1200&q=80"
    alt="Shelves in a Japanese bookstore full of manga volumes, sorted by series with colorful spines"
    width="1200"
    height="900"
  />
  <figcaption class="text-center">
    A reading server does for files what a shelf does for volumes: it keeps them in order, series by series.
  </figcaption>
</figure>

## What a reading server does

A reading server is a program that runs all the time on a device at home: a NAS, a mini PC, a Mac that stays on. You point it at your comics folders and it does the rest:

1. **It sorts the collection.** It recognizes series and volumes from folder and file names, extracts the covers and reads the metadata, such as the `ComicInfo.xml` file many CBZ archives contain.
2. **It remembers your progress.** Your reading position lives on the server, so you pick up on your phone the page you left on your tablet.
3. **It serves the files.** It has a reader in the browser and talks to apps through its own API or through **OPDS**, the standard format for digital book catalogs.

They're almost always installed with Docker, which Synology, QNAP and Unraid NAS devices support from their own interfaces.

## Komga: built for comics

Komga was made for comics and manga, and it shows: it reads CBZ and CBR archives, PDFs and EPUBs, and organizes everything into libraries, series, collections and read lists. Its web reader also handles vertically scrolling webtoons.

For apps it offers two OPDS catalogs, one for version 1.2 and one for 2.0, at the server's `/opds/v1.2/catalog` and `/opds/v2/catalog` addresses. It also supports the **OPDS Page Streaming** extension, which lets an app request one page at a time instead of downloading the whole archive before opening it.

It has two less common features as well: sync with **Kobo** e-readers, which connect to Komga instead of Kobo's servers (EPUBs only), and with **KOReader**, the open-source reader that also runs on old jailbroken Kindles.

## Kavita: comics and books together

Kavita treats comics, manga and books as equals. For comics it reads CBZ, CBR, CB7, CBT, ZIP, RAR and 7Z archives and folders of images; for books, EPUB and PDF. Its ebook reader in the browser is as polished as the comic one, which is why it's the pick for people who also have a library of novels.

OPDS is on from the moment you install it, with the page streaming extension. Each user gets their own catalog address, which contains their access key: collections, reading lists and the want-to-read list show up as sections of the catalog. A few extra features, such as metadata fetched from outside services, are part of **Kavita+**, an optional paid service: the server itself stays free.

## Jellyfin: if you already use it for video

Jellyfin is mainly a server for movies, shows and music, the open-source alternative to Plex. It can also catalog books and comics: its book libraries accept CBZ, CBR, CB7, EPUB, PDF and MOBI, among others.

For comics it does less than Komga and Kavita, but it has a practical advantage: if Jellyfin already runs on your NAS for video, adding comics is just one more library, with no other service to install and keep updated.

> **Tip:** before choosing, look at how your files are organized. One folder per series, with consistently numbered volumes (`Series/Series v01.cbz`, `Series v02.cbz`…), works well with all three; random names mean fixing the library by hand.

## Which one to choose

1. **Komga**, if you mostly read comics and manga and want the most precise handling of series, collections and metadata, or if you own a Kobo.
2. **Kavita**, if you have lots of ebooks next to your comics and want one place for everything, with a good reader for books too.
3. **Jellyfin**, if you already use it for movies and shows and comics are a small part of your collection.

Nothing stops you from trying them: they read the same folders without changing the files, so you can install two and keep the one you like.

## Reading on iPhone and iPad

The reader in Safari works, but a dedicated app is more comfortable: full-screen pages, two-page spreads on iPad, right-to-left reading for manga and downloads for reading offline. Almost every reading app for iOS speaks OPDS, so it connects to Komga and Kavita with the catalog address and a username and password or the key.

Before you settle on an app, check two things:

1. **That your reading position goes back to the server.** Many OPDS apps only read: your progress stays on the phone and the server never hears about it.
2. **That pages are streamed.** With the OPDS Page Streaming extension a volume opens right away; without it, the app downloads the whole archive before the first page.

One app that does both is [Legendum](/en/projects/legendum/), for iPhone and iPad, currently in beta on TestFlight: it connects to Komga, Kavita, Jellyfin and any OPDS catalog, syncs your reading position with the server and keeps files imported from the Files app in the same library.

## Away from home

At home, the server's local network address is all you need. Away from home it's tempting to open the server's port on the router, but that's the worst option: the server is exposed to anyone on the internet, and both Kavita's OPDS and Komga's Kobo sync put the access key in the address, which travels in the clear without HTTPS.

There are two safer routes:

1. **A VPN back home**, such as WireGuard or Tailscale: your phone joins your home network and uses the local address, with nothing open to the internet.
2. **A reverse proxy with HTTPS**, if you want a public address: the server sits behind a program that handles the certificate and encryption. It's the route Komga's documentation recommends for Kobo sync.

## In short

A reading server turns a folder of files into a real library: sorted, with covers, reachable from every device and with a bookmark that follows you. Komga is the most precise for comics, Kavita the most complete if you also read books, Jellyfin the most convenient if it's already there. The files stay yours, on your own drive, and no store can pull them from your library. Just remember that every drive fails sooner or later: it's worth keeping a [second copy](/en/posts/backup-iphone-webdav-s3/) of the collection, on another drive or in the cloud.
