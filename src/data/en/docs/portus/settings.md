---
title: "Settings"
description: "Every Portus setting with its initial value: language and theme, browsing, transfers, iCloud, lock, trusted servers and restoring the defaults."
project: "portus"
order: 11
section: "Reference"
---

On the Mac, settings are in **Portus › Settings…** (<kbd>⌘</kbd> <kbd>,</kbd>), in the **General**, **Browsing**, **Transfers**, **iCloud**, **Lock** and **Security** tabs. On iPhone and iPad they open with the gear at the top left, with the **Appearance**, **Browsing**, **Transfers**, **iCloud**, **Lock**, **Trusted Servers** and **Language** pages.

## General and appearance

| Setting | Initially | Values |
| :--- | :--- | :--- |
| **App Language** (Mac only) | Same as System | Same as System, English, Italiano; Portus needs a restart |
| **Theme** | Automatic | Automatic, Light, Dark |

On iPhone and iPad the language follows the device; **Language** opens the Settings app to choose another one just for Portus.

## Browsing

| Setting | Initially | Notes |
| :--- | :--- | :--- |
| **Show Hidden and System Files** | Off | Files that start with a dot, such as `.htaccess`, and system files from Windows, NAS devices and Office, such as `Thumbs.db` and `@eaDir` |
| **Show Thumbnails** | On | Images up to 12 MB, downloaded in the background |
| **Reopen the Last Folder** | On | A server reopens where you left it |
| **Sort By** | Name | Name, Date Modified, Size, Kind |
| **Order** | Ascending | Ascending, Descending |

The order applies to the servers you open; each open server can change it from **View Options**. Folders always come first.

## Transfers

| Setting | Initially | Values |
| :--- | :--- | :--- |
| **Simultaneous Transfers** | 3 | From 1 to 8 |
| **When an Item Already Exists** | Ask Every Time | Ask Every Time, Replace, Keep Both, Skip |
| **Speed Limit** | No Limit | From 131 KB/s to 52.4 MB/s; FTP and SFTP only |
| **Verify Transferred Files** | Off | Size and, if the server allows it, SHA-256 |
| **Notify When Transfers Finish** | On | Only when Portus isn't in front |
| **Show Transfers When One Starts** | On on the Mac, off on iPhone and iPad | |
| **Remove Completed Transfers** | Off | Failed and paused transfers stay |

**Download Folder** shows where files end up: the Downloads folder on the Mac (with **Show in Finder**), **On My iPhone › Portus › Downloads** in the Files app on iPhone and iPad. It can't be changed.

## iCloud

**Sync Servers with iCloud** is on to begin with. The page explains **What Syncs**: servers (name, address, protocol, port, username and starting folder), **Passwords and Keys** through iCloud Keychain, and what **Stays on This Device** (list order, last connection, trusted servers, transfers and settings). If iCloud isn't set up on the device, the page says so.

## Lock

- **Require Face ID** (or Touch ID, or the passcode): off to begin with. Changing it asks for authentication.
- **Lock Again**: **Immediately**, **After 1 Minute**, **After 5 Minutes** or **After 15 Minutes**.

Details are in [Lock and trusted servers](/en/projects/portus/docs/lock-and-trusted-servers).

## Trusted servers

The list of accepted fingerprints, with **Forget** and **Forget All…** (the **Security** tab on the Mac).

## Restoring the defaults

**Restore Default Settings…** (in **General** on the Mac, at the bottom of the page on iPhone and iPad) brings every setting above back to its initial value, including the order of the server list. It doesn't touch the app lock and its grace period, iCloud sync, the Finder and Files app settings, the language, servers, passwords or trusted servers.
