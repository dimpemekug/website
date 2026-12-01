---
title: "Statistics, Costs and Reminders"
description: "Calendar, end-of-period forecast, charts, bills, yearly limits, bill estimate, budget, currency, CO₂ and reading reminders in DomoMeter."
project: "domometer"
order: 4
section: "Features"
---

## The home screen

DomoMeter's home screen shows the status of every utility in the active profile:

- **Reading calendar**: a year in a grid, with the days you logged readings highlighted. Tap a day to see that day's readings and open a utility's history.
- **Utilities**: for each one, usage for the period, the share of the limit, the total, the last reading and how many days ago you took it; with time bands on, the F1, F2 and F3 usage too.
- **Period**: the current month by default. In the utility editor, under **Period on Home**, you can choose a two-month, six-month or yearly period: the limit and forecast are rescaled to match.
- **Bill estimate** and **usage forecast**, if you have entered your tariffs. With a tiered tariff, the estimate also says which tier you have reached and how far the next one is.
- **Add the first reading** (on iOS): if you have set up your utilities but have no readings yet, the home screen shows this button.

---

## Statistics

At the top of the **Statistics** screen you'll find where each utility is heading by the end of the period, compared with the same period a year earlier, and your estimated spending compared the same way. Below:

- **Monthly usage** for the last 12 months, for each utility, with bars split by time band and the monthly limit line; the month in progress is marked separately.
- **Monthly spending**, worked out with the tariff in force in each month; the cost of each bill is spread over its months in proportion to usage.
- **Bills**: the last six bills of the utility in the chart, each with its details, and a **custom range** to see usage between any two dates. See [Tariffs and bills](/en/projects/domometer/docs/tariffs-and-bills).
- **Year-on-year comparison**, to see seasonal trends (e.g. gas in winter, or electricity in summer with the air conditioning on).
- **Advanced statistics**: daily average for the period, most expensive time band and estimated CO₂ per utility and in total.

---

## Yearly limits

For each utility you can set an **expected yearly usage**, a reference limit (e.g. 2,700 kWh a year for electricity or 800 Smc for gas):

1. **Setting it**: enter the limit in the utility editor, in the unit you prefer.
2. **Share used**: DomoMeter shows how much of the limit you have already used; the charts also show the matching monthly limit.
3. **Warnings**: when you get close to the threshold or go past it, the utility's bar changes colour.

---

## Tariffs, bills and budget

If you enter a tariff, DomoMeter also estimates your spending. If you leave it empty, the app shows usage only. Single, time-band and tiered prices, standing charges, excise duty, VAT and billing cycles are explained in [Tariffs and bills](/en/projects/domometer/docs/tariffs-and-bills).

- **Budget**: a spending cap per bill, with the share already used.
- **Currency**: in **Settings › General › Currency**. *Automatic* follows the device's region; if the one you need isn't listed, type its three-letter code (e.g. `CHF`). Changing currency only changes how amounts are shown: tariffs and budgets already entered are not converted.
- **Estimated CO₂**: by entering the kg of CO₂ per unit in the utility editor, the app shows a rough estimate of emissions.

---

## Reading reminders

From **Settings › General › Reminders** you can turn on a reminder for each utility (on iOS with the switch on the utility's row) and, by tapping it, choose:

- the **frequency**: every month, every 2, 3 or 6 months, or once a year;
- the **first month**, the **day** of the month (1 to 28) and the **time**.

The reminder is a local notification, scheduled on the device. If you have already logged that month's reading, the notification doesn't come. The app asks for notification permission only when you turn on the first reminder; if you deny it or turn notifications off in the system settings, the reminders switch off.
