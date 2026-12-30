---
title: "Introduction to Recens"
description: "What Recens is, the app that brings your Mac app updates together: how the window is laid out, what happens at first launch and what you need."
project: "recens"
order: 1
section: "Getting started"
---

Recens keeps the apps on your Mac up to date. It finds the installed apps, works out where each one's updates come from and shows them in one list: Mac App Store, Homebrew and Sparkle, the system many apps use to update themselves. Around this there are the Homebrew catalog, uninstalls, disk cleanup and a few tools for your Mac.

## The window

The sidebar has three blocks:

- **Browse**: Discover, Developers, Categories, Rankings, Collections and New Versions, that is, the [Homebrew catalog](/en/projects/recens/docs/homebrew-catalog).
- **Tools**: Monitor, Startup Items, Maintenance and Homebrew.
- **My Apps**: Installed Apps, Updates, Clean Up Mac and History.

At the bottom are **Settings** and the status of the last check, with the time of the next one. The arrows in the toolbar go back to the previous page or forward to the next.

Closing the window doesn't quit Recens, which stays in the menu bar. From there you see pending updates, install them and start a check.

## At first launch

Recens asks for permission to send notifications, looks for apps in `/Applications` and `~/Applications` and checks for updates right away. It installs nothing by itself until you decide so. Then it checks again every 6 hours; you can change the interval in the [settings](/en/projects/recens/docs/settings).

## With or without Homebrew

[Homebrew](https://brew.sh) is a free, separate package manager for macOS. It isn't required:

| | Without Homebrew | With Homebrew |
|---|---|---|
| App Store and Sparkle updates | Yes | Yes |
| Updates of Homebrew apps | No | Yes |
| Catalog | Browse only | Browse and install |
| Adopting apps installed by hand | No | Yes |
| Cleanup, leftovers, Monitor, startup | Yes | Yes |

### Setting up Homebrew

If Homebrew is missing, the **Set Up Homebrew** guide opens once at first launch. Later you find it under **Set Up Homebrew…** in the catalog, on the Homebrew page and in **Settings › Updates**.

1. **Download Homebrew** gets the official installer, `Homebrew.pkg`, in your browser.
2. Open the file and follow the steps: macOS asks for the administrator password.
3. Come back to Recens, which notices Homebrew by itself and checks for updates again.

If you prefer Terminal, **Use Terminal instead** shows the official command to copy. You always install Homebrew yourself: Recens doesn't do it for you.

## What's in this guide

- [Updating your apps](/en/projects/recens/docs/updating-your-apps) and [Sources and signature checks](/en/projects/recens/docs/sources-and-signature-checks)
- [Installed apps and adoption](/en/projects/recens/docs/installed-apps-and-adoption), [Uninstalling and going back](/en/projects/recens/docs/uninstalling-and-going-back)
- [Homebrew catalog](/en/projects/recens/docs/homebrew-catalog) and [Homebrew packages](/en/projects/recens/docs/homebrew-packages)
- [Disk cleanup](/en/projects/recens/docs/disk-cleanup) and [Leftover files](/en/projects/recens/docs/leftover-files)
- [Monitor, startup and maintenance](/en/projects/recens/docs/monitor-startup-and-maintenance)
- [Settings and permissions](/en/projects/recens/docs/settings) and [Keyboard shortcuts](/en/projects/recens/docs/keyboard-shortcuts)

## Requirements

A Mac with Apple silicon and macOS 15 Sequoia or later. Recens is free, with no ads or in-app purchases, needs no account and sends no data to the developer: see the [privacy policy](/en/projects/recens/privacy/). The interface is in English and Italian.
