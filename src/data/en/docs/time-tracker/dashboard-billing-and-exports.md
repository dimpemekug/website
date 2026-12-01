---
title: "Dashboard, Billing and Export"
description: "Time Tracker's Dashboard: hours per project, billable share and revenue, past periods with the arrows, filters, PDF and CSV reports and JSON backup."
project: "time-tracker"
order: 5
section: "Analytics & Data"
---

## The Dashboard

The **Dashboard** tab turns logged hours into clear information:

- **Headline total**: the hours worked in the chosen period, with the **Billable** hours and the **Revenue** for the period below it.
- **Comparison and trend**: below the total, the percentage change *vs. previous period* (the week, month or year before, or a custom range of the same length right before it) and a bar chart of hours per day, or per month when the period is longer than two months. Days with no activity stay in the chart, at zero.
- **Hours per project**: a card with one row per project, showing the hours, the share of the total and a bar in the project's color. Tapping a row opens the [project page](/en/projects/time-tracker/docs/projects-and-automatic-colors) with only that period's activities.
- **Billable share**: separates the hours of projects with billing turned on from non-billable ones (e.g. training or internal work).
- **Revenue**: for each billable project, hours multiplied by the hourly rate, VAT included.

Archived projects are left out of the Dashboard and the reports until you restore them.

---

## Periods and Filters

You can analyze your data by choosing:
- **Quick periods**: **Week**, **Month** or **Year**, starting from the current one (weeks start on Monday);
- **Custom range**: any start and end dates (e.g. to prepare a quarterly invoice);
- **Project filter**: one or more projects, to see the hours for a single client.

### Past Periods

With Week, Month or Year, the name of the period (e.g. *November 2026*) sits above the total between two arrows:
- **‹** moves to the previous period, **›** to the next one, up to the current one;
- a past period is shown in full, from its first to its last day, and compared with the whole period before it;
- when you're not on the current period, **Back to today** appears under the name.

That way you can find, say, the month you need to invoice in a few taps, without going through the custom range. The custom range has no arrows.

---

## PDF and CSV Export

The share button at the top of the Dashboard exports the period and filters you're looking at:

- **PDF report**: a laid-out summary of the period with total hours, breakdown by project, billable totals and revenue, plus the list of activities; ready to attach to an invoice or send to a client.
- **CSV**: the raw activity data, with date, start and end times, hours in decimal form, project, title, notes and a daily-total flag, to open in Excel, Numbers or Google Sheets.

---

## JSON Backup and Restore

In **Settings**:
- **Export Data**: creates a `.json` file with all projects and activities.
- **Import Data**: restores your data on any iOS or Android device, with no conversion.
- **Restore Sample Data** and **Reset Database**, in the **Data** section, to try the app or start from scratch.
