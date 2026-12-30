---
title: "Redacting and protecting"
description: "How Nabu redacts PDF text and areas for good, finds email addresses, phone numbers, IBANs, and tax codes, removes hidden information, and sets passwords."
project: "nabu"
order: 9
section: "Privacy and Security"
---

## Redacting

A black box drawn over text hides it from view, but the text stays in the file and can be copied. **Redact** truly removes it.

### Marking what to redact

- **Redact tool** (the **Redact** section of the Markup toolbar on the Mac, the **Redact** button on iPhone and iPad): drag over the areas to remove; on iPhone and iPad a tap on a word marks it.
- **Find and Redact…** (the **Tools** menu on the Mac; on iPhone and iPad touch and hold the magnifier in the top bar, or tap it with the Redact tool on): looks for words and phrases as written, with **Match Case** and **Whole Words Only**. In **Also Find** Nabu can look for **Email addresses**, **Phone numbers**, **IBANs** (with the check digits verified), and **Italian tax codes**. **Mark for Redaction** marks the results. Pages without text (unrecognized scans) can't be searched and are listed.
  - **Where it looks**: in the text of the pages, filled-in fields, text boxes, and comments with their replies. It also finds what is split between two lines or two pages.
  - **What it can't cover**: if the word or data is also in the bookmarks, the document properties, or hidden comments or fields, the sheet warns “Also found where redaction can't cover it” and says where: change or remove it there by hand.
- **Redact Pages** marks whole pages, including the part hidden by cropping; on iPhone and iPad you pick the pages in **Whole Pages**.

Marked areas don't change the document yet: you can check, move, or remove them.

### Style

For marked areas choose the **Fill Color** (black, gray, white, red, or blue) and, if you like, an **Overlay Text** such as “REDACTED”, with its color and alignment.

### Applying

**Apply Redactions…** (the red **Apply** button on iPhone and iPad) asks for confirmation and then:

- removes the characters the area touches, even partly;
- removes the drawings that lie inside the area, and only the covered part of larger drawings;
- turns black, in the file, the image pixels under the area;
- removes the annotations that touch the area, with their replies.

The rest of the page stays real text that can be searched and copied. If in a special case Nabu can't remove just the covered part, that page becomes a 200 dpi image and its text can no longer be selected.

Even before you apply, Export, Extract Pages, printing, and the other outputs make an already-redacted copy. **Send with AirDrop…** and, on the Mac, **Share** send a redacted copy without changing the open document.

## Remove Hidden Information

A PDF carries more than what you see. **Remove Hidden Information…** (in the **File** menu on the Mac, in **Protection** in the title menu on iPhone and iPad) lists what it found and removes it:

- **Document Properties**: title, author, subject, keywords, application, dates, and XMP metadata;
- **Comments and Markup**;
- **Hidden Annotations**, not shown or outside the page;
- **Hidden Layers**;
- **Hidden Text**: outside the page, covered, or invisible;
- **Scripts and Actions**, form calculations and formats included;
- **Attachments**;
- **Private Application Data**;
- **Page Thumbnails**.

When the sheet opens, every item found is chosen except comments. In addition, under **Always Removed**, Nabu always removes previous versions of the file and data left over from old edits, because it rewrites the file from scratch when saving. Digital signatures in the document will no longer be valid, and the sheet reminds you.

The same cleanup is an option in [Export](/en/projects/nabu/docs/saving-exporting-and-printing), where comments stay.

## Password and permissions

In **Password and Permissions…** (the **File** menu on the Mac, **Protection** in the title menu on iPhone and iPad):

- **Require a password to open the document**, typed twice;
- **Require an owner password to change permissions**, with **Allow printing**, **Allow copying text and images**, and **Allow changes and page assembly**. Comments, form filling, and accessibility are always allowed.

Nabu encrypts with AES-256 and also opens files encrypted with RC4 and AES-128. Passwords and permissions apply when you save or export. For encryption with certificates see [Handwritten and digital signatures](/en/projects/nabu/docs/handwritten-and-digital-signatures).

## Properties

**Properties…** shows and lets you change **Title**, **Author**, **Subject**, **Keywords** (comma-separated), and **Creator**; the program that produced the PDF and whether it's optimized for the web are shown only. On iPhone and iPad the creation and modification dates appear too.
