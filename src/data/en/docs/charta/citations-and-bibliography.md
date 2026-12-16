---
title: "Citations and bibliography"
description: "Cite sources in Charta with [@key] and a BibTeX or CSL JSON file: author-date citations and a bibliography in the preview, PDF, EPUB and Word."
project: "charta"
order: 5
section: "Writing"
---

Since Charta 1.3 you can cite sources as in Pandoc: write the key of an entry in your bibliography and Charta, in the preview and in exported files, puts the author and year in its place and adds the list of cited sources at the end.

## The bibliography

The bibliography is a file you keep yourself, exported from a reference manager (Zotero, BibDesk, JabRef…) or written by hand:

- **BibTeX** (`.bib`);
- **CSL JSON** (`.json`).

The document points to it in the front matter with the `bibliography:` key:

```markdown
---
bibliography: sources.bib
---
```

The path can be relative to the document's folder or, in a folder opened as a project, to the project's main folder; an absolute path or one starting with `~` works too. If `bibliography:` lists several files, Charta uses the first one. When the file changes, Charta reads it again by itself.

## Writing a citation

| You write | It becomes |
|---|---|
| `[@smith2020]` | (Smith 2020) |
| `[@smith2020, p. 12]` | (Smith 2020, p. 12) |
| `[see @smith2020, ch. 3]` | (see Smith 2020, ch. 3) |
| `[@smith2020; @jones2019]` | (Smith 2020; Jones 2019) |
| `[-@smith2020]` | (2020): the year only, when the author is already in the sentence |

Text before the key (`see`) stays in front of the author; text after the comma (`p. 12`) goes after the year. With two authors Charta writes "Smith & Jones", with three or more "Smith et al.". A key that isn't in the bibliography stays written with a question mark, so you spot it right away.

Square brackets followed by `(`, `[` or `:` are a link or a reference, not a citation.

As you type, after `[@` (or after `; @` inside a citation) Charta suggests the keys in the bibliography, as it does for `[[note]]` links. In the text, citations have a color of their own, in WYSIWYG and in the code editor.

## Where they appear

With a bibliography, the author-date citation and the list of sources appear in:

- the preview;
- exports to HTML, PDF, Word (DOCX) and EPUB, and printouts;
- [presentations](/en/projects/charta/docs/presentations), on the last slide.

Without a bibliography (or if the file can't be read), the citation stays as written.

The list of sources contains only the cited entries, sorted by author and year, and is titled "Bibliography" ("Bibliografia" in the Italian interface). For another title, use `reference-section-title` in the front matter:

```markdown
---
bibliography: sources.bib
reference-section-title: References
---
```

The Markdown file doesn't change: another editor, or Pandoc, reads the same citations.
