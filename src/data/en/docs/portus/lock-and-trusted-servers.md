---
title: "Lock and trusted servers"
description: "Security in Portus: fingerprints to confirm, trusted servers, locking the app and single servers with Face ID, and what goes through iCloud."
project: "portus"
order: 8
section: "Privacy and Security"
---

## Confirming a server's identity

The first time you connect to an SFTP server, or to an FTPS, FTPES, HTTPS WebDAV or S3 server, Portus shows **Unknown Server Identity** with the fingerprint of the SSH key or the certificate, in the `SHA256:…` format OpenSSH uses too. Compare it with the one given by the server's administrator, then choose **Trust** or **Cancel**.

If the fingerprint changes later, Portus shows **Server Identity Changed** with the **Before** and **Now** fingerprints. It may be a server reinstall, but also someone getting in the middle: choose **Trust New Identity** only if you know why it changed.

FTP servers without TLS and WebDAV over HTTP have nothing to confirm: data travels unencrypted.

## Trusted servers

Accepted fingerprints are in **Settings › Trusted Servers** on iPhone and iPad, and in the **Security** tab on the Mac. Each row shows `host:port`, **SSH key** or **TLS certificate**, and the fingerprint. **Forget** removes one entry (on iPhone and iPad by swiping the row), **Forget All…** removes them all: on the next connection Portus asks again.

Fingerprints stay on this device and don't go through iCloud. The [Files app and the Finder](/en/projects/portus/docs/files-app-and-finder) use the ones accepted in the app.

## Locking the app

In **Settings › Lock** turn on **Require Face ID** (or Touch ID, or the device passcode, depending on what's available). Portus locks at launch and when you come back to it: on iPhone and iPad after going to the background, on the Mac after switching to another app. **Lock Again** chooses when: **Immediately**, **After 1 Minute**, **After 5 Minutes** or **After 15 Minutes**.

With the lock on, the content is blurred in the app switcher on iPhone and iPad. Turning the lock on or off asks for authentication.

If the device has no passcode set at all, the lock can't ask for anything and lets you through.

## Locking a single server

In a server's form, under **Organize**, turn on **Require Face ID to Open**. Opening that server shows **"name" Is Locked** with a button to unlock it. An unlocked server stays open until the app locks again, even if the app lock is off.

### What the lock doesn't cover

The lock applies in the app. It doesn't apply in the **Files app** and the **Finder**, where locked servers can still be browsed, nor in the **Upload Files**, **Download File** and **List Folder** Shortcuts actions.

## Passwords, keys and iCloud

- Passwords, private keys and S3 access keys are kept in the **Keychain** and sync with iCloud Keychain, if you use it.
- With **Sync Servers with iCloud** (on to begin with, in **Settings › iCloud**) the server list moves between your devices: name, address, protocol, port, username and starting folder, without passwords.
- The list order, last connection, trusted servers, transfers and settings stay on this device.
