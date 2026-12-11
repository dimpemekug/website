---
title: "Transfers"
description: "The Portus transfer queue: pause and resume, existing files, speed limit, SHA-256 verification, background transfers on iPhone and iPad, notifications."
project: "portus"
order: 5
section: "Transfers"
---

Uploads, downloads and copies between servers all go through the **Transfers** queue. On the Mac the panel opens with **View › Show Transfers** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>T</kbd>) and, to begin with, opens by itself when a transfer starts; on iPad with the **Transfers** button, on iPhone in a sheet. The button shows a progress ring while transfers are running.

## The queue

- **3 transfers run at a time**, each with its own connection; change the number from 1 to 8 in **Settings › Transfers**.
- Folders are transferred with everything in them, recreating the subfolders.
- At the top: **Resume All**, **Pause All** and **Clear Finished**.

| State | Commands |
| :--- | :--- |
| Running or waiting | **Pause**, **Cancel** |
| Paused | **Resume**, **Cancel** |
| Failed | **Retry**, **Remove** |
| Completed | **Show in Finder** on the Mac, Share on iPhone and iPad |

## Pause and resume

A paused or interrupted transfer picks up where it left off:

- **downloads** with every protocol;
- **uploads** with FTP and SFTP only; with WebDAV and S3 they start over.

The queue lasts as long as the app is open: if you quit Portus, unfinished transfers are lost.

## If a file already exists

Portus asks what to do: **Replace**, **Keep Both** (the copy becomes `name 2.ext`, `name 3.ext`…), **Skip** or **Cancel**. The choice applies to every item with the same name; replacing a folder merges the two. In **Settings › Transfers › When an Item Already Exists** you can set a fixed answer instead of **Ask Every Time**.

## Speed limit

In **Settings › Transfers › Speed Limit** choose a cap from 131 KB/s to 52.4 MB/s, shared by all transfers. It applies **only to FTP and SFTP**: WebDAV and S3 aren't slowed down.

## Verifying files

With **Verify Transferred Files** on, at the end Portus compares the size and, if the server can compute it, the SHA-256 fingerprint:

- **SFTP**: with `sha256sum` or `shasum` run on the server;
- **FTP**: with the `HASH` or `XSHA256` commands, if the server knows them;
- **WebDAV** and **S3**: size only.

The status reads **Completed, same size** or **Completed and verified (SHA-256)**. A file that arrives different makes the transfer fail, and **Retry** starts it over.

## In the background on iPhone and iPad

When you switch to another app, transfers keep going and the system shows their progress under the title **Portus Transfers**. If the system stops them, the queue pauses and you can resume it when you come back to the app.

## Notifications

With **Notify When Transfers Finish** (on to begin with) you get a notification when the queue finishes, only if Portus isn't in front: **Transfers Complete**, **Transfers Failed** or **Transfers Finished with Errors**. Permission is asked the first time a transfer starts.
