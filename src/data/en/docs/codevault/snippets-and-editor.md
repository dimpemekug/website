---
title: "Snippets, Notes and Editor"
description: "Snippets with several code blocks, syntax highlighting, placeholders, files, version history, categories, tags and search filters in CodeVault."
project: "codevault"
order: 2
section: "Features"
---

## Item Types

CodeVault handles two kinds of content:

1. **Snippets**: source code tied to a language, with a title, a description, syntax highlighting and line numbers. A snippet can hold **several code blocks**, each with its own title (for example "Model", "View" and "Tests" in the same snippet).
2. **Notes**: **plain text (.txt)** or **Markdown (.md)** documents, suited to documentation, checklists, procedures and study notes. Markdown notes are shown laid out, with the `</>` button to switch to the source text, and can be **exported to PDF**: see [Markdown Notes and Links](/en/projects/codevault/docs/markdown-notes-and-links).

---

## Editor and Supported Languages

The CodeVault editor offers:
- **Syntax highlighting** with six themes: Default, Monokai, GitHub, Dracula, Solarized and Xcode.
- **Line numbers** and **Wrap Long Lines**, with the numbers staying aligned; turn them on or off in **Settings › Editor**.
- **Tab Width** of 2 or 4 spaces, in the same settings.
- **Brackets** `{`, `(` and `[` that close on their own on iPhone and iPad.
- **Copy button** in each block's header, which copies just that code.
- **Font size** adjustable from 11 to 28 points.
- **Language detection**: while you type or paste the code of a new snippet, the app tries to work out the language; if you pick one by hand, your choice sticks.
- **Paste from clipboard** (iPhone and iPad): when you open the editor for a new snippet and the clipboard holds text, the app offers to paste it into the code field (turn it off with **Suggest Paste from Clipboard** in **Settings › Editor**).

### Available Languages
- **Apple**: Swift, SwiftUI, Objective-C, AppleScript
- **Mobile and JVM**: Kotlin, Java, Scala, Dart
- **Web**: JavaScript, TypeScript, PHP, HTML, CSS, GraphQL
- **General purpose**: C, C++, C#, Python, Go, Rust, Ruby, Lua, R
- **Shell and automation**: Bash/Shell, PowerShell, Dockerfile
- **Data and text**: SQL, JSON, YAML, XML, TOML, Markdown

That makes 32; there is also **Plain Text** for anything else.

---

## Placeholders

Type `<#name#>` where the code changes every time, for example `ssh <#user#>@<#host#>`. When you copy, the app asks for the values, shows a preview and copies the code filled in.

- `<#port=22#>` suggests a value.
- A name used several times is filled in once.
- A field left empty stays as a placeholder in the copied code.
- **Copy Without Filling In** copies the code as it is.

---

## Importing and Exporting Files

- **Import Files…**, in the **+** menu (on Mac also <kbd>⌘</kbd> <kbd>O</kbd>), creates a snippet from each code file, taking the language from its extension. You can pick several files and, on Mac and iPad, drag them into the window. Each file can be up to 700 KB.
- From the **Notes** section, `.md` and `.txt` files become notes.
- **Export as File…**, in a snippet's detail view, saves the code with the right extension, such as `backup.sh`. With several blocks you choose which one, or **All Blocks in One File**.
- **Share as Image…** creates a PNG image of the code with the colors of the editor theme. You can choose the dark background, the title and the line numbers; very long code stops at 150 lines.

---

## Version History

Each time you save a change to a snippet or a note, the version before it is kept in **Version History**, among the detail view's commands. Open a version to see what changed from it to the current one, line by line, and choose **Restore** to go back to it: the version you replace is kept in the history too. The last 20 versions of each item are kept.

If the app closes while you are writing, CodeVault offers to recover your text the next time you open the editor.

---

## Organization: Categories, Tags and Pinned Items

- **Categories**: every snippet or note belongs to a custom category (by project, client or technology). The Categories section gathers the items of each one.
- **Tags**: add one or more colored labels to each item to build cross-cutting groups (e.g. `network`, `api`, `auth`).
- **Pinned items**: pin the snippets and notes you use most so they stay at the top.
- **Sorting and grouping**: sort lists by modification date, creation date, title or language, and group them by language or category.
- **Home**: shows recent snippets and notes and your categories; in the Glass style, pinned items too. The button at the top right picks how recent snippets are shown: **one line of code**, a **compact list**, or a third view of each style's own (*File list* in Terminal, a numbered *Index* in Typographic, *Tiles* in Glass). The choice applies to every style.

---

## Search Filters

Search looks at titles, descriptions, code, note text, categories and tags. You can narrow it with these filters, also combined:

| Filter | Example | Finds |
| :--- | :--- | :--- |
| `lang:` | `lang:swift` | snippets in a language |
| `tag:` | `tag:cache` | items with a tag |
| `cat:` | `cat:backend` | items in a category |
| `format:` | `format:markdown` | notes in a format |

For example, `actor lang:swift tag:cache` looks for the word *actor* in Swift snippets tagged *cache*.

### Saved Searches

The bookmark button (**Save Search**) keeps the search under a name of your choice. You find it at the top of **Search** and in the sidebar on Mac and iPad, on all your devices. You can keep up to 50, rename them and delete them.

Right-click (Mac) or long-press (iPhone and iPad) an item to pin, duplicate, copy, share or delete it.
