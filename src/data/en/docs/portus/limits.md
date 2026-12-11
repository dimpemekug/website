---
title: "Limits to know about"
description: "What Portus doesn't do, or does with limits: S3 over 5 GB and over HTTP, supported SSH keys, passive FTP, an unsaved queue, maximum sizes and missing protocols."
project: "portus"
order: 13
section: "Reference"
---

## Protocols

- Portus speaks **FTP**, **FTPES**, **FTPS**, **SFTP**, **WebDAV** (HTTP and HTTPS) and **S3**. There's no SMB and no services such as Google Drive or Dropbox.
- **FTP** uses passive mode only (EPSV, then PASV), which suits almost every server behind a router.
- **SFTP** reads **Ed25519** and **RSA** keys in OpenSSH format, not ECDSA, and doesn't use the SSH agent. There's a single jump server hop. Permissions and SHA-256 verification need the server to accept commands.
- **S3**:
  - always HTTPS with path-style addresses: a MinIO on the local network without TLS can't be reached;
  - files over **5 GB** can't be uploaded yet;
  - files live inside a bucket, not at the root; buckets can't be renamed;
  - renaming or moving a folder copies and deletes every file, so with many files it's slow.
- **WebDAV** and **S3** have no permissions, don't resume interrupted uploads, don't follow the speed limit and are verified by size only.

## Transfers

- The queue isn't saved: if you quit the app, unfinished transfers are lost.
- The download folder can't be changed.
- On the Mac only files, not folders, can be dragged out of the window.

## Maximum sizes

| What | Limit |
| :--- | :--- |
| Quick Look and Share | 200 MB |
| Edit Text and Edit With | 2 MB |
| Thumbnails | Images up to 12 MB |
| Private key file | 64 KB |
| File to import | 4 MB |
| Searching subfolders | 20 levels, 1,000 results, 5,000 folders |
| Recent folders | 8 per server |

## Lock

The app lock and single-server locks don't apply in the Files app, the Finder or the Shortcuts actions that upload, download and list (see [Lock and trusted servers](/en/projects/portus/docs/lock-and-trusted-servers)).
