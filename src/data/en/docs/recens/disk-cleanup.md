---
title: "Disk cleanup"
description: "How disk cleanup works in Recens: the three risk levels, what is preselected, what goes to the Trash and how to protect an item."
project: "recens"
order: 8
section: "Cleanup"
---

In **Clean Up Mac › Disk** press **Start Scan**. The scan only reads: it deletes nothing and you can cancel it. The bar shows the percentage and the category Recens is measuring.

## The three levels

| Section | What's in it | What is preselected |
|---|---|---|
| **Rebuildable** | App and browser caches, logs, temporary files, AI tool caches, attachments opened from Mail, Homebrew downloads, developer files | Only what is almost certainly no longer needed |
| **To Review** | Installers in Downloads, versions kept by Recens, the Trash | Only installers of apps already installed or older than 30 days |
| **Personal Files** | iPhone and iPad backups, Xcode archives | Never anything |

Some examples of what Recens suggests by itself:

- caches of apps that are **no longer installed**; those of the apps you use stay, because they may hold data for working offline;
- logs older than 7 days and temporary files unchanged for at least 3 days;
- the cache of **closed** browsers: history, cookies and passwords are left alone, and an open browser is always skipped;
- the cache of tools such as Claude Code, Codex and Cursor unchanged for at least a day, never sessions or credentials.

Apple's caches aren't listed.

## Choosing and cleaning

Open a category to choose item by item. **Only Rebuildable** keeps just the suggested items of the first section; **Restore Suggestions** goes back to the initial choice. At the bottom you read how much space you are about to free; **Clean** asks you to confirm.

Not everything ends up in the same place:

- caches, logs, temporary files and kept versions are **deleted right away**;
- installers, Mail attachments, backups and Xcode archives go to the **Trash**, and free space when you empty it;
- **emptying the Trash** can't be undone. If you choose this item it's done first, so what the cleanup moves to the Trash stays there.

Right before deleting, Recens checks again: if an app was opened or a file changed in the meantime, it skips it and tells you.

## Protecting an item

The shield next to an item puts it in the **Protected List**: it will never be selected. You manage the list from the right column or in **Settings › Cleanup**.

## Developer files

Categories for developers are hidden. In **Settings › Cleanup** turn on **Show developer tools** to see Xcode's DerivedData, archives and device support files, simulators and runtimes, and the caches of npm, Gradle, Cargo, Dart and others. Recens doesn't suggest caches that are slow to download again, such as those of Gradle and Maven, or the two newest versions of the device support files.

## Full Disk Access

Some folders, such as Safari's cache, can be read only with **Full Disk Access**. It's optional: without it, Recens shows what it can read.
