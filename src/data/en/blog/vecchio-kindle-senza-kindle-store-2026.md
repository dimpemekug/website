---
title: "Old Kindle without the Kindle Store: what you can still do"
description: Since May 20, 2026, Kindles from 2012 or earlier can't reach the Kindle Store, but their books stay and the reader can last for years. What to avoid, how to load books over USB with Calibre, which formats it reads, and when another system makes sense.
seoDescription: "Kindles from 2012 or earlier lost the Kindle Store on May 20, 2026: what not to do, how to load books over USB with Calibre, and which formats they read."
pubDatetime: 2026-12-03T08:00:00Z
related:
  - smartphone-riparabilita-ecodesign-2026
  - windows-10-fine-aggiornamenti-estesi-2026
  - fumetti-manga-server-komga-kavita-iphone
relatedProjects:
  - lectio
sources:
  - title: "Kindle E-Readers Released in 2012 or Earlier"
    publisher: "Amazon"
    url: "https://www.amazon.com/gp/help/customer/display.html?nodeId=TRXsYxKJr4WTdsVs2P"
  - title: "Amazon to end support for older Kindle devices"
    publisher: "TechCrunch"
    url: "https://techcrunch.com/2026/04/08/amazon-to-end-support-for-older-kindle-devices-2012/"
  - title: "Kindle: Amazon stops direct downloads for USB transfer of e-books"
    publisher: "heise online"
    url: "https://www.heise.de/en/news/Kindle-Amazon-stops-direct-downloads-for-USB-transfer-of-e-books-10281763.html"
  - title: "E-book conversion"
    publisher: "calibre"
    url: "https://manual.calibre-ebook.com/conversion.html"
tags:
  - hardware
  - right-to-repair
  - sustainability
  - open-source
draft: false
---

Since May 20, 2026, Amazon has shut the Kindle Store to Kindle e-readers released in 2012 or earlier: no more buying, borrowing or downloading books straight from the device. The e-ink screen, the battery and the buttons still work as before, though, and many of these readers have years of life left in them. With a little care an old Kindle stays a very good reader: you just stop thinking of it as a shop window and use it as a reader for your own files.

<figure>
  <img
    src="https://images.unsplash.com/photo-1455541504462-57ebb2a9cec1?w=1200&q=80"
    alt="A black Kindle showing a book page, held next to a cup on a white table"
    width="1200"
    height="800"
  />
  <figcaption class="text-center">
    Without the store, an old Kindle still reads the books you give it.
  </figcaption>
</figure>

## What changed, and for which models

Amazon emailed the people still using these devices and confirmed the change in April 2026. The models affected include the original first and second generation Kindle, the Kindle DX, the Kindle Keyboard, the Kindle 4 and the 5th generation Kindle (the non-touch ones with the 5-way pad), the Kindle Touch and the first Kindle Paperwhite.

1. **The store stops working.** You can no longer buy, borrow or download books from the device.
2. **The books already downloaded stay.** Everything on the Kindle can still be read.
3. **Your purchased library does not disappear.** The books you bought stay in your account and can be read in the Kindle app, Kindle for Web or on a newer Kindle.
4. **A reset is one-way.** A device deregistered or reset to factory settings after May 20 can no longer be registered.

There is an older change to keep in mind too: since February 26, 2025, Amazon's website no longer offers "Download & Transfer via USB", the option that let you download a purchased book to your computer and copy it to the Kindle with the cable. Purchased books that are not already on the device can no longer get there.

## First of all: don't reset it

The first piece of advice is to leave anything to do with the account alone. A factory reset wipes the downloaded books and leaves the Kindle unregistered, and today there is no way to register it again. If the reader misbehaves, first try restarting it from the settings or by holding down the power button.

Then make a backup. Connect the Kindle to your computer with the USB cable: it shows up as a drive, and the `documents` folder holds the books and the files with your notes and highlights. Copy it to the computer. Purchased books stay DRM-protected and only open on a Kindle registered to the same account, but the copy protects you from a fault and keeps your highlights, which live in `My Clippings.txt`.

## Loading books with the cable

The USB cable works as it always has, and this is how new books get in. Just copy the files into the `documents` folder, eject the drive and unplug.

1. **Choose DRM-free books.** An old Kindle reads files that are not tied to another store or another account. You can find a great many free and legal ones among public-domain works: Project Gutenberg, Standard Ebooks, Wikisource and, for Italian classics, Liber Liber. Many publishers and authors also sell DRM-free ebooks.
2. **Use the right format.** The Kindle 4 and the 5th generation Kindle read Kindle files (AZW3 and MOBI), PDF and TXT, but not EPUB, the most common format. Support for AZW3 came to these models with the 4.1.0 update in 2012.
3. **Convert EPUBs with Calibre.** Calibre is a free, open-source program for Mac, Windows and Linux. Add the EPUB to the library, choose "Convert books" with AZW3 as the output format, connect the Kindle and use "Send to device". Calibre puts the file in the right place and prepares the cover too.
4. **Keep PDFs for simple documents.** On a 6-inch screen, a PDF laid out for A4 or Letter is hard to read. If the text flows, converting it to AZW3 gives better results, although pages with tables and pictures may come out imperfect.

> **Tip:** before converting everything to AZW3, check the Kindle's software version in the settings, under the device information. With version 4.1 or later AZW3 is fine; with an older one use MOBI, which earlier firmware reads too.

Don't count on emailing books with "Send to Kindle", though: Amazon confirms it is no longer available on these models and that personal documents are transferred over USB. The cable depends on no service at all and is the safe route.

## When a different system makes sense

Amazon's software on these readers will not get anything new: no EPUB, no layout improvements, and a menu built around a store that is no longer there. If you want more, you can replace it with an alternative system, but it is a step to take knowing the risks.

[Lectio](/en/projects/lectio/), for example, is a small open-source system for the non-touch Kindle 4: it starts on your books, reads EPUB, MOBI, FB2, TXT and PDF without conversion, and has covers, night mode, highlights and Wi-Fi book transfer from a browser. Installing it takes a jailbreak, a full backup of the Kindle and a build on your computer, as the [installation guide](/en/projects/lectio/docs/installation/) explains. It replaces Amazon's software, which can only be put back with that backup, and a mistake can leave the Kindle unusable. The 5th generation Kindle has the same layout, but Lectio has not been tested on it yet.

If your Kindle only reads the novels you copy with Calibre, the original software is more than enough. A different system makes sense if you enjoy tinkering and want a reader that opens any book without going through the computer every time.

## What to keep in mind

The end of the Kindle Store on these models does not switch the devices off: it takes away the shop, not the ability to read. Don't reset them, save the `documents` folder and get used to the cable and Calibre, and a reader from more than ten years ago keeps doing its one job well. It is also a good reminder for the future: the books you truly own, in an open format and without DRM, don't depend on a store that might close one day.
