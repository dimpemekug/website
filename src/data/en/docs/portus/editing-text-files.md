---
title: "Editing text files"
description: "How to edit a text file on the server with Portus: the built-in editor, encodings, checking for other people's changes and, on the Mac, Edit With another app."
project: "portus"
order: 4
section: "Files"
---

A configuration file, an HTML page or an `.htaccess` can be fixed without downloading it by hand: Portus downloads the file to a temporary folder, opens it and uploads it back in place when you save.

## The Portus editor

Choose **Edit Text** in the file's menu. The editor uses a fixed-width font, with no autocorrect. At the bottom are the path, the encoding, **CRLF** for files with Windows line endings, and **Edited** when there are changes to save.

- **Limit**: 2 MB. A bigger file has to be downloaded.
- **Encodings**: UTF-8 (also with a BOM) and UTF-16 with a BOM. The file's encoding and line endings are kept. Files in other encodings, such as Latin-1, and binary files don't open.
- **Save** (<kbd>⌘</kbd> <kbd>S</kbd>) uploads the file to the server.
- **Close** with unsaved changes asks whether to **Save**, **Discard Changes** or go back to the editor.

### If the file changed on the server

Before saving, Portus checks the file's size and date on the server. If someone changed it after you opened it, Portus warns that saving replaces their changes with yours: you can choose **Replace the Server's Version** or cancel.

## Edit With another app (Mac)

On the Mac, **Edit With** opens the file in the **Default App** for that type or in one of the apps that open it. Portus watches the local copy: **every save** is uploaded to the server shortly after, and a notice says whether it worked.

- The same 2 MB limit applies, but any encoding works.
- Here Portus **doesn't check** whether the file changed on the server: saving replaces the server's version.
- Choosing **Edit With** again on the same file reopens it without downloading it.
- When you disconnect from the server, the local copies are deleted.
