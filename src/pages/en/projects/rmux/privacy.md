---
layout: ../../../../layouts/LegalLayout.astro
title: "rMux Privacy Policy"
description: "Full privacy policy for the rMux app: what data is processed, how videos are handled, and why no data ever leaves your Mac."
lastUpdated: 2026-11-16
---
This Privacy Policy describes how **rMux** handles data.

## Summary

- No account is required
- No analytics tools are used
- No advertising SDKs or third-party SDKs that communicate over the network are used
- No user tracking takes place
- The app does not connect to the Internet: it has no network permission, so macOS prevents any connection
- Videos are processed entirely on the Mac and are never uploaded to servers, whether the developer's or third parties'

## Data the app handles

rMux only handles:

- the videos the user chooses to open: with "Open Video…", by dragging them into the window or onto the Dock icon, with "Open With…" from the Finder, or by adding them to the "Merge Videos" window
- the files the user chooses to use while editing: subtitles (SRT, ASS/SSA) and LUT color tables (.cube)
- the files the app creates at the user's request: exported or merged videos, extracted audio, video, or subtitle tracks, frames saved as images, subtitles saved as SRT
- the job queue: queued exports, with the paths of the files involved and the chosen settings (format, encoding, trim, filters, tracks)
- the recent videos list: the name, path, and security-scoped bookmark of the most recently opened videos (eight at most), shown in the empty window and in File › Open Recent
- app preferences: default format and codec, default destination folder, exported file name suffix, interface language and appearance, keyboard shortcuts, preview volume, and the other choices in Settings

Videos are read and processed locally on the Mac, including through the FFmpeg components bundled with the app (see "Third-party components").

## Data collection

The developer does not collect, receive, transmit, sell, or share user data. The app does not communicate with any server.

All data stays on the user's Mac.

## Videos and original files

rMux never modifies the original files: every export, merge, or extraction creates a new file in the destination chosen by the user.

Video metadata (for example track language and title) is read to show it in the app and, if the user edits it, written only to the new exported file, always and only on the Mac.

## Third-party components

rMux includes FFmpeg, distributed under the LGPL license, to analyze, decode, and encode videos. FFmpeg runs locally, inside the app's own sandbox and without network access.

rMux contains no analytics, advertising, crash reporting, or other external service SDKs.

## Sync and cloud

rMux offers no sync features and does not use iCloud. If the user opens videos from, or chooses as a destination, a folder synced by a cloud service (for example iCloud Drive), syncing is handled by that service and by macOS, not by rMux.

## Notifications

rMux can show a local notification when an export, a merge, or the job queue finishes. macOS asks for permission the first time it is needed, and it can be revoked at any time in System Settings › Notifications; notifications can also be turned off in rMux, in Settings › Export. Notifications are generated on the Mac: no push notification service is used.

## Device permissions

rMux runs inside the macOS sandbox and can only access the files and folders the user explicitly chooses, by dragging, opening, or selecting them in a system panel.

To reopen a video or write to the chosen folder even after a restart (for example for queued exports or recent videos), the app saves a security-scoped bookmark to those files and folders. The bookmark gives read-only access to the opened videos and stays on the Mac.

The app does not request access to the camera, microphone, Photos library, contacts, calendars, location, or biometric authentication, and has no network access.

## Data sharing

rMux does not share user data with the developer or with third parties, for any purpose: analytics, advertising, profiling, or tracking.

No data leaves the Mac through the app.

## Where data stays and how to delete it

The app stores locally on the Mac:

- the preferences (`UserDefaults`) listed in "Data the app handles"
- the recent videos list, also in the preferences, with the videos' security-scoped bookmarks
- the job queue, in a file inside the app's container (Application Support), together with the security-scoped bookmarks of the files involved
- the files created at the user's request, in the chosen destination

To delete them:

- Exported files are ordinary user files: they stay where they were saved until the user moves or deletes them, even after the app is uninstalled.
- Exports can be removed from the job queue (Tools › Job Queue).
- The recent videos list is cleared with "Clear List" (empty window or Settings › General) or with File › Open Recent › Clear Menu; turning off "Remember opened videos" empties the list and stops it from filling up again.
- "Restore Default Settings…" (Settings › General) clears the saved preferences, except the language and the recent videos list.
- Uninstalling the app removes the saved preferences, recent videos list, and job queue, within the limits of operating system behavior.

Because the developer receives and stores no data, they cannot access, correct, or delete user data on the user's behalf.

## Children

rMux is not specifically directed at children and does not collect personal data from any user, including children.

## Security

The app relies on macOS security mechanisms: App Sandbox, Hardened Runtime, and the file access permissions granted by the user.

No method of on-device storage can be guaranteed to be completely secure.

## Changes to this policy

This Privacy Policy may be updated in future versions of the app. The latest version should be made available at the public privacy policy URL used in App Store Connect.

## Contact

Developer / Publisher: `dimpemekug`

Support email: [dimpemekug.app@gmail.com](mailto:dimpemekug.app@gmail.com)
