---
title: "Settings and permissions"
description: "All Recens settings, tab by tab, with their initial values, and the macOS permissions: disk access, automation and the privileged helper."
project: "recens"
order: 11
section: "Reference"
---

Open the settings with <kbd>⌘</kbd> <kbd>,</kbd> or from **Settings** at the bottom of the sidebar.

## General

- **App language**: System, Italiano or English. Changing it reopens Recens.
- **Open at login**: Recens starts with your Mac, without opening the window, and checks in the background.
- **Restore Default Settings…**: doesn't touch the language, added folders, how long previous versions are kept or the choices you made app by app.

## Appearance

- **Windows and bars**: System, Light or Dark.
- **Show Recens in the Dock** and **in the menu bar**: both on; at least one always stays on.
- **Show the number of updates on the Dock icon**: on.
- **Show the system monitor in the menu bar**: off.

## Updates

| Option | At first |
|---|---|
| Check for updates: manually, every hour, every 3, 6 or 12 hours, once a day | Every 6 hours |
| Notify me about new updates | On |
| Install Homebrew updates automatically | Off |
| Include casks that update themselves | On |
| Sources: Homebrew, App Store, apps' own updaters, Homebrew catalog | On |
| Beta versions | Off |
| Run “brew update” before checking | On |
| Show formulae (command-line tools) | On |
| Update with “mas” instead of opening the App Store | Off |

If `mas` is missing and you have Homebrew, there is also **Install “mas”** here; if Homebrew is missing, **Set Up Homebrew…**.

With **Manually** Recens checks only when it opens or when you ask.

## Apps

The folders to look for apps in, the **excluded apps** and the **ignored versions**.

## Catalog

Icons from the apps' websites (on), full descriptions (on) and automatic translation of descriptions (off).

## Cleanup

- **Show developer tools**: off.
- The list of protected items.
- **Look up unknown leftovers on the App Store**: on.
- **Keep the previous version**: for 14 days; you can choose Never, 3, 7, 14 or 30.

## Advanced

The **privileged helper**, clearing the history and looking for new versions of Recens, which happens once a day. Recens restarts into the new version only after finishing the work in progress.

## macOS permissions

None is required.

- **Notifications**: to know when there are updates.
- **Full Disk Access**: to read protected folders in Leftovers and Cleanup.
- **Automation**: the Finder, to move items that belong to the administrator to the Trash, and System Events, for login items.
- **Privileged helper**: a small service that updates apps belonging to the administrator without asking for the password each time. Turn it on in **Advanced** with **Turn On…** and approve it in System Settings. It replaces an app only with a version signed by the same developer and accepts requests only from Recens.
