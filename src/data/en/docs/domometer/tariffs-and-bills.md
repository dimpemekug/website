---
title: "Tariffs and bills"
description: "Tariffs in DomoMeter: single, time-band or tiered prices, standing and power charges, excise duty and VAT, billing cycles, the list of bills and custom ranges."
project: "domometer"
order: 5
section: "Features"
---

## Where to set the tariff

Each utility has its own tariff: set it in **Settings** by tapping the utility, in the **Tariff** section of the editor. It is used to estimate your bill: if you leave it empty, DomoMeter shows usage only.

Prices are entered in the unit the utility displays (for example €/m³ or €/L for water) and in the currency chosen in **Settings › General › Currency**. If you change the unit, the editor converts prices and thresholds for you.

---

## The price

Under **Price** choose between:

- **Single**: one price per unit used.
- **Tiered**: different prices for blocks of usage (see below).

If the utility has **time bands** turned on, three prices appear instead of this choice, one each for F1, F2 and F3. Time bands and tiers can't be combined.

### Tiers
Each row is a tier: **Up to** a threshold, with its price. The last row covers everything **Beyond**; if there is only one row it is called **All**. **Add tier** inserts a row before the last one, and the minus button removes one. A price of zero covers free units.

Below the rows:

- **Tiers counted on**: **Bill**, if thresholds start again with each bill, or **Calendar year**, if they count usage since the start of the year (as with gas and water in Italy). With the calendar year, a bill that starts after you have already passed the first threshold begins in the second tier.
- **Method**: **Each tier at its own price** charges every block at its own price; **All at the tier reached** charges all the usage at the price of the last tier reached.
- **Another table above a threshold** (only with tiers counted on the bill): if the bill's usage goes over the **Bill threshold**, the whole bill uses a second set of tiers. This is how some Indian tariffs work, where every price changes above a certain usage.

When you edit a utility that already has readings, a **preview** appears under the tiers: "With 462 kWh in the last bill: €0.00 + €235.00 + €210.00 = €445.00". This lets you check the tiers against a real bill as you type them.

---

## Standing charges, excise duty and VAT

- **Standing charge**: an amount **per day**, **per month** or **per year**, chosen under **Standing charge per**. Each month of a bill counts the whole charge if it is monthly, a twelfth if it is yearly, and its days if it is daily.
- **Contracted power** and **Power charge**: only for utilities measured in kWh. The power charge is an amount per kW per year, multiplied by the contracted power.
- **Tiered excise duty**: added to any price (single, time bands or tiered). Its thresholds always count the calendar year's usage, and each block is charged at its own price. A duty that is the same for every unit is a single **All** tier.
- **VAT percentage**: applied to usage, standing charges and excise duty. Leave it empty if the prices already include it.

---

## Billing cycles

Under **Billing** choose how often the bill arrives: **Monthly**, **Every two months**, **Quarterly**, **Every 4 months**, **Every six months** or **Yearly**.

By default bills follow calendar months: a two-month bill runs from January to February, March to April and so on. If your bill starts on another day, for example "every two months from the 21st", turn on **Starts on a set day** and enter the **First day of a bill**: any one, even an old one, is enough to fix the day and the rhythm. Under the switch the editor shows the dates of the current bill.

The cycle belongs to the utility: electricity, gas and water can each have their own. The bill estimate on Home, the **budget** (a spending cap per bill), the forecast and the comparisons all follow the chosen cycle.

---

## Bills and ranges in Statistics

On the **Statistics** screen, the **Bills** section lists the last six bills of the utility chosen in the chart, newest first: dates, usage and cost, with a **Current** badge on the open one. Tap one for the details (on Android they open in a panel):

- **Period** and **Usage** (on iOS also per time band, if bands are on); for the current bill, usage runs up to the last reading;
- **Tiers**: the units in each block, the price and the cost, the way the supplier prints them; if the other table applied, a note says so;
- **Cost**: **Usage**, **Excise duty**, **Standing charge**, **VAT** and **Total**; for the current bill also the **Estimate at end of bill**.

With **Custom range** you pick any two dates (**From**, **To**, both days included) and see each utility's usage in that period, spread day by day between readings. The cost covers usage only, not the standing charge. On iOS it is a page that opens below the bills; on Android it is a card in Statistics.

---

## How the estimate is worked out

- **On Home**, the bill estimate shows the spending so far in the current cycle and where it is heading at the current rate; the standing charge is counted in full. With tiers it also shows the tier reached and how many units are left before the next one, for example "Tier 2 · 38 kWh to the next".
- **With tiers** the estimate doesn't grow in a straight line: DomoMeter first projects the usage to the end of the bill and then prices it, so you can see when you are about to move into a dearer tier.
- **Monthly spending**: the Statistics chart spreads the cost of each bill over its months in proportion to usage, so the months add up to the bills.
- **Tariff history**: each tariff applies to the months it covered, so switching supplier doesn't rewrite what past months cost. Tiers, the standing charge unit, the power charge and VAT are changed only in the utility editor; in the history a tiered tariff shows as "Tiered (n)".

No tariffs come preloaded: prices and thresholds vary by country and supplier, and you copy them from your own bill.
