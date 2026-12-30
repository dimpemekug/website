---
title: "Comments and tracked changes"
description: "Comments and tracked changes in Documenta: comments to resolve, changes to accept or reject, Paste as Changes, comparing versions and a clean copy."
project: "documenta"
order: 10
section: "Review"
---

## Comments

- **Insert › Comment** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>K</kbd>) puts a comment on the selected text.
- Commented text is highlighted in yellow (on screen only) and a bubble in the right margin of the page opens the comment, with author, date, text and replies. You edit, delete or reply there.
- The author is the name of the Mac user; on iPhone and iPad you set it in the app's Settings.

### Resolving a comment

When a discussion is over, **Resolve** in the comment window resolves it: the comment stays in the document, but its text is no longer highlighted and a grey mark stays in the margin. **Reopen** brings it back among the open ones. On the Mac you can also edit, resolve and delete it by right-clicking the commented text.

In the **Edit › Tracked Changes** menu:

- **Next Comment** and **Previous Comment** move from one open comment to the next;
- **Resolve and Go to Next** resolves the comment at the cursor and moves on to the next one.

When there are open comments, the status bar shows how many, with a menu holding the same commands.

### The list of comments

**View › Show Comments** opens the sidebar on the **Comments** tab, next to **Outline**. The list is filtered into **Open** and **Resolved**; each entry has author, date, commented text, the comment and the number of replies. A click takes you to the text, a double-click opens the comment, and the context menu resolves, reopens or deletes it.

Comments are kept in DOCX and ODT, resolved ones too, and read from those written in Word and LibreOffice. Character formatting (bold, italic, colors…) is kept, in RTF too, and so are the replies. In RTF and DOC, comments become Word annotations; in DOC, resolved ones come back open. In plain text they are lost.

## Tracking changes

**Edit › Tracked Changes › Track Changes** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>E</kbd>) turns tracking on for the document; the status bar shows it, and a click on the notice turns it off.

With tracking on:

- typed, pasted or dragged text is an **insertion**, underlined in the author's color;
- deleted or replaced text stays, **struck through**;
- a bar in the left margin marks the changed paragraphs;
- a formatting change (bold, font, color, style…) is marked with the previous formatting;
- deletions of whole paragraphs and table rows are tracked too.

Deleting your own text you just inserted really removes it. Changes the app makes by itself, such as updating a table of contents, are not tracked. Hovering over a change shows who made it and when; the marks also show in print, as in Word.

## Accepting and rejecting

From the **Edit › Tracked Changes** menu or the context menu:

- **Accept Change** and **Reject Change**: the ones in the selection, or the one at the cursor;
- **Accept All Changes** and **Reject All Changes**;
- **Next Change** and **Previous Change** to step through them.

Each command undoes in a single step.

## Compatibility

- In **DOCX**, tracked changes are read and written like Word's.
- In **ODT**, a formatting change saved by LibreOffice can only be accepted, because ODF doesn't save the previous formatting (Documenta adds it to its own files). Paragraph changes saved in ODT reopen in Documenta, while LibreOffice shows them as formatting changes; a deletion across several paragraphs keeps the style of each paragraph.
- In **RTF**, all tracked changes are kept, including those written by Word, with the previous formatting in formatting changes.
- In **DOC**, insertions, deletions and formatting and paragraph changes are kept; the latter can only be accepted, because a `.doc` doesn't save the previous formatting. Added or removed table rows become inserted or deleted text.
- In plain text and exports, the text is kept with all changes accepted.

In a protected Word document, tracking can be enforced or changes locked: see [Protection and form fields](/en/projects/documenta/docs/protection-and-form-fields).

## Paste as Changes

Use it to bring back into the document text rewritten elsewhere, by a colleague, by Writing Tools or in another app. Select the original text, copy the new version and choose **Edit › Paste as Changes** (<kbd>⌃</kbd> <kbd>⌘</kbd> <kbd>V</kbd>); on iPhone and iPad the item is in the menu that appears on the selected text.

Documenta compares the two versions word by word, like **Compare with an Earlier Version…**, and changes only the words that differ, as tracked changes to accept or reject one by one. Images, fields and notes in the selection stay in place. Change tracking goes back to how it was and a single **Undo** removes everything.

## Comparing with an earlier version

**File › Compare with an Earlier Version…** asks for the file of the earlier version (DOCX, ODT, RTF, DOC, Markdown or plain text) and opens a new document: today's version, with the differences as tracked changes, removed text struck through and new text underlined. You accept and reject them like any other.

- A changed paragraph is compared word by word; if almost all of it changed, it becomes one deleted paragraph and one inserted.
- Formatting and paragraph changes (style, alignment, indents) become formatting changes; tables with the same rows and columns are compared cell by cell.
- Any tracked changes already in the two files are accepted before comparing.

## Clean copy

If the document has tracked changes or open comments, **Print…** and **Export as PDF…** ask how to go on: **Print Clean Copy** (or **Export Clean Copy**) accepts the changes and removes the comments in that copy only, **Print As Is** leaves it as you see it. The document itself doesn't change.
