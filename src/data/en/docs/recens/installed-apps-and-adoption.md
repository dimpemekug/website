---
title: "Installed apps and adoption"
description: "The list of installed apps in Recens: size, last use, filters by source, unused apps and moving apps you installed by hand to Homebrew."
project: "recens"
order: 4
section: "Your apps"
---

**Installed Apps** lists the apps found in `/Applications`, in `~/Applications` and in the folders you add in **Settings › Apps**, also on external disks.

## The list

For each app you see its update source, version, size and last use according to Spotlight. Labels tell you whether it's running, whether it's built on Electron and whether the update is critical.

- Clicking **Name**, **Size** or **Last Used** sorts the list.
- The toolbar buttons switch between **List** and **Grid**.
- **Recalculate Space** measures the apps again.
- The filters split apps by source; separate ones show **Adoptable** and **Not Opened Lately**, that is, apps not opened for more than 90 days.

With the checkboxes, or with <kbd>⌘</kbd> click and <kbd>⇧</kbd> click, you select several apps. With **Select**, one click on each is enough, in the grid too. The **…** menu and the bar at the bottom act on all of them: you update or [uninstall](/en/projects/recens/docs/uninstalling-and-going-back) them together.

## Details

The **Details** button opens a column with three tabs: **Details** (description, location, architecture, signature, notarization), **Release Notes** and the app's **History**, where you can also restore a previous version.

The description comes from the App Store, the project page on GitHub or the app's website. If it's in another language, it can be translated on your Mac.

## Adopting an app in Homebrew

An app downloaded from the developer's website is often in Homebrew too. Adopting it means handing it over to Homebrew, which updates it along with the others from then on. Homebrew must be installed.

- If the version is the same, **Adopt** leaves the app as it is.
- If Homebrew has a newer one, adopting installs it in place of yours and keeps a copy of the current version.
- If yours is newer than Homebrew's, you can't adopt it until Homebrew catches up.
- Apps that Homebrew installs with a package can't be adopted.

**Adopt All**, in the **Adoptable** filter, queues them together.
