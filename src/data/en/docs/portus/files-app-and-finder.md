---
title: "Files app and Finder"
description: "Portus servers in the Files app on iPhone and iPad and in the Finder on the Mac: what you can do, how files open and save, and what the limits are."
project: "portus"
order: 9
section: "System"
---

Every server saved in Portus shows up on its own under **Locations** in the Files app on iPhone and iPad and in the Finder sidebar on the Mac, with its name. When you add, rename or delete a server, the location follows. It starts at the server's starting folder.

## What you can do

- Browse folders and open files, which download when needed.
- Save from another app: the edited file goes back to the server.
- Create folders, copy files onto the server, rename, move to another folder on the same server, and delete.

## First time and credentials

The Files app and the Finder use the same servers, passwords and fingerprints as the app. A server whose fingerprint you haven't confirmed yet, or with wrong credentials, shows as not authenticated: open it in Portus first, confirm its identity or fix the details, then go back to the Finder or the Files app.

## Limits

- **Deletions are permanent**: there's no trash, and folders are deleted with everything in them.
- Modification dates and permissions changed in the Finder aren't written to the server.
- Folders are listed again each time: server files don't appear in Recents, tags or Spotlight.
- The app lock and single-server locks don't apply here (see [Lock and trusted servers](/en/projects/portus/docs/lock-and-trusted-servers)).

On iPhone and iPad, the Files app also has the **On My iPhone › Portus** folder, with the **Downloads** subfolder where files downloaded in the app end up.
