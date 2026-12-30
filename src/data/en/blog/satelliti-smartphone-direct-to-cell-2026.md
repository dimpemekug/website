---
title: "Smartphones via satellite: when the signal comes from space"
seoDescription: "Messages, location, and eventually data, with no ground antenna for miles around."
description: Messages, location, and eventually data, with no ground antenna for miles around. Direct links between satellites and ordinary phones are leaving the experimental phase. What already works, what doesn't, and why it matters even for city dwellers.
pubDatetime: 2026-08-31T08:00:00Z
sources:
  - title: "Non-Terrestrial Networks (NTN)"
    publisher: "3GPP"
    url: "https://www.3gpp.org/technologies/deep-dive/ntn-overview"
  - title: "Satellite direct-to-device communication: two approaches for 3GPP global connectivity"
    publisher: "Ericsson"
    url: "https://www.ericsson.com/en/reports-and-papers/ericsson-technology-review/articles/satellite-direct-to-device-communication"
  - title: "Connect to a satellite with your iPhone"
    publisher: "Apple"
    url: "https://support.apple.com/en-us/105097"
  - title: "IRIS² reinforced and accelerated as implementation advances"
    publisher: "European Space Agency"
    url: "https://www.esa.int/articles/iris2-reinforced-and-accelerated-as-implementation-advances"
tags:
  - satellite
  - connectivity
  - mobile
draft: false
related:
  - wifi-8-router-affidabilita-2026
  - smartphone-riparabilita-ecodesign-2026
  - terremoti-magnitudo-intensita-fonti-ufficiali
---

For decades, the satellite phone was gear for polar expeditions and ships in mid-ocean: bulky, expensive, with a clunky antenna and a separate subscription. Today the same capability is arriving, in scaled-down form, inside the smartphones already in our pockets. Not for calling home from the desert, at least not yet, but for something simpler and often more important: sending a message when there are no ground antennas around.

<figure>
  <img
    src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1200&q=80"
    alt="Earth seen from orbit, covered in clouds, with part of a spacecraft in the foreground"
    width="1200"
    height="799"
  />
  <figcaption class="text-center">
    From low orbit, one satellite covers a huge area: the problem isn't reaching the phone, it's sharing the bandwidth.
  </figcaption>
</figure>

## Two roads to the same result

The first road goes through the phone: chips and antennas able to talk to satellites on dedicated frequencies, following the non-terrestrial network standards introduced by the 3GPP consortium starting with Release 17. It's the approach behind the satellite emergency features that have appeared on smartphones in recent years: it works, but only on models built for it.

The second road goes through the sky: low-orbit satellites that behave like flying cell towers and use the same frequencies as mobile carriers. The advantage is huge — they work with phones already in circulation, no new hardware needed — but they require agreements between whoever runs the constellation and whoever owns the spectrum on the ground.

## What already works

- **Emergency requests by message.** The phone guides the user to point it at the sky and sends a request for help with their location, even with no coverage.
- **Text messages.** In several countries some carriers offer SMS and satellite messaging on ordinary phones, aimed at areas with no network.
- **Location sharing.** Useful for hikers and anyone traveling through remote areas, even just to let someone know everything's fine.
- **Low-data apps.** Some messaging and map apps are starting to work in a reduced mode over satellite links.

## The limits still in place

1. **Bandwidth is scarce and shared.** A single satellite beam covers a far larger area than a ground cell, and every user inside it splits the same capacity. Messages yes, video calls no.
2. **You need open sky.** Indoors, in a canyon, or under dense tree cover, the link becomes difficult or impossible.
3. **Slowness and battery.** A message can take tens of seconds to go out, and searching for the satellite drains more power than a normal connection.
4. **Spectrum and regulation.** In Europe the service is moving more slowly than elsewhere: it needs licenses, international frequency coordination, and guarantees against interference. Not to mention the concerns of astronomers and space-debris experts about growing constellations.

> **Tip:** if you hike or travel in isolated areas, check your phone's settings to see whether it supports satellite emergency messaging. Many models offer a demo mode: try it at home, calmly, and not the first time you actually need it.

## What to expect from here

Over the next few years, truly signal-free areas are set to shrink dramatically, first for messages and then, slowly, for data. But the greatest value may show up precisely where the network exists: during floods, earthquakes, or blackouts, when ground antennas stop working, a link from the sky becomes the last line of communication. That's also why the European Union is building its own constellation, IRIS², expected by the end of the decade: satellite connectivity is becoming infrastructure, no longer an accessory for adventurers.
