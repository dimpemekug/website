---
title: "Back Up Your iPhone to WebDAV or S3: Home NAS and Cloud"
description: Your iPhone's photos, scans, and documents can go to a home NAS or an S3 storage space, not just iCloud. What WebDAV and S3 are, what to set up on the server, and how to upload files by hand or automatically with Shortcuts.
seoDescription: "How to keep a copy of your iPhone files on a NAS over WebDAV or in S3 storage: what to set up, how to upload files, and how to automate it."
pubDatetime: 2026-12-13T08:00:00Z
modDatetime: 2026-12-30T08:00:00Z
related:
  - ftp-ftps-sftp-differenze
  - local-first-app-offline-sincronizzazione-2026
  - fumetti-manga-server-komga-kavita-iphone
relatedProjects:
  - portus
sources:
  - title: "Back Up Business Data"
    publisher: "CISA"
    url: "https://www.cisa.gov/audiences/small-and-medium-businesses/secure-your-business/back-up-business-data"
  - title: "Delete and recover photos and videos on iCloud.com"
    publisher: "Apple"
    url: "https://support.apple.com/guide/icloud/delete-and-recover-photos-and-videos-mm08b49040b5/icloud"
  - title: "HTTP Extensions for Web Distributed Authoring and Versioning (WebDAV)"
    publisher: "IETF"
    url: "https://www.rfc-editor.org/rfc/rfc4918.html"
  - title: "Uploading objects"
    publisher: "Amazon Web Services"
    url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/upload-objects.html"
  - title: "Pricing"
    publisher: "Cloudflare"
    url: "https://developers.cloudflare.com/r2/pricing/"
tags:
  - mobile
  - cloud-computing
  - networking
draft: false
---

On an iPhone, photos, scanned PDFs, and work documents usually live in one place: the phone, and at most iCloud. If you have a NAS at home, or S3-compatible storage, you can keep a second copy that depends on no one but you. Getting there takes two protocols the iPhone doesn't use for backups on its own, WebDAV and S3, and an app that speaks them. Here's what they are, what to set up on the server, and how to upload your files, by hand or automatically.

<figure>
  <img
    src="https://images.unsplash.com/photo-1597852074816-d933c7d2b988?w=1200&q=80"
    alt="An open hard drive, with its platter and read head lit by an orange light"
    width="1200"
    height="800"
  />
  <figcaption class="text-center">
    Every drive fails sooner or later: that's why a copy of your files belongs somewhere else.
  </figcaption>
</figure>

## Why iCloud isn't enough

iCloud is **sync**, not a backup in the strict sense: if you delete a photo with iCloud Photos turned on, Apple explains that it's removed from all your devices. The same goes for a file deleted by mistake in iCloud Drive once the trash has been emptied. It's convenient for having everything everywhere, but it doesn't protect you from mistakes.

Backup people have been repeating the **3-2-1 rule** for years: three copies of your data, on two different media, with one in another location. For iPhone files that means, in practice, the phone, iCloud, and a third copy on something you control: a NAS at home or a cloud storage space you picked yourself.

## WebDAV and S3 in brief

1. **WebDAV.** It's an extension of HTTP, the web's protocol, that lets you read and write files on a server as if it were a folder. Many NAS devices and services speak it: on a Synology you turn it on by installing the **WebDAV Server** package, which uses port 5005 for HTTP and 5006 for HTTPS; on Nextcloud the address looks like `https://server/remote.php/dav/files/<user>/`.
2. **S3.** It's Amazon S3's protocol for "object" storage, which has become a de facto standard: Cloudflare R2, Backblaze B2, and many others use it too, and MinIO lets you run it on your own server. Files live inside a **bucket**, and instead of a username and password you use an access key and a secret key. Some services have a free allowance: Cloudflare R2, for example, includes 10 GB a month.

Which one to pick depends on what you already have. With a NAS at home, WebDAV is the shortest path. Without a NAS, or if you want a copy far from home, S3 storage costs little and needs no maintenance.

## What to set up on the server

1. **Encrypted connections only.** With WebDAV use HTTPS, never HTTP: over HTTP the password travels in plain text, just like FTP (we covered this in [FTP, FTPS, or SFTP](/en/posts/ftp-ftps-sftp-differenze/)). S3 already works over HTTPS.
2. **Access just for the backup.** On the NAS, create a user that sees a single shared folder; on S3, create a key limited to the backup bucket instead of using the account's main one. If you lose the phone, you revoke that access and that's it.
3. **A folder structure.** For example `Backup/iPhone/Photos` and `Backup/iPhone/Documents`: finding a file a year from now will be easier.
4. **Access from outside the home**, if you need it. A NAS reachable from the internet needs a fixed address or dynamic DNS, a port opened on the router, and a valid certificate: it's where things most often go wrong. If you only back up on your home Wi-Fi, you can skip it.

## Uploading files by hand

You need a client that speaks WebDAV and S3. [Portus](/en/projects/portus/), the app I develop for iPhone, iPad, and Mac (free, coming to the App Store), supports them along with FTP and SFTP. Once the server is added, there are two ways to copy files:

1. **Upload Files… or Upload Folder…** from the server folder's **+** menu: pick files from the Files app and they go into the transfer queue.
2. **Sync Folders…** in the **This Device → Server** direction: Portus compares the two folders, shows a preview of what it will copy, and transfers only new or changed files. The sync stays saved and you can run it again with one tap.

Transfers keep going when you switch to another app, with the system showing their progress. The steps are in the guide to [syncing folders](/en/projects/portus/docs/syncing-folders/).

## Automating it with Shortcuts

A backup that depends on someone remembering it will be skipped sooner or later. With the Shortcuts app you can make it run on its own:

1. **Create a personal automation** with a trigger like **Time of Day**, for example every evening at 11 p.m.
2. **Add the actions**: **Find Photos**, filtered to the photos of the last few days, then Portus's **Upload Files**, with the server and a folder such as `Backup/iPhone/Photos`. If the folder is missing, it's created.
3. **Remove the confirmation**: on iOS 26 and earlier, turn off **Ask Before Running** in the automation. On iOS 27 you add the automation inside the shortcut (**Edit**, then **Automation**), and you allow it to run without asking from the shortcut's details, under **Privacy**. For some triggers, like time of day, iOS allows it; for others it always asks.

With **Replace Files with the Same Name** off, a file that already exists on the server is uploaded under a new name instead of overwriting the old one. For long videos the app's queue is the better choice: the Shortcuts action uploads files in one go, while the queue shows progress and can be paused.

> **Tip:** a backup is only as good as the first successful restore. Once it's set up, download a couple of random files from the server and open them: it's the only way to know the copy is really there and readable.

## Limits to know about

1. **An interrupted upload starts over.** With WebDAV and S3 it doesn't resume where it stopped, as it does with FTP and SFTP: for large files, Wi-Fi is the better bet.
2. **Very large files on S3.** A single S3 upload is capped at 5 GB; beyond that you need multipart uploads, which Portus doesn't do yet.
3. **You didn't encrypt the copy.** The connection is protected, but on the server the files sit just as you sent them. On a home NAS that's normal; on a cloud service, for sensitive documents, consider encrypting them first or choosing a provider that does it server-side.

## The bottom line

WebDAV and S3 are two different ways to reach the same result: a copy of your iPhone files that doesn't depend on iCloud and lives where you decide, on your home NAS or in cloud storage. The trickiest part is preparing the server, with encrypted connections and dedicated access; the rest is a folder to sync and, if you like, an automation that takes care of it every evening. Once it's set up, the only habit to keep is checking now and then that the files really open.
