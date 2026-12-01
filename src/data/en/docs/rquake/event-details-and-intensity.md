---
title: "Event details and estimated intensity"
description: "What an earthquake's details show in rQuake: event data, estimated intensity, USGS impact, energy, other sources, nearby events and sharing."
project: "rquake"
order: 3
section: "User Guides"
---

## Event data

Tapping an earthquake opens its details. At the top are a map of the area, the magnitude class, the place and how long ago it happened. Tapping the map switches to the **Map** tab, centred on the event (not for archive events).

Right below is the [estimated intensity](#estimated-intensity), then four boxes:

- **Date and time** (local);
- **Depth**;
- **Coordinates**;
- **Distance from you**, if distances are on, otherwise the **UTC time**.

At the bottom, under **Technical details**, are the UTC time (when the box shows the distance), the **Magnitude** with the type used by the agency (for example `ML` or `Mw`), the **Source** that computed the event and the **Event ID**, with the data source and a note that the latest data may be revised. Touching and holding a value shows **Copy**.

The sections below appear only when they have something to show.

## Estimated intensity

The **Estimated intensity** section tells how strongly the earthquake was likely felt at your location (if distances are on) and at your [saved places](/en/projects/rquake/docs/places-and-alerts) within 1000 km. For each point it shows the degree on the **Modified Mercalli scale** in Roman numerals, a word and the distance, with a sentence on the effects for the highest value.

| Degree | Felt | Typical effects |
| :--- | :--- | :--- |
| I | Not felt | Probably nobody felt it |
| II–III | Weak | By a few people at rest, then indoors like a passing truck |
| IV | Light | By many indoors; windows and dishes rattle |
| V | Moderate | By nearly everyone; unstable objects may fall |
| VI | Strong | By everyone, fright; slight damage possible |
| VII | Very strong | Moderate damage to weaker buildings |
| VIII | Severe | Considerable damage to ordinary buildings |
| IX–X | Violent, Extreme | Heavy, widespread damage |

The estimate uses only magnitude, depth and distance, with the Allen, Wald and Worden (2012) equation, the one USGS uses in ShakeMap for a point source. It doesn't know the local ground or the fault's direction, so a real value can differ by about one degree. The same estimate appears in alerts and in Siri's answers.

If an event from the last two days was likely felt (degree II or more) by you or at one of your places, an **After the shaking** section appears below: see [Earthquakes felt and safety](/en/projects/rquake/docs/earthquakes-felt-and-safety).

## Estimated impact

For strong earthquakes USGS publishes some impact estimates, which rQuake shows in the **Estimated impact** section. For INGV or EMSC events it takes them from USGS's solution of the same earthquake, found as in [Other sources](#other-sources).

- **Flagged for tsunami risk**: USGS flags the event to the tsunami warning centres, which assess the risk. It doesn't mean a tsunami happened, and it can happen for inland events too.
- **PAGER green, yellow, orange or red**: USGS's estimate of fatalities and economic losses, from "Casualties and serious damage are unlikely" (green) to "a large-scale emergency" (red).
- **Reports**: how many people told USGS they felt it, through the "Did You Feel It?" questionnaire.

**Open the USGS page** opens the event's page on the USGS site. In the list, events flagged for tsunami risk or with a PAGER level above green have a small icon next to their name.

## I Felt It

The **I Felt It** button adds the event to the diary of earthquakes felt, with how strong it was and a note. Afterwards the details show what you marked instead of the button, with a link to the agency's questionnaire. See [Earthquakes felt and safety](/en/projects/rquake/docs/earthquakes-felt-and-safety).

## How strong is it?

The **How strong is it?** section turns the magnitude into energy:

- the energy released, as an amount of TNT (in kg, t, kt or Mt);
- a comparison with the nearest weaker and stronger well-known earthquakes, for example "7.9 times less than Campi Flegrei 2025 (M 4.6)".

The reference earthquakes are Ischia 2017, Campi Flegrei 2025, Emilia 2012, L'Aquila 2009, Friuli 1976, Norcia 2016, Irpinia 1980, Messina 1908, Turkey 2023 and Japan 2011. Below the weakest of these, the comparison is with an earthquake one magnitude unit smaller.

Each magnitude unit is about 32 times the energy. The comparison is approximate: magnitude types (ML, Mw, mb…) don't match exactly.

## Sequence

If the event belongs to a [sequence](/en/projects/rquake/docs/seismic-sequences-and-archive), a card sums it up and opens it with a tap.

## Other sources

The **Other sources** section asks the other agencies for the same earthquake: from each one it takes the closest event within 90 seconds and 100 km. INGV is asked only for events in the Italian area. With different stations and methods, magnitude and location may differ slightly; agencies that don't know the event are left out.

## Nearby events

**Other events within 50 km** lists the earthquakes of the loaded period around the open one, with their distance from it.

## Links and sharing

In the top bar:

- **Open INGV event page** (or USGS, EMSC, GEOFON): the event's official page on the agency's site;
- **Open in Maps**: the epicentre in Apple Maps;
- **Share**: a picture of the event, made on the device, with map, magnitude, place, time and depth, and the link to the agency's page in the message.

The same actions are available by touching and holding an event in any list, together with **Show on Map**, **Copy Coordinates** and sharing just the link.
