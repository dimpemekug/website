---
title: "Syncing folders"
description: "How to make a folder on your device match one on the server with Portus, or the other way around: direction, hidden files, deletions, preview and saved syncs."
project: "portus"
order: 6
section: "Transfers"
---

A sync makes one side match the other: it copies new and changed files, in one direction, without merging anything. It's handy, for example, to publish a website from a folder on your Mac or to keep a local copy of a folder on the server.

## Creating a sync

Open the server folder, then **+ › Sync Folders… › New Sync…**.

- **Server Folder**: the open one.
- **Folder on This Device**: pick it with **Choose…**.
- **Direction**: **This Device → Server** (initial) or **Server → This Device**.
- **Include Hidden Files**: off to begin with.
- **Delete Items Missing from the Source**: off to begin with. When on, it removes from the destination whatever is no longer in the source; an orange warning reminds you what will be deleted.

## What counts as changed

A file is copied if its size differs or if it's newer in the source by more than 2 seconds. A file that's newer in the destination with the same size is left as it is. `.DS_Store`, `.localized`, `Thumbs.db` and `desktop.ini` are always ignored, and so are symbolic links on the server.

## The preview

Before changing anything, Portus shows the count: **New Files**, **Changed Files**, **New Folders**, **To Delete** and **Already the Same**, with the amount of data to transfer. Below are the **To Delete**, **To Transfer** and **Skipped** lists (names that are a folder on one side and a file on the other). If there's nothing to do you see **Already in Sync**.

**Start** adds the files to the [transfer](/en/projects/portus/docs/transfers) queue.

- Files deleted on the device go to the Trash when possible.
- Items deleted on the server **can't be recovered**.
- When downloading from the server, changed files replace the local ones without asking.

## Saved syncs

Each sync stays in its server's **Saved Syncs**, with the two folders, the direction, the **deletes extras** label and the date of the last run. **Sync** runs it again with one tap, always through the preview. Delete one by swiping its row; they also go away with their server.

Saved syncs stay on this device. If the local folder was moved or deleted, delete the sync and create it again.
