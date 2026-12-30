---
title: "How to update every app on your Mac, not just the App Store ones"
seoTitle: "How to update every Mac app, not just App Store ones"
description: The Mac App Store only updates the apps that came from it. The others update themselves, through Homebrew or not at all. How to tell where each app comes from, how to keep them all current and how to spot a fake update.
seoDescription: "How to update Mac apps that come from the App Store, Homebrew or the web, and how to tell a genuine update from a fake one."
pubDatetime: 2026-12-22T09:00:00Z
modDatetime: 2026-12-22T10:02:00Z
related:
  - app-mac-connessioni-internet-firewall
  - torrent-sicuri-mac-2026
  - macos-27-golden-gate-fine-intel-2026
relatedProjects:
  - recens
sources:
  - title: "Use the App Store to update apps on Mac"
    publisher: "Apple"
    url: "https://support.apple.com/guide/app-store/update-purchased-apps-fir9b01adda3/mac"
  - title: "FAQ (Frequently Asked Questions)"
    publisher: "Homebrew"
    url: "https://docs.brew.sh/FAQ"
  - title: "Homebrew 5.0.0"
    publisher: "Homebrew"
    url: "https://brew.sh/2025/11/12/homebrew-5.0.0/"
  - title: "MacUpdater Shuts Down, Leaving Users Searching for Alternatives"
    publisher: "TidBITS"
    url: "https://tidbits.com/2026/01/09/macupdater-shuts-down-leaving-users-searching-for-alternatives/"
tags:
  - macos
  - cybersecurity
  - productivity
draft: false
---

You open the App Store, go to Updates, click Update All and think you're done. In fact you've only updated the apps you downloaded from there. Your browser, your video player, your text editor and that utility from a developer's website all follow different routes, and some may have been stuck for years with nothing to tell you so. Keeping them all current only takes knowing where each one comes from, and paying attention to who is offering the update.

<figure>
  <img
    src="https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=1200&q=80"
    alt="An open MacBook on a wooden table, with app icons in the Dock at the bottom of the screen"
    width="1200"
    height="1800"
  />
  <figcaption class="text-center">
    In the Dock all apps look alike, but each one may get its updates from a different source.
  </figcaption>
</figure>

## Where updates come from

1. **Mac App Store.** The store keeps track of the apps you downloaded with your account and updates them all together. It can also do it on its own: open App Store, choose App Store › Settings and turn on Automatic Updates.
2. **The app itself.** Many apps downloaded from the web check for new versions on their own, often with Sparkle, an open source component widely used by Mac developers. There is usually also a command to check for updates in the menu named after the app. The catch is that the check runs when you open the app: the ones you use twice a year fall behind.
3. **Homebrew.** This is a package manager you use from Terminal, and it also installs apps with windows and icons, which it calls *casks*. It updates the ones you installed with it, not the others.
4. **Nobody.** Some apps have no check at all. For those there's the developer's website, to be visited every now and then.

## Finding out where an app comes from

In the Applications folder, select the app and press <kbd>⌘</kbd> <kbd>I</kbd>: the info window shows the installed version and, for many apps downloaded from the web, the site they came from. For a complete list there's the System Information app: under **Applications**, each row gives the version and the source, and separates App Store apps from those by identified developers.

If you use Homebrew, `brew list --cask` shows the apps it manages.

## Updating with Homebrew

A few commands are enough.

1. **Look.** `brew update` downloads the list of versions, `brew outdated` shows what has fallen behind.
2. **Update.** `brew upgrade` updates everything, `brew upgrade --cask` only the apps. Recent versions of Homebrew show what they are about to do and ask for confirmation.
3. **Apps that update themselves.** For these Homebrew compares the version it actually finds on disk, and only steps in if it looks older. When the comparison isn't reliable it skips them: the `--greedy` option includes them.
4. **Handing over an app you already have.** `brew install --cask --adopt app-name` takes charge of an app you downloaded by hand, if it is identical to the one Homebrew would install.

There is one change to know about. On 1 September 2026 Homebrew disabled the apps in its official catalogue that don't pass the checks of Gatekeeper, the macOS protection that verifies signature and origin: as of December 2026 there are more than 600. If you installed one of them, it won't get any more updates from there, and it's worth looking for a signed version from the developer or an alternative.

## Seeing everything in one list

For years the usual answer was MacUpdater, but it shut down on 1 January 2026. Among the apps that do a similar job there's Latest, free and open source, which covers the App Store and Sparkle. Updatest adds Homebrew and other sources. None of them recognises absolutely everything: apps with no update channel stay out of any list.

[Recens](/en/projects/recens/), free, brings the App Store, Homebrew and Sparkle together in a single list. For Sparkle updates it checks that the new version is signed by the same developer as the one you have, and otherwise doesn't install it; before replacing an app through Homebrew or Sparkle it keeps a copy, so you can go back. It runs on Macs with Apple silicon and macOS 15 or later, and is downloaded from GitHub, outside the Mac App Store. The guide explains [how it picks the source and what it checks](/en/projects/recens/docs/sources-and-signature-checks/).

## Spotting a fake update

An update is also a handy disguise, because it asks for exactly what malware needs: install something, right now. In March 2026 Malwarebytes described a site that imitated CleanMyMac's and told visitors to paste a command into Terminal. Those who did installed a program that steals passwords, browser data and cryptocurrency wallets. Since macOS 26.4 Terminal warns you when you paste a suspicious command, but the warning can be ignored.

1. **Who is asking.** A web page doesn't know which versions you have installed. If a site says your browser or another app needs updating, close the page and check from the app.
2. **What it asks for.** A normal update doesn't involve a command to paste into Terminal. Unless you chose to use Homebrew or a similar tool yourself, stop.
3. **Where it downloads from.** Type the developer's address yourself instead of following the first search result, which may be an advert.
4. **Who signed it.** If macOS says it can't verify the developer, don't force the app open out of habit: look for a signed version first.

> **Tip:** to find out who signed an app, type `codesign -dv --verbose=2` in Terminal followed by a space, drag the app into the window and press Return. The first `Authority` line gives the developer's name, which should stay the same from one version to the next.

## Right away or in your own time

Not all updates are equally urgent. Browsers, mail programs, document readers and anything that opens files or pages received from others should be updated as soon as possible, because that's where a flaw is easiest to exploit. The rest can wait a few days, especially when the main version number changes, say from 4 to 5: it may need a new licence, or change the document format. Before a jump like that it's worth having a recent backup.

The other half of the job is removing things. An app you haven't opened in a year is one less to update, and often [one less program connecting to the internet](/en/posts/app-mac-connessioni-internet-firewall/) without you knowing.

## What to keep in mind

There is no single place on the Mac that updates everything, and there probably won't be as long as apps can come from several sources. A simple habit is enough, though: automatic updates turned on in the App Store, a round of the other apps every now and then, and the rule of always starting from the app or the developer's website, never from an alert that pops up on a web page.
