---
title: "Homebrew catalog"
description: "Browse and install apps with Recens: Discover, categories, developers, rankings, collections and what's new in Homebrew in the last 30 days."
project: "recens"
order: 6
section: "Homebrew"
---

The **Browse** block in the sidebar shows the apps you can install with Homebrew. The data comes from Homebrew's public catalog and statistics.

## The pages

- **Discover**: the app of the day, categories, three collections that change daily, popular apps and the latest changes.
- **Developers**: those with at least two apps in the catalog, recognized from the app's website or the owner of the project on GitHub, GitLab and similar sites.
- **Categories**: the whole catalog, to filter by category and type (apps, command-line tools, fonts) and sort by popularity or name. The **Show** menu adds beta and nightly versions and discontinued apps.
- **Rankings**: the 100 most installed in 30 days, 90 days or a year.
- **Collections**: eight themed selections, from “A New Mac? Start Here” to “Write and Study”.
- **New Versions**: apps added and updated in the last 30 days. Recens works them out by comparing the catalog with the one it downloaded before, so on the first day the page is empty.

Popularity is the number of installs made with Homebrew, not the number of users.

## Installing an app

1. Select an app to see its description, version, where it downloads from and the macOS version it requires.
2. Press **Install with Homebrew** and confirm.

If you don't have Homebrew yet, **Set Up Homebrew…** opens the [setup guide](/en/projects/recens/docs#setting-up-homebrew).

Homebrew downloads it from the site shown and puts it in Applications. If it installs with a package, macOS asks for your password. Apps you already have show **Installed**, **Update** or **Adopt** (see [Installed apps and adoption](/en/projects/recens/docs/installed-apps-and-adoption)).

From the context menu you can copy the Homebrew name or the install command to use in Terminal.

## Descriptions and icons

Homebrew only gives one sentence per app. When you open the details, Recens looks for a full description on the App Store, GitHub or the app's website, with images if there are any, and keeps it on your Mac for 30 days. **Translate** turns it into the language of Recens using macOS translation, without sending the text to outside services.

Icons and descriptions come from the apps' websites: to avoid contacting them, turn them off in **Settings › Catalog**.
