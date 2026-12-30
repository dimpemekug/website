---
title: "Pomodoro Timer and Activity Log"
description: "The Pomodoro timer anchored to the system clock, logging activities with quick times, and Resume, Duplicate and Undo in Time Tracker."
project: "time-tracker"
order: 4
section: "Productivity"
---

## The Focus Timer

Time Tracker's **Pomodoro** panel is a stopwatch for focused work sessions:

- **Activity and project**: choose the activity (activities are chips you can add and remove, e.g. *Focus*, *Code review*, *Study*) and the project the time goes to.
- **Start, pause and stop**: start the stopwatch, pause it when needed and stop it when the session ends.
- **Easy-to-read clock**: the time shows minutes and seconds, with hours only when needed (*18:28*, *1:05:12*).
- **Anchored to the system clock**: elapsed time doesn't depend on an in-memory count but on the saved start time, so it stays correct even if the app is suspended or closed.
- **Saved as an activity**: when you stop the timer, the session is logged as an activity on the chosen project, with the activity name as its title. Sessions shorter than a minute aren't saved.
- **Cycle ring**: a ring in the project's color fills up toward the end of each cycle, and below the time you see the current cycle and how long is left (e.g. *Pomodoro 1 · 06:31 left*). The timer is still a stopwatch: it logs all the elapsed time, and the cycles are only a goal to aim for. A cycle lasts 25 minutes; you can change it in Settings under **Pomodoro length**: 15, 20, 25, 30, 45, 50, 60 or 90 minutes.
- **Undo**: after you stop, the panel shows *Saved to* and the project name, with an **Undo** button that deletes the activity that was just saved.

---

## Always Visible

While a session is running:
- **inside the app**, a compact bar above the navigation, on every tab, shows the activity, project and time, with a quick pause; tapping it reopens the panel;
- **on iOS**, a **Live Activity** in the Dynamic Island and on the Lock Screen, and a notification with quick pause and stop actions;
- **on Android**, an **ongoing notification** with *Pause*, *Resume* and *Stop* buttons.

Timer notifications can be turned off in Settings.

---

## Logging an Activity by Hand

For hours logged after the fact, open the activity editor and enter:
- **title**, **project** and **notes**;
- the **date** and the **start and end time**, or turn on **daily total** and type the duration directly.

Below the times are the **quick times**:
- **Ended now** moves the end to the current minute and shifts the start with it, so the duration stays the same;
- **15 min**, **30 min**, **1 hr** and **2 hr** give the activity that duration and keep the end where it is: you usually log work you've just finished.

Moving the start moves the end too, so the duration doesn't change. If you switch to the daily total and back, you find the previous times again.

When you edit an existing activity, **Delete** is at the bottom of the page. If you close the editor with unsaved changes, the app asks whether to discard them.

A new activity starts on the project of the last activity you logged, if it's still active; otherwise on the first active project.

On Android there's also a **quick add** at the top of the summary, with just title and project.

---

## Resuming and Duplicating an Activity

In the **Time Entries** list:
- at the top, below the activity calendar, the **Last tracked** card shows the title, date and project of your latest entry; the round ▶︎ button (**Resume**) starts the timer with the same title and project, and tapping the card opens the activity. While a Pomodoro is running the button isn't there;
- swiping a row to the right shows **Resume** and **Edit**; a full swipe triggers **Resume**, which starts the timer with the activity's title and project and opens the Pomodoro panel. If a timer is already running, Resume isn't offered (on Android the swipe then opens the editor);
- touching and holding a row opens a menu with **Edit**, **Resume**, **Duplicate to Today** and **Delete**. *Duplicate to Today* creates a copy with the same time of day and duration on today's date;
- swiping to the left shows **Delete**, which doesn't ask for confirmation: you get the activity back with **Undo** (see below).

---

## Undo

On iOS and Android, after you delete an activity (with a swipe, from the menu or from the edit page) an *Activity deleted* notice with an **Undo** button appears at the bottom for 5 seconds; it puts back the same activity with the same times. The same notice appears when you archive or restore a project (see [Projects and Colors](/en/projects/time-tracker/docs/projects-and-automatic-colors)). A new notice replaces the previous one, and **Undo** always reverses the action named in the notice.

With VoiceOver (iOS) the notice is read aloud; on Android it stays on screen longer if your accessibility settings ask for longer timeouts.

---

## Search and Activity Calendar

- **Search**: the *Search entries* field looks for the text in the title, notes and project name. While you search, the app suggests active projects as filters: picking one or more shows only their activities.
- **Activity calendar**: at the top of the list, a year of work in a grid with one square per day, darker when there are more hours. Tapping a day shows the date, the hours and the number of activities; **Show** keeps only that day in the list, and **Show all days** removes the filter.

---

## Title Suggestions

Typing the same titles every day (*Daily standup*, *Code review*, *Documentation*) wastes time. As you type, Time Tracker suggests titles you've already used:
- the ranking weighs how often and how recently you've used each title;
- tapping a suggestion fills in the field instantly.
