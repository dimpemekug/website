---
title: "Checking and analyzing text"
description: "Check Document, the Syntax view, writing aids and Writing Tools in Documenta: what they mark and where to find them on Mac, iPhone and iPad."
project: "documenta"
order: 11
section: "Review"
---

## Check Document

Before you send a document, **Check Document…** lists what is still pending. On the Mac it's in **Edit › Tracked Changes**; on iPhone and iPad in the **“…” › Review** menu (on iPad with a keyboard also in **Edit › Tracked Changes**).

The items are grouped by type, each with its count and the text around it:

| Item | What it finds |
|---|---|
| Broken references | `#name` links, page or text references to a bookmark that no longer exists |
| Empty headings | paragraphs in a Title or Heading style with no text |
| Skipped heading levels | for example a Heading 3 right after a Heading 1 |
| Repeated paragraphs | the same text, at least 30 characters long, already written earlier (outside tables, where identical cells are normal) |
| Pictures without a description | images in the text and on the page with no alternative text |
| Words spelled two ways | with and without a hyphen (“e-mail” and “email”) or with different accents |
| Double spaces | two spaces between two words |
| Changes to accept or reject | tracked changes still open |
| Open comments | unresolved comments |

Clicking (or tapping) an item closes the sheet and takes the cursor there. **Remove All Double Spaces** fixes them all at once, with a single undo; **Check Again** rebuilds the list. When there's nothing left, the sheet says **Nothing to Fix**. The check reads the document without changing it.

## Text analysis

**View › Text Analysis** on the Mac, **“…” › View › Text Analysis** on iPhone and iPad, has three choices: **None**, **Syntax** and **Writing Aids**. The marks are on screen only: they don't go into files, printouts or PDFs. They update as you type, shortly after your last change.

### Syntax

A colored stroke under the words shows the parts of speech: **nouns** in blue, **verbs** in red, **adjectives** in green, **adverbs** in purple, **conjunctions** in gray. A thick orange underline marks **nearby repetitions**: the same word of at least four letters used again within 40 words.

Parts of speech are recognized by the system, on the device, in the languages it knows.

### Writing aids

A colored background marks:

- **Filler**: words that can often be removed;
- **Redundancy**: phrases that say the same thing twice;
- **Cliché**: overused phrases, to say in your own way;
- **Complex word**: with the simpler word to use instead;
- **Long sentence**: sentences of more than 35 words, to split.

On the Mac the reason appears when you hold the pointer over the word, on iPhone and iPad in the menu that opens on the text. Filler words, redundancies, clichés and complex words come from word lists in English and Italian; long sentences are marked in any language. There's no AI and no network involved.

## Writing Tools

Apple Intelligence **Writing Tools** work right on the pages: proofreading and rewrites change the text in place, with their animation, as if you had typed it. They undo like keyboard edits, respect the document's protection and, with change tracking on, become tracked changes. Open them from the context menu of the selected text or from the Edit menu, wherever the system puts them.

You need a device with Apple Intelligence turned on and, on the Mac, macOS 15.2 or later; before macOS 15.2 the macOS Services remain.

To bring back into the document text rewritten outside Documenta, use **Paste as Changes**: see [Comments and tracked changes](/en/projects/documenta/docs/comments-and-tracked-changes).
