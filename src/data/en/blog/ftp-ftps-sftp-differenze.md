---
title: "FTP, FTPS or SFTP: the differences and which to choose"
description: Your hosting panel or NAS offers FTP, FTPS and SFTP, and the names are so alike they seem to be the same thing. They aren't. How they work, what each one protects and which to use for a website, a server or a NAS.
seoDescription: "FTP, FTPS and SFTP explained: how they work, why plain FTP exposes your password and which protocol to choose for a website, a server or a NAS."
pubDatetime: 2026-12-11T09:00:00Z
related:
  - app-mac-connessioni-internet-firewall
  - passkey-addio-password-2026
  - backup-iphone-webdav-s3
relatedProjects:
  - portus
sources:
  - title: "RFC 959: File Transfer Protocol (FTP)"
    publisher: "IETF"
    url: "https://www.rfc-editor.org/rfc/rfc959.html"
  - title: "RFC 4217: Securing FTP with TLS"
    publisher: "IETF"
    url: "https://www.rfc-editor.org/rfc/rfc4217.html"
  - title: "SSH File Transfer Protocol (draft-ietf-secsh-filexfer-13)"
    publisher: "IETF"
    url: "https://datatracker.ietf.org/doc/html/draft-ietf-secsh-filexfer-13"
  - title: "Stopping FTP support in Firefox 90"
    publisher: "Mozilla"
    url: "https://blog.mozilla.org/security/2021/07/20/stopping-ftp-support-in-firefox-90/"
  - title: "Servers and shared computers you can connect to on Mac"
    publisher: "Apple"
    url: "https://support.apple.com/guide/mac-help/servers-shared-computers-connect-mac-mchlp3015/mac"
tags:
  - networking
  - cybersecurity
  - macos
draft: false
---

You open your hosting panel to upload a website, or your NAS settings to reach your files from outside, and find three almost identical options: FTP, FTPS and SFTP. They look like flavors of the same protocol, but two of them protect your password and files and one doesn't, and the third has nothing to do with FTP apart from the name. Knowing how they work helps you pick the right one and understand the messages your app shows the first time you connect.

<figure>
  <img
    src="https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=1200&q=80"
    alt="A Linux terminal prompt with the username in green and the sudo command in white on a black background"
    width="1200"
    height="900"
  />
  <figcaption class="text-center">
    SFTP runs over the same SSH connection used to type commands on the server.
  </figcaption>
</figure>

## FTP: the old protocol, all in the clear

FTP is one of the oldest internet protocols: the version still in use today is described in a 1985 document. It was born when the network was made of universities that trusted each other, and it shows: username, password and files travel **in the clear**. Anyone on the same network, such as public Wi-Fi, or along the way can read them.

It has another quirk: it uses two connections, one for commands (usually on port 21) and a new one for every transfer or file listing. That's why FTP often struggles with routers and firewalls, and why **passive mode** exists, where the client opens the second connection too.

Browsers have given up on it: Chrome and Firefox removed FTP support in 2021, citing security and low usage.

## FTPS: the same FTP, with encryption

FTPS is plain old FTP protected by TLS, the same encryption used by HTTPS websites. Commands, passwords and files travel encrypted, and the server presents a certificate that proves its identity. It comes in two variants, which apps name in different ways:

1. **Explicit TLS (FTPES).** The connection starts as normal FTP on port 21, then the client asks to switch to encryption before sending the password. It's the method described by the 2005 standard and the one to prefer.
2. **Implicit TLS.** The connection is encrypted from the start, on a dedicated port, usually 990. It's an older variant, never standardized and now considered obsolete, but some servers still use it.

FTPS keeps FTP's two connections. In fact, with the channel encrypted, firewalls can no longer read which port to open, so passive mode becomes almost mandatory.

## SFTP: a different protocol, inside SSH

Despite the name, SFTP isn't FTP. It's a protocol designed from scratch to work inside **SSH**, the encrypted connection administrators and developers use to work on servers remotely. It uses a single connection, usually on port 22, with the same encryption and sign-in as SSH.

In practice that means two things:

1. **It's often already there.** A Linux server, a VPS or many NAS devices with SSH turned on speak SFTP without installing anything else.
2. **You can sign in with a key** instead of a password: a pair of cryptographic keys, whose private half stays on your device. It's safer than a password and can't be guessed.

On the first connection the client shows the **fingerprint** of the server's key and asks whether to trust it. It isn't a formality: if you compare it with the one given by your host or administrator, you know you're talking to the right server. If the fingerprint changes one day for no reason, stop and ask.

> **Tip:** if your app warns that the server's identity has changed, don't accept it automatically. The reason is usually harmless, such as a reinstalled server, but it's also exactly what you'd see if someone got in the middle of the connection.

## Which to choose

1. **SFTP, when it's available.** For a VPS, a company server or a NAS with SSH it's the simplest and safest choice: one port, one connection, key sign-in.
2. **FTPS with explicit TLS, if the service offers only FTP.** Many shared hosts provide FTP and FTPS but not SSH: in that case choose the TLS version and accept the certificate only after checking it.
3. **Plain FTP, hardly ever.** It may make sense on a home network, for files that aren't confidential, on a device that can't do anything else. Never from public Wi-Fi, and never with a password you also use elsewhere.

If your hosting panel shows FTP credentials, try connecting over SFTP with the same details on port 22: with many services it works, and it's often mentioned in their documentation.

## Which client to use

The Mac's Finder connects to an FTP server with **Go › Connect to Server…**, but read-only: Apple itself points to a dedicated app for uploading files. To really work you need a client that supports SFTP and both kinds of FTPS, shows fingerprints for you to confirm instead of accepting them silently, and keeps passwords in the Keychain. [Portus](/en/projects/portus/), free and coming to the App Store for iPhone, iPad and Mac, does this along with [WebDAV and Amazon S3](/en/posts/backup-iphone-webdav-s3/), and its guide explains [what to do with fingerprints](/en/projects/portus/docs/lock-and-trusted-servers/).

## In short

FTP, FTPS and SFTP all do the same job, moving files between your device and a server, but only two of them do it without showing your password to whoever is listening. FTP sticks around because it's simple and even the oldest devices understand it, but it's best treated as a fallback. When you can choose, SFTP with a key is the way to go; FTPS is a good alternative when SSH isn't available.
