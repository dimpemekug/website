---
title: "Recens"
seoTitle: "Recens: update and clean up your Mac apps"
applicationCategory: "UtilitiesApplication"
seoDescription: "Mac App Store, Homebrew and Sparkle updates in one list, plus an app catalog, uninstalls and Mac cleanup. Free, with no ads."
description: "Keeps your Mac apps up to date: it brings Mac App Store, Homebrew and Sparkle updates into one list, and adds an app catalog, uninstalls, leftover files and disk cleanup. Free, with no ads or in-app purchases."
pubDatetime: 2026-12-22T00:00:00+01:00
draft: false
tags: ["macOS", "Homebrew", "updates", "cleanup"]
download: "https://github.com/dimpemekug/Recens-releases/releases/latest"
privacyDataTypes: "preferences, the list of installed apps, the history of updates and uninstalls and, to look for new versions, the app identifiers sent to Apple"
privacyStorageNote: "Preferences, history, the catalog and previous versions stay on your Mac and no data reaches the developer. To find updates the app contacts Apple, Homebrew, GitHub and developers' websites, which see your IP address; each source can be turned off."
privacyUpdatedAt: "December 22, 2026"
privacyUrl: "/en/projects/recens/privacy/"
---

## What is Recens?

Recens keeps the apps on your Mac up to date. It finds them by itself, works out where each one's updates come from (the **Mac App Store**, **Homebrew** or **Sparkle**, the system many apps use to update themselves) and shows everything in one list, from which you install them. The same window holds the Homebrew app catalog, uninstalls, disk cleanup and a few tools to keep an eye on your Mac. The name is Latin: *recens* means “fresh”, “recent”.

## Key Features

- **One list**: updates from every source together, with the version, plus size and release notes when the source publishes them
- **Update All**: queues the updates, smallest first, and installs them one at a time; major versions are left for you to confirm app by app
- **App Store**: Recens opens the store page, or updates with the `mas` tool if you choose it; with Homebrew, Recens installs it for you
- **Signature checks**: a Sparkle update is installed only if its signature matches the developer of the app you already have, and never if the version isn't newer
- **Go back to the previous version**: before updating with Homebrew or Sparkle, Recens keeps a copy of the app for 3, 7, 14 or 30 days
- **Background checks**: from every hour to once a day, with notifications; if you like, minor Homebrew updates install by themselves when the app is closed
- **The Homebrew catalog**: thousands of apps to browse by category, developer, collection and ranking, with what's new in the last 30 days and descriptions you can translate on your Mac
- **Adoption**: an app you installed by hand can move to Homebrew, which keeps it updated from then on
- **Installed apps**: size, last use and origin of each one, as a list or a grid, with those not opened for more than 90 days
- **Thorough uninstalls**: remove one app, or several at once, along with their related files, which you choose
- **Disk cleanup**: caches, logs, installers and, for developers, files from Xcode and other tools, split into what rebuilds itself, what needs a check and personal files
- **Leftover files**: what apps you already removed left behind, with the reason Recens lists it; it goes to the Trash and can be put back
- **Monitor**: CPU, memory, GPU, network, disk, battery, temperatures and fans, also in the menu bar
- **Startup items and maintenance**: turn off or remove what starts with your Mac; four macOS fixes for specific problems, with the command in plain sight
- **Homebrew packages**: installed formulae, unused dependencies, space, services and a check of the installation
- **Private**: no account, and no data sent to the developer
- **No subscription**: free, with no ads and no in-app purchases

Without Homebrew you still get App Store and Sparkle updates, cleanup and the tools; you can browse the catalog, but installing needs [Homebrew](https://brew.sh). A three-step guide explains how to set it up, and Recens finds it without being reopened.

## Platforms

**Mac** with Apple silicon and macOS 15 Sequoia or later; it doesn't run on Intel Macs. Interface in English and Italian, with light and dark appearance. Recens is not on the Mac App Store, because the sandbox the store requires wouldn't let it replace other apps: download it as a disk image (DMG) signed with Developer ID and notarized by Apple from the [releases page on GitHub](https://github.com/dimpemekug/Recens-releases/releases/latest). Later versions arrive from within the app.
