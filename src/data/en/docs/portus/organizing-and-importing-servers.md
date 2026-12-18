---
title: "Organizing and importing servers"
description: "The Portus server list: groups, colors, sorting, favorite and recent folders, importing from ~/.ssh/config and FileZilla, and sftp:// addresses."
project: "portus"
order: 7
section: "Servers"
---

## The server list

At the top, under **Recent**, is the last folder opened on each server, most recent first: cards to swipe through on iPhone (up to 6), rows in the iPad and Mac sidebar (up to 3). A tap opens the server in that folder.

Each server row shows the icon in the server's (or the protocol's) color, the name, the address and, below, the protocol with a lock if the connection is encrypted and the last connection. A green dot with **Connected** marks connected servers, with the **Disconnect** button next to them; a lock marks locked servers.

- **Groups**: servers with no group come first (under **Servers**, when Recent is shown), then one section per group, in alphabetical order. You choose the group in the server form, under **Organize**.
- **Sort Servers**, in the **More** menu (the three dots): **Manual** (initial), **Name** or **Recently Used**. With **Manual** you drag servers around, within their section.
- **A server's menu**: **Edit…**, **Duplicate** (creates "name copy" with the same credentials), **Disconnect** and **Delete…**. On iPhone and iPad you can also swipe the row for **Delete** and **Edit**.

Deleting a server also removes its saved password, favorite and recent folders and saved syncs. The files on the server stay where they are.

## Favorite and recent folders

**Favorite folders** appear under their server in the list: one tap opens the server right there. Add them with the bookmark button while you're in the folder (see [Browsing and managing files](/en/projects/portus/docs/browsing-and-managing-files)).

The same menu keeps the server's last 8 **recent folders**. With **Reopen the Last Folder** on, a server reopens where you left it. Favorites, recents and the last folder stay on this device: they don't go through iCloud. If you rename or move a folder from Portus, the paths are updated.

## Importing servers

**More › Import Servers…** reads a text file up to 4 MB and detects the format on its own. The list shows the servers found, each with a checkbox; those already in Portus are marked **Already in Portus** and start unchecked. **Import** adds them.

### From ~/.ssh/config

- Each `Host` without wildcards becomes an **SFTP** server with that name.
- Portus reads `HostName`, `Port`, `User`, `IdentityFile` and `ProxyJump`. `Host *` blocks provide defaults, as in OpenSSH; `Match` and `Include` are ignored.
- With `IdentityFile` the method becomes **Private Key**, but you choose the key after importing, in the server's form.
- `ProxyJump` becomes the jump server if it's another `Host` in the same file; only the first hop counts.
- The file has no passwords, so none are imported.

### From FileZilla

Choose FileZilla's `sitemanager.xml` file.

- **FTP**, **FTPS**, **FTPES** and **SFTP** servers are imported, with name, host, port, user and remote folder. Other protocols are skipped.
- Folders in FileZilla's site manager become **groups**.
- **Passwords** are imported into the Keychain, except those protected by a FileZilla master password, which you enter afterwards.
- Servers with a key file become **Private Key**: you choose the key afterwards.

## Opening an address

Portus opens `sftp://`, `ftp://`, `ftps://` (implicit TLS) and `ftpes://` addresses, for example from a link in another app. If one matches a saved server (same protocol, host, port and user), Portus opens it in that folder; otherwise it opens the **New Server** form already filled in.
