---
title: "Sources and signature checks"
description: "Where Recens gets updates from (Mac App Store, Homebrew, Sparkle, catalog) and how it checks the signature before replacing an app."
project: "recens"
order: 3
section: "Updates"
---

For each app Recens picks a source and writes it below the name.

| Source | How it's recognized | How it's checked | How it's updated |
|---|---|---|---|
| **App Store** | The store receipt inside the app | Asks Apple for the available version | Opens the store, or uses `mas` |
| **Homebrew** | The app belongs to an installed cask | `brew outdated` | `brew upgrade` |
| **Sparkle** | The app declares the address of its own updates | Reads the list of versions from that address | Downloads, checks the signature and replaces the app |
| **Homebrew catalog** | An app with no other source that is in the catalog | Compares the version with the catalog's | Installs it with Homebrew |

Apps that match none of these stay in the list without a check: they update themselves, or you update them by hand.

You can turn off each source in **Settings › Updates**, or in the right column of the Updates page. A source that is off isn't contacted; its apps stay in the list.

## Checks before installing a Sparkle update

Before replacing the app, Recens verifies that the downloaded copy:

- is the same app, with the same identifier;
- is **newer** than the installed one: you never go back by mistake;
- has the right EdDSA signature, if the app declares a key;
- is signed by the **same developer** as the copy you have, with a certificate Apple hasn't revoked.

If a check fails, nothing changes and Recens tells you why. When an app has neither an EdDSA key nor a developer signature, the update can't be verified and isn't installed.

Homebrew apps go through Homebrew's checks, App Store apps through Apple's.

## Phased releases and beta versions

Some developers release a version gradually. In automatic checks Recens waits for your Mac's turn; if you ask for the check yourself, the version shows up right away. Updates marked as critical always show up.

**Beta versions** adds Sparkle's beta channel, for apps that have one. It's off at first.

## App Store with mas

`mas` is a command-line tool for the Mac App Store. In **Settings › Updates**, **Install “mas”** installs it with Homebrew and turns on **Update with “mas” instead of opening the App Store**; if you already have it, turn the option on yourself. macOS asks for the administrator password when an update starts. Apps for iPhone and iPad still open in the store.

## Apps that belong to the administrator

An app installed by a package may belong to the system administrator. Updating it with Sparkle needs the **privileged helper**, which you turn on in **Settings › Advanced**: see [Settings and permissions](/en/projects/recens/docs/settings).
