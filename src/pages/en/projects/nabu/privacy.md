---
layout: ../../../../layouts/LegalLayout.astro
title: "Nabu Privacy Policy"
description: "Privacy policy for Nabu, the PDF editor for Mac, iPhone and iPad: no data collected, documents stay on your device, network only for long-term signing."
lastUpdated: 2026-12-15
---

Nabu is a PDF editor for Mac, iPhone and iPad. It doesn't collect personal data and doesn't send
any to the developer.

## No data collection

- There are no accounts, sign-ups, analytics, ads or third-party SDKs.
- The app has no server: the developer receives nothing of what you do with Nabu.
- The documents you open, edit and save stay where you keep them: on your device, in iCloud Drive
  or in the cloud service you chose in the Files app or the Finder.

## When the app connects to the internet

In one case only, and only when you ask for it: **long-term digital signatures**. The option is
off to begin with. When you sign with it turned on, Nabu:

- asks the server you chose (DigiCert, Sectigo, GlobalSign, FreeTSA or one you entered) for a
  **timestamp**. The server gets only a fingerprint of the signature, a number computed from the
  document: the document's content never leaves your device;
- asks the checking services named in the certificates themselves (OCSP and revocation lists) for
  the **status of the certificates**, to find out whether they are still valid.

These are third-party services with their own privacy policies. The requests carry no cookies and
nothing is cached. Apart from this, the app doesn't connect to anything.

## iCloud

If iCloud is on, Nabu keeps your **drawn signatures**, the **author name** of your annotations and
your **tool styles** (colors, line widths, watermark, stamps) the same on all your devices. They go
through the iCloud key-value store of your Apple Account: the developer can't see them. The same
goes for Handoff and AirDrop, system services run by Apple.

## Camera, microphone and photos

- The **camera** is used only to scan paper when you choose Scan Documents; the app asks for
  permission the first time.
- The **microphone** is used only to record a voice note on a page, when you choose to; the
  recording stays attached to the PDF.
- **Photos** are picked with the system picker: the app gets only the ones you choose, with no
  access to your library.

## Processing on your device

- **Text recognition** (OCR) of scans and image-only pages runs on your device.
- The **Assistant** (summaries, questions about the document, suggested bookmarks and form
  values) and image descriptions use Apple Intelligence **on your device**: the document's text
  doesn't leave it.
- **Read Aloud** uses the system voices, on your device.
- **Translation** (of selected text and in Reading View) uses Apple's translation service on your device: the text
  doesn't leave it. The first time, the system may download the language packs from Apple.

## Certificates and signatures

- **Digital identities** in your keychain are used where they are: the app doesn't copy them.
- A **.p12 file** you choose to sign with, or to open an encrypted document, is read for that time
  only and isn't saved.
- **Drawn signatures** are saved in the app's folder on your device and, with iCloud on, as
  described above.

## Data that stays on your device

- **Preferences** (zoom, page layout, sidebar, Read Aloud voice, author name and the like) in the
  app's settings.
- **Recent documents**: a list of references to the files, in the app's settings.
- **Widgets**: to show your recent documents, the app puts the name, folder and a thumbnail of
  the first page of each one in a space shared by the app and its widgets, on your device. They
  appear on the Home Screen, the Lock Screen or the Mac desktop only if you add the widget.
- **Page thumbnails**: a temporary cache in the app's folder.

None of this data is read by the developer or sent anywhere else.

## Contact

For privacy questions: https://dimpemekug.com/en/projects/nabu/
