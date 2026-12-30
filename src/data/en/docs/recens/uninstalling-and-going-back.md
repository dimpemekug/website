---
title: "Uninstalling and going back"
description: "Removing one or more apps with their related files and restoring the previous version after an update: what goes to the Trash and what is deleted."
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

## Uninstalling several apps at once

1. In **Installed Apps** press **Select** and click the apps to remove, in the grid too. The checkboxes, <kbd>⌘</kbd> click, <kbd>⇧</kbd> click and <kbd>⌘</kbd> <kbd>A</kbd> work as well.
2. Press **Uninstall … Apps…** in the bar at the bottom, or <kbd>⌘</kbd> <kbd>⌫</kbd>.
3. In the confirmation sheet check the apps, and open a row to see its related files. At the bottom you read how many apps and files you are about to remove, and the space they take.

Related files and the zap option follow the same rules as for a single app; zap applies to all the selected Homebrew apps. Apps that are part of macOS are listed as impossible to uninstall.

Apps are removed one at a time, and if one fails the others go on. Those that belong to the administrator are handed to the Finder together, so the password is asked once; casks installed with a package may ask for it on their own. At the end a summary tells you which apps were removed, the space freed or moved to the Trash, and why any app stayed.

In the right column, the unused apps card has a **Choose What to Uninstall…** button: it opens the same sheet with the apps not opened for more than 90 days, none of them selected.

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
