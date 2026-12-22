---
title: "Homebrew packages"
description: "Managing Homebrew from Recens: installed formulae, unused dependencies, disk space, services, taps and a brew doctor checkup."
project: "recens"
order: 7
section: "Homebrew"
---

**Tools › Homebrew** has two tabs: **Packages** and **Status**. Recens runs the same `brew` commands you would type in Terminal.

## Packages

Here you find the **formulae**, that is, command-line tools and libraries. Apps installed with Homebrew (*casks*) are in **Installed Apps** instead.

The filter separates those **installed by you** from the **dependencies** that came with other packages; **Only with updates** shows the ones to update. In a package's details you see what it depends on and what uses it, and you can:

- **update** it;
- **pin** it, so Homebrew keeps the current version, and unpin it;
- **uninstall** it, if no other package needs it.

**Remove Unused** uses `brew autoremove` to delete dependencies nothing needs any more.

## Status

- **Update Homebrew** runs `brew update`: it updates Homebrew and its lists, not the apps.
- **Space on Disk** splits formulae, the download cache, old versions and unused dependencies, with a button to free what isn't needed. The versions in use stay.
- **Checkup** runs `brew doctor` and explains the warnings. If everything works, many can be ignored: Homebrew itself says so.
- **Services** starts, stops and restarts programs that keep running, such as a database.
- **Taps** lists the extra sources of formulae and casks, which you can remove. Homebrew refuses if something installed comes from there.
