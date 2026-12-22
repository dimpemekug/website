---
title: "Monitor, startup and maintenance"
description: "Recens tools for your Mac: a Monitor for CPU, memory and temperatures, startup items to turn off or remove, and four macOS fixes."
project: "recens"
order: 10
section: "Tools"
---

## Monitor

It shows CPU (with every core), memory, GPU, network, disk, battery (cycles and maximum capacity), temperatures and fans, updated every 2 seconds. Data your Mac doesn't have, such as fans on a MacBook Air, doesn't appear.

Recens reads these values only while the page is open or the Monitor is in the menu bar. To have it there, turn on **Settings › Appearance › Show the system monitor in the menu bar**: next to the clock you see the CPU percentage and, with a click, memory, GPU, network, temperature and battery.

## Startup Items

The page brings together what starts by itself:

- **Needs Fixing**: items whose program no longer exists. They can't start; **Remove All** removes them together.
- **Open at Login**: the apps that open when you log in.
- **Your Account**, **All Users** and **System**: third-party background services, with the app they belong to.

The switch turns an item off without removing it. An app you turn off leaves the list in System Settings, but Recens remembers it so you can turn it back on. The trash button removes the item: a service's file goes to the Trash, while an app stays where it is and just stops opening at login. For system services macOS may ask for your password.

To read the apps that open at login Recens uses System Events: the first time, macOS asks for the **Automation** permission. Apps allowed to run in the background are managed in **System Settings › General › Login Items**.

## Maintenance

Four macOS commands, each for a specific problem. They don't make your Mac faster: use them only if you have that problem.

| Problem | Fix | Password |
|---|---|---|
| Previews and thumbnails don't appear | Resets Quick Look | No |
| Apps appear twice in “Open With” | Rebuilds the Launch Services database | No |
| Some websites don't open | Flushes the DNS cache | Yes |
| Search doesn't find your files | Reindexes Spotlight | Yes |

Reindexing can take an hour and slows your Mac down meanwhile. Each card, when open, shows the exact command, which you can copy. With the privileged helper on, no password is needed.
