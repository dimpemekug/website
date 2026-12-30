---
title: "Citations and bibliographies from Zotero: BibTeX in Markdown and Word"
seoTitle: "Zotero citations with BibTeX in Markdown and Word"
description: A thesis, a paper or a report with dozens of sources can't be cited by hand. How to export your bibliography from Zotero or Mendeley to a BibTeX file, cite it in Markdown with Pandoc syntax and in Word, and the mistakes that mangle authors and titles.
seoDescription: "How to export your sources from Zotero or Mendeley to a BibTeX file and cite them in Markdown and Word, with keys that don't change and author names done right."
pubDatetime: 2026-12-16T08:00:00Z
related:
  - equazioni-latex-word-mac-iphone
  - note-markdown-collegate-mac-iphone
  - local-first-app-offline-sincronizzazione-2026
relatedProjects:
  - charta
  - documenta
sources:
  - title: "Pandoc User's Guide"
    publisher: "Pandoc"
    url: "https://pandoc.org/MANUAL.html"
  - title: "How do I export my Zotero library?"
    publisher: "Zotero"
    url: "https://www.zotero.org/support/kb/exporting"
  - title: "Automatic export"
    publisher: "Better BibTeX for Zotero"
    url: "https://retorque.re/zotero-better-bibtex/exporting/auto/"
  - title: "Citation Keys"
    publisher: "Better BibTeX for Zotero"
    url: "https://retorque.re/zotero-better-bibtex/citing/"
  - title: "Zotero does not have permission to control Word"
    publisher: "Zotero"
    url: "https://www.zotero.org/support/kb/mac_word_permissions_missing"
tags:
  - productivity
  - macos
  - mobile
draft: false
---

A thesis with eighty sources, a paper for a journal, a report citing regulations and studies: citations typed by hand hold up until something changes. Your supervisor asks for a different style, a source has to go, a year was wrong, and the bibliography at the end no longer matches the text. The answer is to keep your sources in a reference manager and bring them into the document from a file. The most widely used format for that is BibTeX, and both [Markdown tools](/en/posts/note-markdown-collegate-mac-iphone/) and some word processors can read it.

<figure>
  <img
    src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&q=80"
    alt="Library shelves full of books, seen from the aisle between the rows"
    width="1200"
    height="1109"
  />
  <figcaption class="text-center">
    Collect your sources once: from the reference manager they flow into every document.
  </figcaption>
</figure>

## What a BibTeX file is

A `.bib` file is a plain text file with one entry per source. Each entry has a type (article, book, chapter…), a **key** that identifies it and fields with the data:

```bibtex
@article{rossi2020,
  author  = {Rossi, Maria and Bianchi, Luca},
  title   = {Effects of Environmental {DNA} on Alpine Species},
  journal = {Journal of Ecology},
  year    = {2020},
  pages   = {12--28},
  doi     = {10.1234/re.2020.12}
}
```

In your document you don't type author and year, just the key: `rossi2020`. When the text is shown or exported, the program replaces it with a citation in the chosen style and builds a bibliography of the sources you actually cited. Born with [LaTeX](/en/posts/equazioni-latex-word-mac-iphone/), the format has become a common language between reference managers, editors and converters.

There's also **CSL JSON**, the same content in JSON, designed for tools that use CSL (Citation Style Language) styles. Some Markdown editors prefer it because it loads faster; BibTeX remains the most compatible, for example with LaTeX and Overleaf.

## Exporting your bibliography

1. **Zotero.** Right-click My Library, or a collection, choose export and pick BibTeX (or CSL JSON). You get a `.bib` file to keep next to your document. The catch is that the file is a snapshot: when you add a source, you have to export again.
2. **Zotero with Better BibTeX.** This free extension is popular with people who write in LaTeX or Markdown. It does two useful things: it **keeps the exported file up to date** whenever the library changes, and it generates **stable keys**, which you can also pin so they never change. With Zotero's regular export, keys are computed at each export and can change.
3. **Mendeley.** In Mendeley Reference Manager, select your sources and export to BibTeX from the File menu. The file holds only the reference data, not the attached PDFs.
4. **JabRef and BibDesk.** These work directly on a `.bib` file: there's nothing to export, the library file is already the one to use.

## Citing in Markdown: Pandoc syntax

In Markdown the most common convention comes from Pandoc, the document converter that introduced it and that many editors have adopted. You point to the bibliography in the front matter, at the top of the file:

```markdown
---
bibliography: sources.bib
---
```

and in the text you cite keys in square brackets, preceded by `@`:

| You write | It becomes, for example |
|---|---|
| `[@rossi2020]` | (Rossi and Bianchi 2020) |
| `[@rossi2020, p. 15]` | (Rossi and Bianchi 2020, p. 15) |
| `[@rossi2020; @verdi2018]` | two sources in the same parentheses, separated by a semicolon |
| `[-@rossi2020]` | (2020), when the authors are already named in the sentence |

With the `--citeproc` option, Pandoc produces citations and a bibliography in the Chicago Manual of Style author-date format, or in any CSL style: there are thousands, from APA to the rules of individual journals, and you pick one with a `.csl` file. The benefit is that the same Markdown file becomes a PDF, a web page or a Word document without touching the citations.

Some editors also show citations already resolved as you write. In [Charta](/en/projects/charta/), the free Markdown editor for Mac, iPhone and iPad, you just name the bibliography in the front matter (BibTeX or CSL JSON): after `[@` it suggests the keys in the file, and the preview and the PDF, HTML, Word and EPUB exports show author-date citations with the bibliography at the end. The file stays plain Markdown, which Pandoc reads the same way. The details are in the [Citations and bibliography](/en/projects/charta/docs/citations-and-bibliography/) guide.

## Citing in Word

1. **The Zotero plugin.** This is the most complete route: it inserts citations and the bibliography as fields that Zotero updates when you change style or sources. It works with Word on Mac and Windows, LibreOffice and Google Docs, but it needs Zotero installed on the computer where you edit the document: there's no plugin on iPhone and iPad. On a Mac, if the Zotero tab doesn't show up in Word, check in System Settings › Privacy & Security › Automation that Zotero is allowed to control Word.
2. **Word's own tools.** Word has its own source manager (References › Citations & Bibliography), but it doesn't read BibTeX files: sources have to be entered one by one, which isn't practical for dozens of entries.
3. **A word processor that reads the BibTeX file.** [Documenta](/en/projects/documenta/), the free word processor for Mac, iPhone and iPad, takes your sources from a `.bib` file exported by Zotero, Mendeley or JabRef and reads it again each time, so with automatic export your new sources are already there. It inserts author-year citations and a bibliography of the cited sources, on iPhone and iPad too. In the .docx file, citations and bibliography are text with links: in Word a click on a citation jumps to its entry, but to rebuild the bibliography after a change you need Documenta again.

## Mistakes that break a bibliography

1. **Keys that change.** If you re-export the library and the keys are different, every citation in the text loses its source. With Better BibTeX, pin your keys; without it, avoid re-exporting after editing a source you've already cited.
2. **Capitals lost in titles.** Many styles lowercase titles except for the first letter: "DNA" becomes "Dna". Words that must stay as they are go in braces, one by one: `{DNA}`, `{Zotero}`. Don't wrap the whole title in braces, or it will no longer adapt to any style.
3. **Organizations as authors.** "World Health Organization" gets read as a person: surname "Organization", first name "World Health". An organization goes in double braces, `author = {{World Health Organization}}`, so it stays a single name.
4. **Multiple authors written wrong.** Authors are separated with `and`, not with commas or semicolons: `Rossi, Maria and Bianchi, Luca`. One extra comma turns two people into one.
5. **Accents and special characters.** Older files use LaTeX commands, such as ``{\`e}`` for "è". Modern tools almost always understand them, but a file saved straight in UTF-8 with accented letters is easier to read and fix.

> **Tip:** before you submit, search the final document for question marks and leftover keys, such as `@rossi2020` or `[?]`. Almost every tool leaves citations it can't find in the BibTeX file like that, and a typo in a key only shows up there.

## What to keep in mind

A well-built bibliography is written only once: sources live in the reference manager, the BibTeX file brings them into your documents, and the style is changed at the end without rewriting a single citation. It pays to set up the workflow before you start the thesis or paper, not halfway through: stable keys, automatic export and an editor that reads the file directly save the most tedious hours, the ones spent checking that every citation has its entry.
