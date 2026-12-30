---
title: "Style check and pasted text"
description: "Charta's style check (filler words, clichés, redundancies, repetitions), dimmed pasted text and Apple Writing Tools."
project: "charta"
order: 6
section: "Writing"
---

Three aids for rereading what you write, added in Charta 1.3. They're off at first and don't change the file.

## Style check

**View › Style Check** (<kbd>⌃</kbd> <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>Y</kbd>; on iPhone and iPad in **More › Writing**; also in the command palette and in **Settings**, **Style** section) underlines four kinds of words and phrases with dots:

- **filler words** that can almost always go ("really", "molto", "davvero");
- **clichés** ("at the end of the day", "al giorno d'oggi");
- **redundancies** that say the same thing twice ("end result", "uscire fuori");
- **repeated words** in a row ("the the", "il il").

The check covers English and Italian. The language comes from `lang:` (or `language:`, `lingua:`) in the front matter, for example `lang: en`; without it, Charta recognizes it from the most common words in the text. It only looks at plain text: code, math, links, `[[note]]` links, HTML and front matter are left out.

Right-clicking a flagged word (on iPhone and iPad, the text menu) shows:

- the explanation, for example "really" can almost always go;
- **Remove "…"**, which removes the word or phrase (not for clichés, which need rewriting);
- **Ignore "…"**, which stops flagging it in every document.

Ignored words are in **Settings › Style › Ignored Words**: **Flag Again** puts one back in the check. On the Mac the **Style** section is in the **Editor** tab of the settings.

## Dim pasted text

With **Dim Pasted Text** (on the Mac in the **View** menu, on iPhone and iPad in **More › Writing**; also in the command palette and in the settings, below the **Style** section) text that came from the clipboard looks lighter than what you typed, so you can tell what's yours from what you copied.

- Text pasted with **Paste and Match Style** and text rewritten by Writing Tools count as pasted too.
- Right-click a selection for **Mark as Written by Me** or **Mark as Pasted**. **Mark All as Written by Me** (on the Mac in the **Edit** menu, on iPhone and iPad in **More › Writing**, and in the command palette) applies to the whole document.
- Charta remembers the pasted parts of each file in the app's own space, not in the file, and follows the note if you rename it. If the file changes in another app, Charta forgets them for that file.

## Writing Tools

On devices that have Apple Writing Tools, they work in Charta too, but only on text: results come back as plain text and leave code, math, front matter, HTML, web addresses, `[[note]]` links and [citations](/en/projects/charta/docs/citations-and-bibliography) alone. Text they rewrite counts as pasted.
