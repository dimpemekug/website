---
title: "Browsing and managing files"
description: "Browsing a server in Portus: list or grid, sorting, hidden files, preview, search, renaming, moving, copying between servers, permissions and deleting."
project: "portus"
order: 3
section: "Files"
---

Open a server from the list: Portus connects and shows the starting folder, or the last folder you opened if **Reopen the Last Folder** is on. A tap or a double-click opens a folder or previews a file.

## Moving between folders

- **On the Mac** there's a path bar at the bottom, as in the Finder: click a level to go back to it. On the right, the number of items or of selected ones. The **Go** menu has **Back** (<kbd>⌘</kbd> <kbd>[</kbd>), **Enclosing Folder** (<kbd>⌘</kbd> <kbd>↑</kbd>) and **Open** (<kbd>⌘</kbd> <kbd>↓</kbd>).
- **On iPhone and iPad** a breadcrumb path sits above the files: tap a folder to go back up to it. The title menu lists the parent folders, plus **Copy Path** and **Disconnect**; on iPhone it also has the favorite and recent folders.

## List or grid

In **View Options › View As** choose **List** or **Grid**. The grid shows files as tiles with large thumbnails, fitted to the window's width; the choice is kept between launches. On iPhone and iPad the list comes back while you select items.

## Columns and sorting

In the list, the columns are **Name**, **Date Modified**, **Size** and **Permissions**, shown according to the available space; permissions appear only if the server provides them (not with WebDAV and S3). On wide screens, clicking a column header sorts by it, and clicking again reverses the order.

The **View Options** menu has:

- **Sort By**: **Name**, **Date Modified**, **Size** or **Kind**; **Order** **Ascending** or **Descending**. Folders always come first.
- **Show Hidden and System Files**: files whose names start with a dot, such as `.htaccess`, and the ones Windows, NAS devices and Office leave in folders: `Thumbs.db`, `desktop.ini`, `$RECYCLE.BIN`, `@eaDir`, `#recycle`, `lost+found`, `Icon` and Office's `~$…` lock files.
- **Show Preview** (on iPad and Mac, <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>P</kbd>; on the Mac also in the **View** menu): the preview pane, described below.
- **Refresh** (<kbd>⌘</kbd> <kbd>R</kbd>); on iPhone and iPad also by pulling the list down.
- **Select** (on iPhone and iPad): the bottom bar shows **Download**, **Move To…** and **Delete…** for the chosen items.

## Thumbnails and preview

- Image **thumbnails** (JPEG, PNG, HEIC, GIF, TIFF, WebP, BMP) up to 12 MB come from the server one at a time and stay in a cache on the device. Turn them off with **Show Thumbnails** in settings.
- **Quick Look** downloads the file to a temporary folder and opens it; on the Mac the Space bar does it too. Files over 200 MB go to the download queue instead.
- The **preview pane**, on iPad and Mac, is a panel to the right of the files with the thumbnail, name and details of the chosen item, plus the **Quick Look** (**Open** for a folder) and **Download** buttons.

## An item's menu

Right-click, or touch and hold on iPhone and iPad:

| Command | What it does |
| :--- | :--- |
| **Quick Look** | Previews the file |
| **Download** | Adds the file or folder to the transfer queue |
| **Share…** | On iPhone and iPad, for a file up to 200 MB |
| **Open** | Opens the folder |
| **Rename…** | On the Mac also with <kbd>↩</kbd> |
| **Move To…** | To another folder on the same server |
| **Copy to Server** | To a folder on a saved server, even the same one |
| **Edit Text** | Opens the editor, for files up to 2 MB (see [Editing text files](/en/projects/portus/docs/editing-text-files)) |
| **Edit With** | Mac only: opens the file in another app |
| **Permissions…** | FTP and SFTP only |
| **Get Info** | Name, path, kind, size, date, permissions, owner, group and link target |
| **Copy Path** | Copies the full path on the server |
| **Delete…** | Deletes from the server |

On iPhone and iPad you can also swipe a row: to the left for **Delete** and **Rename**, to the right for **Download**.

## New folders and uploads

The **+** (**Add**) menu has **New Folder**, **Upload Files…**, **Upload Folder…** and **Sync Folders…** (see [Syncing folders](/en/projects/portus/docs/syncing-folders)). You can also drag files and folders into the list to upload them.

On the Mac, a file dragged out of the window to the Finder or Mail is downloaded on the spot; folders can't be dragged out.

Downloaded files go to the Mac's **Downloads** folder; on iPhone and iPad to the Files app, under **On My iPhone › Portus › Downloads**. The folder can't be changed.

## Moving and copying

**Move To…** opens a folder picker on the same server: go into the folder and choose **Move Here**. **Copy to Server** does the same on another server: the file passes through the device (downloaded, then uploaded), and folders are copied with everything in them. The copy shows up in transfers.

## Deleting

**Delete…** asks for confirmation: items disappear **from the server right away**, with no trash, and folders are deleted with everything inside them.

A large folder is deleted several files at a time, and its row shows first how many items were found, then how many have been deleted. If the server refuses or slows down, Portus retries on its own and the row says so. The ✕ button in the row, or **Stop Deleting** in the item's menu, stops it: the folder keeps whatever hasn't been deleted yet.

## Permissions

**Permissions…** shows a grid of **Owner**, **Group** and **Others** against **Read**, **Write** and **Execute**, plus the **Numeric** value (such as `755`) and the **Symbolic** one. **Apply** writes them to the server. With FTP it uses the `SITE CHMOD` command; with SFTP it runs `chmod` on the server, so it doesn't work on servers that accept SFTP but not commands. WebDAV and S3 have no permissions.

## Search

The **Search names, or \*.jpg** field has two scopes:

- **This Folder** filters the list as you type.
- **Subfolders** searches every folder below the open one, after you press Return. It stops at 20 levels, 1,000 results or 5,000 folders.

Search ignores case and accents; `*` and `?` work as wildcards. Hidden files show up only if they're shown in the list. Clicking a result opens its folder.

## Favorite and recent folders

The bookmark button (on iPhone the same items are in the title menu) has **Add This Folder to Favorites** (<kbd>⌘</kbd> <kbd>D</kbd> on the Mac) and the server's **Favorite Folders** and **Recent Folders**. Favorites also appear under the server in the server list (see [Organizing and importing servers](/en/projects/portus/docs/organizing-and-importing-servers)).
