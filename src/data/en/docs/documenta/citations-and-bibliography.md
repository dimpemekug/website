---
title: "Citations and bibliography"
description: "Citations and a bibliography in Documenta from a BibTeX file exported by Zotero, Mendeley or JabRef, in author-date style, on Mac, iPhone and iPad."
project: "documenta"
order: 6
section: "Writing"
---

Documenta takes your sources from a **BibTeX** file (`.bib`), the one Zotero, Mendeley and JabRef export, and writes citations and a bibliography in **author-date** style. It works the same way on the Mac, iPhone and iPad.

## The source library

The first time you insert a citation, the **Citation** sheet asks for the file: **Choose .bib File…**. Documenta remembers the file and reads it again every time you open the sheet, so with automatic export from Zotero or Mendeley new sources are already there. There is one library for the app, not one per document.

From the menu with the file's name, at the bottom of the sheet, you switch files with **Choose Another File…** or drop it with **Forget Library**. If the file can no longer be read, the sheet says **The library can’t be opened**.

## Inserting a citation

**Insert › Citation…**; on iPhone and iPad **+ › Notes and References › Citation…**.

- Search the sources by author, title or year.
- Pick one source or several, in the order you want to cite them.
- If needed, type the page in **Page (e.g. p. 12)**.
- **Insert** puts the citation at the cursor.

The citation is text, such as “(Rossi, 2020)”, “(Rossi and Bianchi, 2020)” or, with three or more authors, “(Rossi et al., 2020)”; several sources are separated by semicolons and the page goes after the year: “(Rossi, 2020, p. 12)”. A source with no year gets “n.d.”. The conjunction follows the interface language (“and” in English, “e” in Italian).

## The bibliography

**Insert › Bibliography** (on iPhone and iPad **+ › Notes and References › Bibliography**) puts at the cursor one paragraph for each source cited in the text, sorted by author, in author-date style: authors, year, title, journal or publisher, pages and DOI or address, when the BibTeX file has them.

After adding or removing citations, the same command rebuilds the bibliography in its place with the sources cited at that moment. Each command undoes in a single step.

## In the files

Documenta doesn't add new fields to the files: each citation is a link to its bibliography entry, which has a hidden bookmark. So DOCX, ODT, RTF and the web page keep the text and the links, and in Word and LibreOffice a click on a citation leads to the entry. Word and LibreOffice don't update the bibliography, though: to rebuild it, use Documenta again.
