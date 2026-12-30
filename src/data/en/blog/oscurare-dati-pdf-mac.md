---
title: "Redacting a PDF on Mac: why a black box isn't enough"
description: A black box over a name hides it from view, but the text often stays in the file and can be read with a simple copy and paste. How to really remove data from a PDF on a Mac, what people almost always forget and how to check before sending it.
seoDescription: "How to really redact names, IBANs and signatures in a PDF on a Mac, why a black box leaves the text readable and how to check the file before you send it."
pubDatetime: 2026-12-30T09:00:00Z
related:
  - modificare-testo-pdf-mac
  - togliere-posizione-gps-foto-iphone-mac
  - aprire-rar-protetto-mac
relatedProjects:
  - nabu
sources:
  - title: "Provvedimento del 7 ottobre 2026 [10312587]"
    publisher: "Garante per la protezione dei dati personali"
    url: "https://www.garanteprivacy.it/web/guest/home/docweb/-/docweb-display/docweb/10312587"
  - title: "Story Beyond the Eye: Glyph Positions Break PDF Text Redaction"
    publisher: "Proceedings on Privacy Enhancing Technologies"
    url: "https://petsymposium.org/popets/2023/popets-2023-0069.pdf"
  - title: "Annotate a PDF in Preview on Mac"
    publisher: "Apple"
    url: "https://support.apple.com/guide/preview/annotate-a-pdf-prvw11580/mac"
  - title: "How effective and safe is Preview's redaction tool?"
    publisher: "The Eclectic Light Company"
    url: "https://eclecticlight.co/2020/12/11/how-effective-and-safe-is-previews-redaction-tool/"
tags:
  - macos
  - privacy
  - productivity
draft: false
---

A landlord asks for a payslip, a residents' association wants to publish its minutes, a colleague needs a contract without the amounts. The document has to be shared, some of the data doesn't. The solution that comes to mind is drawing a black box over the name or the IBAN: on screen it looks gone, but whoever receives the file can often get it back in seconds. Redacting properly is just as quick, as long as you use the right tool and check the result at the end.

<figure>
  <img
    src="https://images.unsplash.com/photo-1583521214690-73421a1829a9?w=1200&q=80"
    alt="Tall stacks of folders and paper documents in an office, under fluorescent lights"
    width="1200"
    height="800"
  />
  <figcaption class="text-center">
    On paper, a marker covers the page. In a PDF, everything underneath may still be there.
  </figcaption>
</figure>

## What happens under the box

A PDF is a list of instructions: write these letters here, draw this line there. A black box is just one more instruction, carried out after the others. The text underneath stays where it was, so it can be selected, copied and found with search. The same goes for a black highlighter, a white text box, and black text on a black background prepared in Word and then exported to PDF.

Professionals make this mistake too. On 7 October 2026 the Italian data protection authority, the Garante, ruled that an online magazine had unlawfully published a family-law judgment from Italy's Supreme Court: the PDF was only "apparently" anonymised, with white or black bars over the parties' names. Copy the text, paste it into Word and the names came back; search found them too. The authority ordered the links to the judgment to be removed within ten days.

## How to really redact on a Mac

1. **Work on a copy.** Redaction can't be undone once the file is saved. Duplicate the file in the Finder and keep the original aside.
2. **Use the Redact command, not shapes.** In Preview it's in the **Tools** menu: you select the text and a bar covers it. Unlike with a rectangle, the content is deleted, but only **when you close the document**. Until then you can still change your mind, so don't send the file before you've closed it.
3. **Look for every repetition.** The same name can appear in the header, the footer, a table and the signature. Search for it with <kbd>⌘</kbd> <kbd>F</kbd>, including surname first, and note the pages. Apple also warns that table of contents entries linking to redacted text aren't removed.
4. **For long documents, choose an editor with search.** In Adobe Acrobat the redaction tool is reserved for the higher paid plans, from Pro up. [Nabu](/en/projects/nabu/), free on the App Store, has **Find and Redact**, which marks words, email addresses, phone numbers, IBANs and Italian tax codes in one go; you then review the results and apply them. The steps are in the guide to [Redacting and protecting](/en/projects/nabu/docs/redacting-and-protecting/).

## What gets forgotten

The text on the page is only part of the file. Before sharing it, think about these points too.

- **Document properties.** Author, title and keywords may contain the very name you removed from the page. The same goes for the file name.
- **Comments, attachments and layers.** A margin note or a hidden layer travels with the PDF. Acrobat Pro and Nabu both have a command that lists hidden information and deletes it.
- **Text beyond the edge.** A cropped page can keep what you no longer see. In a 2020 test of Preview, the site The Eclectic Light Company still found text in the file that ran past the margin: the test is old, but the check is still worth doing.
- **Scans.** They are images, sometimes with an invisible layer of text added for search. Both have to go: the pixels and the recognised text.

## When even the bar gives something away

Removing the text solves the most common case, not all of them. A University of Illinois study published in 2023 examined eleven PDF redaction tools. Two left the text in the file. The others removed it, but the width of the bar and the exact position of the nearby letters greatly narrowed down the list of possible names.

For a payslip going to a landlord, that's a remote risk. For a public document, where it matters that a person can't be recognised, the authors recommend redacting the whole line and not just the name. If you still have the original document, there is a safer way: replace the name with "REDACTED" in Word or Pages, then export a new PDF.

The rest of the text matters as well. An address, a job title or a date can be enough to recognise someone, even when the name is gone.

> **Tip:** close the PDF, open it again and run three checks. Search for the data with <kbd>⌘</kbd> <kbd>F</kbd>. Select everything with <kbd>⌘</kbd> <kbd>A</kbd>, copy and paste it into a note, then search there too. Finally, look at the document properties. If the data turns up in any of the three, the file isn't ready.

## Before you press Send

The rule is simple: covering is about appearance, redacting is about what the file contains. Steer clear of sites that promise to do it in the browser, too, because to remove one confidential detail you usually have to hand them the whole document first. And if the problem isn't data to hide but data to fix, the route is different: see the article on [how to edit the text of a PDF on Mac](/en/posts/modificare-testo-pdf-mac/).

We'll keep sharing more and more documents digitally, and once sent they can't be called back. A minute of checking before you send costs less than any remedy afterwards.
