---
title: "Protection and form fields"
description: "Protected Word documents in Documenta: password-protected DOCX files, Word protection and protected sections, Remove Protection and form fields to fill in."
project: "documenta"
order: 12
section: "Review"
---

## Password-protected DOCX files

A Word document encrypted with a password, by Word, LibreOffice or another Office app, opens in Documenta: an alert says the document **is protected by a password** and asks you to enter it. With the wrong password the alert says **The password is incorrect. Try again.**; if you cancel, the document doesn't open.

Documenta remembers the password while the document is open and saves it encrypted again, with the same password (AES-256, like Word). A copy in another format, made with **Export** or **Save As**, isn't encrypted. This works on the Mac, iPhone and iPad.

## Word protection

A document protected in Word stays protected in Documenta. On the Mac a bar above the pages says which protection applies; on iPhone and iPad a lock in the top bar does.

| Protection | What you can do |
|---|---|
| Protected: Read Only | read, but not change the document |
| Protected: Comments Only | add, edit and resolve comments |
| Protected: Forms Only | fill in form fields |
| Protected: Tracked Changes | write, with change tracking always on; changes can't be accepted or rejected |

**Protected sections** from Word and LibreOffice, inside table cells and text boxes too, can't be changed; comments can. A box or shape with protected text can still be moved, resized and restyled.

**Remove Protection…**, in the bar or the lock and in the **Edit › Tracked Changes** menu, removes the protection and the protected sections, from the saved file too. If the document was protected with a password, Documenta asks for it. A password made with a method Documenta doesn't know can be removed after a confirmation: Word protection doesn't encrypt the document.

Until you remove it, Word protection goes back into the saved DOCX, and protected sections into DOCX and ODT. Undo always works.

## Form fields

Form fields in Word, LibreOffice, RTF and DOC files can be filled in and stay fields in the saved file. They have a gray background.

- **Form Text Field**, **Drop-Down List** and **Date Picker**: on the Mac, fill them in by double-clicking the field; on iPhone and iPad with **Fill In Field** in the menu that appears on the text.
- **Check Box**: a click (a tap on iPhone and iPad) checks or unchecks it.

To add a field: **Insert › Form Field** on the Mac, **+ › Fields and Date › Form Field** on iPhone and iPad. Each change undoes in one step. In documents protected with **forms only**, only these fields can be filled in.
