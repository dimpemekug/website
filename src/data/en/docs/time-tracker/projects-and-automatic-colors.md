---
title: "Projects and Colors"
description: "Projects in Time Tracker: hourly rates, VAT, archiving, each project's page and the automatic project colors on Android."
project: "time-tracker"
order: 3
section: "Projects"
---

## Creating and Setting Up a Project

The **Projects** section is the organizational core of Time Tracker:

- **Name and notes**: a clear title (e.g. *E-commerce redesign*, *Cloud consulting*, *Master's thesis*) and optional notes.
- **Period**: optional start and end dates.
- **Billing**: turn it on to set the **hourly rate** (e.g. €65 per hour) and the **VAT rate** (e.g. 22%). For a personal or unpaid project, leave it off: its hours won't count toward the billable share.
- **Archiving**: a finished project can be archived with **Archive** and brought back to the active list with **Unarchive**. An archived project no longer appears among the projects offered for new activities and is left out of the Dashboard and the PDF and CSV reports; its activities stay, though, and its page still shows them. Right after archiving or restoring, **Undo** appears for a few seconds.
- **Deleting**: deleting a project also deletes its hours. On iOS the app asks for confirmation, because the deletion can't be undone; on Android the project disappears right away and **Undo**, in the notice at the bottom, brings it back together with its hours.

The project list can be filtered by **All**, **Active** and **Archived**, and shows the hours logged next to each project.

---

## The Project Page

Tapping a project in the list opens its page:

- at the top, the name with its color and three totals: **Hours**, **Activities** and, if billing is on, **Revenue** (VAT included);
- below, the project's activities grouped by day, with each day's total;
- tapping an activity edits it; swipes resume it with the timer or delete it, as in the activity list;
- **Edit**, at the top, opens the project editor.

From the Projects list the page shows the project's whole history. From the [Dashboard](/en/projects/time-tracker/docs/dashboard-billing-and-exports), tapping a project row shows only the period you were looking at, with its name under the project's: on iOS it opens in a sheet that you close with **Done**, on Android as a page on top of the Dashboard.

---

## A Project's Color

The color lets you recognize a project at a glance in lists and charts.

- **On iOS** you pick it from a grid of system colors in the project editor.
- **On Android** there's nothing to pick: **the color is worked out from the name**.

### How It Works on Android
1. **FNV-1a hash**: the name goes through a purpose-written FNV-1a function (not `hashCode()`), so the same name always gives the same hue.
2. **Fixed lightness and chroma in CIELAB**: perceptual lightness is fixed at L\* 62 and chroma at 78, so no project looks paler or brighter than its neighbors in the charts.
3. **Golden angle (137.5°)**: if the hue suggested by the name is less than 40° from one already in use, it's rotated by the golden angle until it finds a free spot. With many projects the threshold shrinks on its own as far as the color wheel allows.
4. **Color fixed on first save**: while you type the name, the dot next to the field changes color letter by letter; once saved, the color stays. Fixing a typo in the name won't change how past charts look.

Existing projects, including those imported from a backup, keep the color they have.
