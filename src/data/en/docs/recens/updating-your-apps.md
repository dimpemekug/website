---
title: "Updating your apps"
description: "The Updates page in Recens: updating one app or all of them, the queue, versions to ignore and automatic Homebrew updates."
project: "recens"
order: 2
section: "Updates"
---

The **Updates** page lists the apps that have a newer version. At the top you read how many there are, how much there is to download (when the sources say so) and when the last check ran. **Check for Updates** runs one now, like <kbd>⌘</kbd> <kbd>R</kbd>.

## Updating one app

Each row shows the version you have and the new one. **What's New** opens the release notes, if the source publishes them. The button next to it says what will happen:

- **Update**: Recens downloads and installs the new version. If the app is open, it quits it and reopens it at the end. If the app doesn't quit, for example because a document needs saving, the update stops and you can try again.
- **Open in App Store**: opens the store page, where you press Update yourself. With the `mas` tool Recens can do this step too: see [Sources and signature checks](/en/projects/recens/docs/sources-and-signature-checks).
- **Install with Homebrew**: the new version comes from the Homebrew catalog. The app was installed by hand, and from then on Homebrew manages it.

## Update All

**Update All** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>U</kbd>) queues the updates that don't need a choice, starting from the smallest. These are left out, to be done one by one:

- **major versions** flagged by Sparkle, which may need a new license;
- **App Store** apps, if you don't use `mas`;
- those that would be replaced with the version in the Homebrew **catalog**.

Tasks run one at a time, with the download progress when its size is known. You can remove the ones that haven't started from the queue; the current one runs to the end. If you quit Recens while it's working, it offers to quit when it's done.

## Ignoring a version or an app

In the **…** menu of a row:

- **Ignore Version** hides only that one: the next version shows up again.
- **Never Check This App** excludes it from the checks.

You can undo these choices in **Settings › Apps**, or from the filter for ignored apps with **Stop Ignoring**.

## Automatic updates

**Install Homebrew updates automatically** is off at first. When it's on, after an automatic check Recens installs only the minor updates (from 1.2 to 1.9, not from 1 to 2) of Homebrew apps that are closed at that moment and that you haven't ignored. With checks set to **Manually** it never runs.

Sparkle and App Store apps are never updated without a click from you.

## When something goes wrong

If a source doesn't answer, Recens still shows the other results; **Show check details** explains which check failed and why. After a failed check it tries again within an hour, up to three times in a row.

An update that fails stays in the list with the reason and a **Retry** button. Below the list, and on the **History** page, you find everything Recens has done.
