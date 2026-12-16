---
title: "Editing text"
description: "How Nabu truly changes the text on PDF pages: Edit Text, find and replace, spelling check, translation, objects, images, and links."
project: "nabu"
order: 4
section: "Editing"
---

## Edit Text

Choose **Edit Text** (<kbd>⌃</kbd> <kbd>⌘</kbd> <kbd>E</kbd> on the Mac, the **Edit Text** button on iPhone and iPad) and click the text to change. A field opens over the page with the whole paragraph; on the Mac, hold <kbd>⌥</kbd> to take a single line. Type and confirm.

Nabu removes the old text from the page's instructions and writes the new text in its place: it doesn't cover it with a white box. So the corrected text can be searched and copied as before, and the old text doesn't stay in the file.

- **Bold** and **Italic** with <kbd>⌘</kbd> <kbd>B</kbd> and <kbd>⌘</kbd> <kbd>I</kbd>, or with the buttons above the keyboard on iPhone and iPad.
- **Fonts**: Nabu uses the PDF's own font. If letters are missing, it embeds the part it needs of a font installed on the system; if even that can't be done, it uses Helvetica, Times, or Courier with the same weight and slant. For Chinese, Japanese, and Korean it uses the system font for that language.
- Words hyphenated at the end of a line come back whole in the field.
- If the paragraph gets longer, the extra lines move to the top of the next page, or to a new page.

In some cases the text can't be rewritten: text recognized on top of a scan, or a page whose content Nabu can't rewrite. Nabu then explains why, covers the old text, and writes the new text on top.

## Find and Replace

**Tools › Find and Replace…** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>F</kbd>; on iPhone and iPad the magnifier in the top bar) searches the whole document. Type in **Find** and **Replace With**; leaving the second field empty removes the text found. The options are **Match Case** and **Whole Words Only**. **Replace** changes one occurrence, **Replace All** all of them.

The new text takes the font, size, and color of the text it replaces, and the rest of the line moves to make room. The invisible text of recognized scans can be found but not replaced. With the document in **Read Only**, only searching is left.

## Spelling check

**Tools › Check Spelling…** (on iPhone and iPad in the title menu, **Tools** section) looks for misspelled words across the whole document, in the chosen **Language**. On the Mac it opens in a panel over the window, on iPhone and iPad in a sheet.

Each word appears once, with how many times and on which pages it's found. For a word:

- **Show** goes to the word on the page; pressed again, it moves to the next occurrence;
- in **Correction** type the right word or pick one of the suggestions; **Correct All** changes it across the whole document, and a single Undo takes it back;
- **Ignore** leaves it as it is; from the same menu, **Add to Dictionary** makes it accepted in other documents too.

If nothing is found, you see “No Spelling Mistakes”. In **Read Only** the check stays, without corrections. On the Mac misspelled words are also underlined while you type in Edit Text and in text boxes.

## Translating the selected text

Select some text and choose **Translate**: on the Mac in the context menu, on iPhone and iPad in the menu that appears above the selection. The system does the translation on the device. To translate the whole document there's the [reading view](/en/projects/nabu/docs/reading-and-assistant).

## Select Objects

**Select Objects** works on what is part of the page, not on annotations: blocks of text, images, and drawings such as lines and boxes. Pick an object with a click, or draw a box around several, then:

- **move** it by dragging, or with the arrow keys on the Mac, always within the page;
- **delete** it.

Objects can't be resized. Outlined, transparent, or invisible text, clipped images and drawings, and pattern drawings can only be deleted.

## Images

**Tools › Insert Image…** (on iPhone and iPad **Annotate › Image**, from **Photos…** or **Files…**): choose an image and click or drag on the page; you can also drag an image straight onto the page. While you work you can move and resize it; when you save, it becomes a PDF stamp.

## Links

With the **Link** tool you drag an area on the page and choose what it opens: a **Web or Email Address** or a **Page in This Document**. The tool stays active so you can draw more; a click on an existing link edits it or removes it with **Remove Link**.

**Find Links…** looks in the text for web addresses, email addresses, phone numbers, and table-of-contents lines (“Chapter 3 …… 27”) that don't have a link yet. Review the results one by one and confirm with **Add Links**: the links added are invisible, on top of the text.
