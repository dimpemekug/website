---
layout: ../../../../layouts/LegalLayout.astro
title: "Tonalis Privacy Policy"
description: "Full privacy policy for the Tonalis app: which files it handles, where they're converted, and why your audio never leaves your Mac, with no account or Internet."
lastUpdated: 2026-12-04
---
This Privacy Policy describes how **Tonalis** handles data.

## Summary

- No account is required
- No analytics tools are used
- No advertising SDKs or third-party SDKs are used
- No user tracking takes place
- Tonalis does not connect to the Internet and does not communicate with any server
- Audio and video files are read, analyzed, and converted entirely on the Mac and are never sent to any server, whether the developer's or a third party's

## Data handled by the app

Tonalis handles only:

- the files and folders the user chooses to convert or whose tags the user wants to edit: by dropping them onto the main window, the Tags window, or the Dock icon, with "Convert Files…" or "Edit Tags…", with "Open With…" in the Finder, or with the "Convert with Tonalis", "Open in Tonalis Studio", and "Edit Tags with Tonalis" services
- the contents of these files: the audio, including the audio of videos, and the metadata (title, artist, album, album artist, composer, year, genre, track and disc numbers with their totals, BPM, comment, lyrics, copyright, and artwork), which carries over to the converted file and which the user can edit
- the audio files that arrive in the watched folders the user chooses
- the files the app creates or changes at the user's request: converted files, files exported from the Studio, and files whose tags the user saves
- the app's preferences and presets (see "Data storage")

## Data collection

The developer does not collect, receive, transmit, sell, or share any user data. Tonalis does not communicate with any server, whether the developer's or a third party's.

All data stays on the user's Mac.

## Audio and video files

Loudness, peak, and silence measurements, the waveform, and listening in the Studio are all computed on the Mac.

Files are written to disk only when the user asks:

- **Conversion**: the converted file is written next to the original or in the chosen folder, without ever overwriting existing files.
- **Studio**: to let the user hear the result (side B), Tonalis prepares a converted copy in a temporary folder inside the app's container; the final file is written only with "Export…", to the chosen destination.
- **Tags**: with "Save to File" or "Save", Tonalis rewrites the tags (title, artist, artwork…) in the file chosen by the user, without touching the audio. The new file is prepared in a temporary folder inside the app's container and then copied over the old one; a copy of the original stays in the container for "Restore Original" and is deleted when the Studio or the app closes. Tags are never looked up or sent over the network.
- **Audio from videos**: when needed, the audio is first extracted to a temporary file inside the app's container, then converted.
- Temporary files are deleted when the conversion finishes or the Studio closes.

## Watched folders

If the user adds a watched folder, Tonalis checks the files that arrive in it while the app is running and converts them with the preset chosen for that folder. To tell when a file has finished copying, Tonalis looks at its size and modification date.

After conversion, depending on the option the user chose for that folder, the originals stay where they are, are moved to a subfolder, or are moved to the user's Trash. Tonalis never permanently deletes a file.

## Third-party components

Tonalis contains no analytics, advertising, crash reporting, or other external service SDKs. To read and write audio files it uses:

- **LAME** (GNU LGPL license), included in the app and run locally on the Mac, to create MP3 files
- **Core Audio** and **AVFoundation**, macOS system frameworks, for every other format

Neither communicates with the network.

## Device permissions

Tonalis runs inside the macOS sandbox and can access only the files and folders the user explicitly chooses, by dropping them, opening them, or selecting them in a system panel.

Some features need access to a whole folder: saving converted files next to the originals or in a destination folder, and watching a folder. In these cases Tonalis asks for it with a system panel. Allowed folders are listed in Settings › Permissions, where they can be removed or added in advance.

To remember allowed folders after a restart, the app saves a security-scoped bookmark.

"Open Tonalis at login", off by default, registers the app as a macOS login item; it can be turned off in the app's Settings or in System Settings › General › Login Items.

If "Notify when conversion finishes" is on (it is by default), Tonalis asks for permission to show notifications at the first conversion. Notifications are created on the Mac by the app itself (how many files are ready and how many failed) and do not go through any server; the permission can be changed in System Settings › Notifications.

Tonalis does not request access to the network, camera, microphone, contacts, calendars, location, Photos library, Music library, or biometric authentication.

## Data sharing

Tonalis does not share user data with the developer or with third parties for any purpose: analytics, advertising, profiling, or tracking.

## Where data stays and how to delete it

The app stores the following locally on the Mac, in its own container:

- preferences (`UserDefaults`): selected preset, appearance, language, file destination, number of simultaneous conversions, menu bar icon, format and quality chosen in the window, automatic or manual start, notifications when done
- watched folders with their options, and allowed folders, as security-scoped bookmarks
- presets created or edited by the user, in a file in the app's Application Support folder

To delete them:

- Converted and exported files are part of the user's files and remain after the app is uninstalled.
- Watched folders are removed in Settings › Watched Folders.
- Allowed folders are removed in Settings › Permissions.
- User presets are deleted in Settings › Presets.
- Originals moved to the Trash by a watched folder can be recovered from the Trash until it is emptied.
- Tags saved to a file can be undone with "Restore Original" while the Studio or the app stays open; after that, they can be changed again like any other tag.
- Uninstalling the app removes preferences, presets, and bookmarks, within the limits of the operating system's behavior.

Since the developer does not receive or store any data, the developer cannot access, correct, or delete user data on the user's behalf.

## Children

Tonalis is not specifically directed at children and does not collect personal data from any user, including children.

## Security

The app relies on macOS security mechanisms: App Sandbox, Hardened Runtime, and the file access permissions granted by the user.

No method of on-device storage can be guaranteed to be completely secure.

## Changes to this policy

This Privacy Policy may be updated in future versions of the app. The latest version should be made available at the public privacy policy URL used in App Store Connect.

## Contact

Developer / Publisher: `dimpemekug`

Support email: [dimpemekug.app@gmail.com](mailto:dimpemekug.app@gmail.com)
