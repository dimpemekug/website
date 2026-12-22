---
layout: ../../../../layouts/LegalLayout.astro
title: "Recens Privacy Policy"
description: "Full privacy policy for the Recens app: what data stays on your Mac, which services it contacts to look for updates, and what you can turn off."
lastUpdated: 2026-12-22
---
This policy describes how **Recens**, a macOS app that keeps the other apps on your Mac up to date, handles data.

## Summary

- No account required
- No analytics, advertising SDKs, or tracking
- The developer receives no data from the app
- To look for updates, Recens contacts third-party services (Apple, Homebrew, the websites of app developers)

## Data that stays on your Mac

- the app's preferences
- the history of updates and uninstalls, the list of apps seen, the downloaded catalog and descriptions, and the previous versions kept, in `~/Library/Application Support/Recens`
- the icons downloaded from app websites, in `~/Library/Caches/com.dimpemekug.Recens`

The list of apps, the search for leftover files, the cleanup, and the Monitor read data on your Mac and use it only there, except as described below. Notifications are generated on your Mac.

## Data that leaves your Mac

Every service contacted sees your IP address and, in requests made directly by Recens, the name “Recens” as the program. In addition:

- **Apple (itunes.apple.com)**: the identifiers of the apps installed from the Mac App Store and the country set on your Mac, to learn which versions are available. For full descriptions, the identifier or name of the app whose details you open. To name leftover files, the identifiers Recens doesn't recognize.
- **Homebrew (formulae.brew.sh)**: Recens downloads the public catalog and statistics. The comparison with your apps happens on your Mac.
- **Developers' websites**: for apps that update with Sparkle, Recens reads the list of versions from the address given by the app and downloads updates from there.
- **App websites and GitHub**: catalog icons and descriptions come from each app's website or its project page on GitHub.
- **Commands you installed**: Recens uses `brew` and, if you choose it, `mas`. These programs contact their own services under their own rules; Homebrew has its own usage analytics, which you can turn off with `brew analytics off`.
- **Web search**: if you choose “Search the Web” for a leftover file, your browser opens DuckDuckGo with its name or identifier.
- **Recens updates**: once a day Recens downloads the list of its own versions from GitHub (raw.githubusercontent.com); if you install one, the file comes from GitHub.

These parties handle data under their own rules.

## What you can turn off

In Settings you can turn off each update source, icons from websites, full descriptions, looking up unknown leftovers on the App Store, and looking for new versions of Recens.

## Permissions

- **Full Disk Access** (optional): to read protected folders when looking for leftovers and cleaning up
- **Automation** (Finder and System Events): to move items that belong to the administrator to the Trash, and for login items
- **Privileged helper** (optional): to update apps that belong to the administrator
- **Notifications** (optional): to tell you about updates

## Data collection by the developer

The developer does not collect, receive, sell, or share any user data.

## Deleting your data

To delete all app data: turn off the privileged helper if you turned it on, quit Recens, and delete the `~/Library/Application Support/Recens` and `~/Library/Caches/com.dimpemekug.Recens` folders and the `com.dimpemekug.Recens` preferences. Deleting the first folder also deletes the previous versions kept.

## Changes

Any changes to this policy will be published on this page with a new date.

## Contact

Developer / Publisher: `dimpemekug`

Support email: [dimpemekug.app@gmail.com](mailto:dimpemekug.app@gmail.com)
