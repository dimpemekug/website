---
title: "How to edit the text of a PDF on Mac"
description: Fixing a date, a name or an amount in a PDF sounds trivial, but Preview won't do it and many programs just cover the old text. Why that happens, what options you have on a Mac and how to tell an edit that was done properly.
seoDescription: "Why Preview can't edit text in a PDF, what options you have on a Mac and how to check whether the old text was really removed or only covered up."
pubDatetime: 2026-12-11T08:00:00Z
related:
  - convertire-heic-jpeg-mac-iphone
  - togliere-posizione-gps-foto-iphone-mac
  - oscurare-dati-pdf-mac
relatedProjects:
  - nabu
sources:
  - title: "Annotate a PDF in Preview on Mac"
    publisher: "Apple"
    url: "https://support.apple.com/guide/preview/annotate-a-pdf-prvw11580/mac"
  - title: "Edit a PDF"
    publisher: "Microsoft"
    url: "https://support.microsoft.com/en-us/word/training/edit-a-pdf"
  - title: "How a Simple Copy/Paste Revealed Explosive New Detail in Manafort's Case"
    publisher: "Vice (Motherboard)"
    url: "https://www.vice.com/en/article/paul-manafort-russia-case-redaction-fail/"
tags:
  - macos
  - productivity
  - privacy
draft: false
---

Your résumé has an old phone number, a quote has the wrong date, a contract has a typo in a name. The file is a PDF, the original Word document is long gone, and the fix is three characters. On a Mac the first thing you try is Preview, which won't let you change text that's already there. Knowing why helps you pick the right tool, and above all avoid a fix that looks done but leaves the old text in the file.

<figure>
  <img
    src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1200&q=80"
    alt="A clipboard holding a sheet titled My Resume on a marble table, next to a pen and an open laptop"
    width="1200"
    height="800"
  />
  <figcaption class="text-center">
    Résumés, quotes and contracts travel as PDFs, and sooner or later something needs fixing.
  </figcaption>
</figure>

## Why a PDF doesn't edit like a text document

A PDF doesn't hold paragraphs to rewrite, but drawing instructions: draw these characters, in this typeface, at these coordinates. One line can be split into many pieces, each placed on its own, and the program that made the file doesn't record where one paragraph ends and the next begins.

Then there are the fonts. To keep files small, a PDF almost always contains only the letters it actually uses: if the document never has a capital "Z", that letter isn't in the file. That's why a correction can come out in a different typeface, or with letters missing.

Editing the text therefore means rebuilding the lines and paragraphs, removing the old instructions, writing new ones with a suitable font and shifting the rest of the line. Only some programs really do that.

## Your options on a Mac

1. **Preview.** Apple says so in its guide: Preview can't edit the text of a PDF. With the markup tools you can add a text box on top of the page and cover the old text with a white rectangle. That's fine for a note; for a correction it's a stopgap, for the reason explained below.
2. **Convert to Word and back to PDF.** Some versions of Word open a PDF and turn it into an editable document. It works for simple text; with columns, tables and unusual fonts the layout often shifts and has to be checked page by page. Scans, which are only images, don't become text without text recognition.
3. **A PDF editor.** Adobe Acrobat, in its subscription Standard and Pro versions, edits text right on the page. There are also Mac apps that do it without a subscription, such as [Nabu](/en/projects/nabu/), free on the App Store: with **Edit Text** you click the paragraph, fix it, and Nabu removes the old text from the page's instructions and writes the new text in its place, in the document's own font. If letters are missing from the file, it takes the part it needs of a font installed on the Mac. The steps are in the guide to [Editing text](/en/projects/nabu/docs/editing-text/).
4. **Find and replace.** When the same mistake repeats, a name or an amount, some editors replace every occurrence at once, adjusting the line. It's faster and you're less likely to miss one.

## Covering isn't correcting

Many tools, when they can't rewrite the text, hide it: they put a white box over it and type the new text in a text box. It looks the same, but the old text is still in the file. Whoever receives the PDF can select it, copy it, find it with search or move the box away.

This isn't theoretical. In January 2019 Paul Manafort's lawyers filed a court document with some passages covered by black bars: anyone could select the text under the bars, copy it and paste it elsewhere to read it. The story made headlines, and it has been a textbook example in redaction training ever since.

For an old phone number the harm is small; for an amount, a name or personal data it may not be. If the point of the edit is to remove information, you need a [real redaction tool](/en/posts/oscurare-dati-pdf-mac/), one that deletes the text from the page and not just from view.

> **Tip:** after a correction, search the PDF for the old text with <kbd>⌘</kbd> <kbd>F</kbd>, or select the corrected area and paste it into a note. If the previous version shows up, the text was covered, not replaced.

## Be careful with online sites

Search for "edit PDF free" and you'll find plenty of sites that do it in the browser. To do that they have to receive the file: contracts, payslips, ID documents, résumés with your address and phone number. Even when they promise to delete it shortly, the document has passed through a server you know nothing about. On a Mac the same fix can be made without the file ever leaving your computer.

## What to keep in mind

A PDF is built to look the same to everyone who opens it, not to be rewritten, which is why fixing one takes more work than it seems. For an occasional change, converting and remaking it may be enough; when it happens often, an editor that really changes the text on the page is worth having. Either way the final check is the same: search for the old text and make sure it's gone.
