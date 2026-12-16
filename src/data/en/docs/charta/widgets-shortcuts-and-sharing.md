---
title: "Widgets, Shortcuts and sharing"
description: "Charta outside the app: note widgets, Shortcuts and Siri, notes in Spotlight, Share › Charta and Handoff between Mac, iPhone and iPad."
project: "charta"
order: 13
section: "System integration"
---

Since Charta 1.3 your project notes can be reached without opening the app. All of this works with folders opened in Charta as projects (see [Folders and linked notes](/en/projects/charta/docs/folders-and-linked-notes)) and stays on your device.

## Widgets

Two widgets, on the Mac (desktop and Notification Center) and on iPhone and iPad (Home Screen):

- **Recent Notes**: the notes you opened last in your projects, with the project name. Small, medium and large; on iPhone and iPad also rectangular on the Lock Screen.
- **Daily Note**: opens today's note in the project you used last, creating it if needed. Small; on iPhone and iPad also circular on the Lock Screen.

A tap or a click opens the note in Charta. Widgets can't read your folders by themselves: they show what Charta saw the last time you opened or saved a note, so they update as you use the app.

## Shortcuts and Siri

In the Shortcuts app, Charta has five actions:

| Action | What it does |
|---|---|
| **New Note** | creates a note in a project, with an optional title and text |
| **Add to Daily Note** | adds text at the end of today's note in the project, creating it if needed |
| **Add to Note** | adds text at the end of a note |
| **Get Note Text** | returns the Markdown text of a note, to pass on to other actions |
| **Open Note** | opens a note in Charta |

Notes are picked by name among your project notes; the daily note uses the folder, file name and template from the project settings (see [Templates, daily notes and versions](/en/projects/charta/docs/templates-daily-notes-and-versions)). Three actions also work with Siri, with no setup: "Add to today's note in Charta", "New note in Charta" and "Open a note in Charta".

If a project's folder can no longer be reached, the action says so: just open the folder again in Charta.

## Spotlight

With **Settings › General › Project Notes in Spotlight** (on at first), project notes can be found with system search, by name and by text; a result opens the note in Charta. Turning it off clears Charta's index. On iPhone and iPad the option is in the **Spotlight** section of the settings.

## Share › Charta

From Safari or another app, **Share › Charta** sends text or a web page to a project:

- **Where**: **Daily Note** (at the end of today's note) or **New Note**;
- **Project**: one of your Charta projects (the list appears once you've opened at least one folder in the app);
- the title of the new note, or the **Link Title** of the page in the daily note;
- the text, which you can edit before **Add**.

The web page becomes a Markdown link. The extension doesn't write to the folder itself: Charta does it as soon as it opens (on the Mac right away, if it's already open).

## Handoff

The note you're writing moves to your other device with Handoff, with the cursor in the same place. The project's folder must be reachable from both devices (in iCloud Drive, for example) and already be among Charta's projects on both: Charta recognizes it by the folder's name. On the Mac it also works with a recently opened document.
