---
title: "Leftover files"
description: "Find the files left by apps you already removed: how Recens recognizes them, which are safe to remove, how to keep them and put them back."
project: "recens"
order: 9
section: "Cleanup"
---

When you move an app to the Trash, its settings, caches and data stay in the Library. **Clean Up Mac › Leftovers** looks for them, in your Library and the system one, and groups them by app.

## How it recognizes them

- **From Homebrew's records**, which say which files many apps leave.
- **From the bundle ID**, the app's identifier: if no installed app uses it, the file is orphaned.
- **From the name** of the folder, the same as an app in the catalog that you don't have.

Each group says which app it's from, when Recens last saw it and **why it's proposed**. Files of installed apps, of Apple and of tools still present are excluded.

## Safe or to check

- **Safe to Remove**: Homebrew or the bundle ID show that no installed app uses them. They're already selected, except those modified in the last 30 days.
- **Check First**: found only by name, from the same developer as an app you have, or changed recently. They aren't selected: another app might use them.
- **Development Builds**: left by apps built with Xcode on this Mac. They aren't selected.

If you don't recognize a group, open it to see the files and the reasons, or use **Search the Web**, which opens your browser with its name or identifier.

## Removing, keeping, putting back

**Move to Trash** moves the selected groups; for system files macOS asks for your password. Right afterwards, **Put Back** returns the files to where they were. Until you empty the Trash, you can recover them from there too.

**Keep** takes a group out of the proposals, in later searches as well. You can review kept groups in the **Kept** filter.

## System extensions

A system extension left without its app can't go to the Trash: only macOS removes it. Recens shows it and explains what to do: reinstall the app, then move it to the Trash from the Finder.

## Names from the App Store

To name leftovers it doesn't recognize, Recens asks the App Store about their identifier. Only those bundle IDs reach Apple. You can turn this off in **Settings › Cleanup**, with **Look up unknown leftovers on the App Store**.
