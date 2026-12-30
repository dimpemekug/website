---
title: "Quick Panel, Share, Widgets and Siri"
description: "Using CodeVault from other apps: the quick panel in the Mac menu bar, the Share menu, widgets, Spotlight, Shortcuts and Siri."
project: "codevault"
order: 7
section: "Features"
---

## Quick Panel (Mac Only)

The quick panel finds a snippet and copies it without bringing CodeVault to the front. Open it with the `{ }` icon in the menu bar or with <kbd>⌃</kbd> <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd> from any app, as long as CodeVault is running.

| Keys | Action |
| :--- | :--- |
| <kbd>↑</kbd> <kbd>↓</kbd> | Choose a snippet |
| <kbd>Return</kbd> | Copy the snippet |
| <kbd>⌘</kbd> <kbd>Return</kbd> | Open the snippet in CodeVault |
| <kbd>Esc</kbd> | Close the panel |

The search accepts the same filters as the app, such as `lang:swift`. If the snippet has placeholders, the panel asks for the values before copying.

In **Settings › Appearance** you can turn off **Quick Panel in the Menu Bar** or change the shortcut: <kbd>⌃</kbd> <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>, <kbd>⌃</kbd> <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>C</kbd>, <kbd>⌃</kbd> <kbd>⌥</kbd> <kbd>Space</kbd>, <kbd>⌥</kbd> <kbd>Space</kbd> or none. If another app already uses the one you pick, Settings tells you.

---

## Share

In Safari or another app, select some text and choose **Share › CodeVault**. In the form you check the title, choose whether to save it as a **Snippet** or a **Note** and, for a snippet, the language, which the app tries to detect. From a web page with no text selected, the link is saved as a note.

The item appears in CodeVault the next time you open the app.

---

## Widgets and Spotlight

- **Widgets**: **Pinned** shows the snippets and notes you pinned, **Recent** the ones you changed last. They come in three sizes on iPhone, iPad and Mac, plus the rectangular format for the Lock Screen.
- **Spotlight**: system search finds snippets and notes by title, description and tags.

---

## Shortcuts and Siri

| Action | What it does | Siri phrase |
| :--- | :--- | :--- |
| Search | Opens CodeVault with the results of a search | "Search in CodeVault" |
| Copy Snippet | Copies a snippet's code; on iPhone and iPad it opens CodeVault | "Copy a snippet from CodeVault" |
| New Note | Saves a text as a Markdown note | "New note in CodeVault" |

The Shortcuts app also has an action that opens a snippet. Copying from Shortcuts does not ask for placeholder values: the code arrives as it is.

---

## What Leaves the App

Spotlight and widgets receive titles, descriptions, tags and languages, never the code. While the [biometric lock](/en/projects/codevault/docs/security-and-biometrics) is on, snippets and notes do not appear in Spotlight, widgets and Shortcuts; creating a note still works.
