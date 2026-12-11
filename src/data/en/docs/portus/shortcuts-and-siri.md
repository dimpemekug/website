---
title: "Shortcuts and Siri"
description: "Portus actions for the Shortcuts app: open a server, upload files, download a file and list a folder, plus the phrases to use with Siri."
project: "portus"
order: 10
section: "System"
---

Portus adds four actions to the Shortcuts app. You pick the server from the saved ones, searching by name or address. Each action opens its own connection and closes it at the end.

| Action | Parameters | Result |
| :--- | :--- | :--- |
| **Open Server** | Server; **Folder** (optional) | Opens Portus on that server and folder |
| **Upload Files** | **Files**; Server; **Folder** (optional; created if missing); **Replace Files with the Same Name** (off to begin with) | The paths of the files written on the server |
| **Download File** | Server; **Path** | The file, to pass to the next action. Folders can't be downloaded |
| **List Folder** | Server; **Folder** (optional) | The names of files and folders; folders come first and end with `/` |

- Folders and paths are relative to the server's starting folder unless they begin with `/`. Left empty, they mean the starting folder.
- With **Replace Files with the Same Name** off, a file that already exists is uploaded under a free name.
- Only **Open Server** brings Portus to the front; the others work in the background.

## With Siri

You can use these phrases, with the name of a saved server:

- "Open *server* in Portus" or "Connect to *server* with Portus"
- "Upload to *server* with Portus"
- "Download from *server* with Portus"

**List Folder** has no Siri phrase: you use it inside a shortcut.

The actions don't ask for Face ID on locked servers (see [Lock and trusted servers](/en/projects/portus/docs/lock-and-trusted-servers)).
