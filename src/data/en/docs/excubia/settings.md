---
title: "Settings"
description: "Excubia's settings window: general options, profile and mode, encrypted DNS, alerts and timeout, log and data, network filter and app info."
project: "excubia"
order: 12
section: "Reference"
---

Settings are in a window with tabs, which opens with **Settings** at the bottom of the sidebar, from **Excubia › Settings…** or with <kbd>⌘</kbd> <kbd>,</kbd>.

## General

| Setting | Values |
|---|---|
| **Open at login** | Excubia starts at login in the menu bar |
| **Menu bar** | Icon (default), Speed, Graph |
| **Keep Awake in the menu** | off; turning it off stops a running session |
| **Appearance** | System, Light, Dark |
| **Language** | System, English, Italiano; applied after **Restart** |

## Protection

| Setting | Values |
|---|---|
| **Profile** | **Standard** (default) or **Expert**: see [Modes and profiles](/en/projects/excubia/docs/modes-and-profiles) |
| **Mode** | Ask (default), Allow silently, Block silently, Block everything |
| **Block apps' encrypted DNS** | off: see [Blocklists and encrypted DNS](/en/projects/excubia/docs/blocklists-and-encrypted-dns) |
| Expert only: **Allow Apple software**, **Allow signed apps**, **Check incoming connections**, **Allow macOS components**, **Allow Mac App Store apps** | only the first is on at first |

## Alerts

| Setting | Values |
|---|---|
| **Close unanswered alerts** | Never (default), 30 seconds, 1, 2 or 5 minutes |
| **Then** (with a timeout) | Block (default) or Allow, for that connection only |
| **Notify blocked connections** | off; the first time, macOS asks for permission to send notifications |

## Data

- **Keep connection log**: Until restart (default), 1, 7 or 30 days. The log stays on this Mac only.
- **Rules**: **Import…** and **Export…** as JSON.
- **Connection log**: **Clear…** deletes, after a confirmation, the connections in memory and the saved ones, together with the counters.

## Network filter

The filter's **Status**, **Open System Settings**, **Reinstall** and **Uninstall…**: see [Installing the filter](/en/projects/excubia/docs/installing-the-filter).

## About

Excubia's version and a short description of the app.
