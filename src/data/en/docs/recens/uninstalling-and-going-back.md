---
title: "Uninstalling and going back"
description: "Removing an app with its related files and restoring the previous version after an update: what goes to the Trash and what is deleted."
project: "recens"
order: 5
section: "Your apps"
---

## Uninstalling an app

From an app's **…** menu choose **Uninstall…**. Recens shows how it will be removed and the **related files in your Library**: settings, caches and data.

- **Homebrew** apps are removed with `brew uninstall`.
- The others go to the **Trash**. If they belong to the administrator, macOS may ask for your password.
- Apps that are part of macOS can't be uninstalled.

Among the related files, those recognized by the app's identifier are already selected. Those found only **by name**, or that may be shared with other apps, have an orange label and aren't selected: check before adding them. These files go to the Trash too.

For Homebrew apps there is also **Also remove its settings and support files (zap)**. Be careful: Homebrew deletes these files and they **don't go through the Trash**.

If you already removed an app without Recens, look for what it left in [Leftover files](/en/projects/recens/docs/leftover-files).

## Previous versions

Before a Sparkle or Homebrew update, Recens keeps a copy of the app you have. The copies are in **Clean Up Mac › Versions**, each with its size and the days left before it's deleted automatically.

Apps updated from the App Store have no copy.

### Restoring

1. Open **Clean Up Mac › Versions**, or the **History** tab in the app's details.
2. Press **Restore…** and confirm.

The current version goes to the Trash and the kept one returns to its place. Recens stops offering the version you removed; when an even newer one comes out, it shows up again.

The app's data isn't part of the copy. If the new version has already converted its documents or library, the old one may not be able to read them.

### For how long

The period is 14 days and you change it in **Settings › Cleanup**, or in the right column of the page: 3, 7, 14 or 30 days, or **Never**. If you shorten the period and some copies would expire, Recens asks first.

On an APFS disk the copy takes no extra space until the app's files change.
