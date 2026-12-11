---
title: "Filling in and preparing forms"
description: "How to fill in PDF forms with Nabu, with calculations and formats, how to add fields by hand or with Prepare Form, and how to get suggested values."
project: "nabu"
order: 6
section: "Forms and Signatures"
---

## Filling in a form

Open the PDF and click a field: type in text fields, tick checkboxes, choose from dropdowns and list boxes. On the Mac <kbd>⇥</kbd> moves to the next field; on iPhone and iPad there are ‹ › buttons above the keyboard. The order is the one the form itself sets for each page; fields added in Nabu come after, row by row. After the last field you go back to the first.

Required fields that are still empty are marked and collected in the **Fields to Fill** button, so you can find them quickly. **Clear Form** empties every field.

### Calculations and formats

Many forms do sums and format numbers and dates with small scripts. Nabu doesn't run JavaScript: it recognizes the standard functions used by Acrobat forms and does the same work itself.

- **Numbers**: 0 to 10 decimals, with the form's thousands and decimal separators (1,234.56, 1.234,56, 1'234.56, and variants), negatives with a minus or in parentheses, currency symbol before or after.
- **Percentages**: 0.125 becomes 12.50%.
- **Dates and times** in the format the form asks for.
- **US formats**: ZIP code, phone, and Social Security number.
- **Ranges**: a value outside the allowed minimum and maximum goes back to what it was, with an **Invalid Value** alert.
- **Calculations**: sum, product, average, minimum, and maximum of other fields, or a simple formula with numbers, field names, + − * /, and parentheses. Calculations follow the order the form sets.

## Adding fields by hand

In the **Form** section of the **Markup** toolbar (on the Mac also in **Tools › Form Fields**, on iPhone and iPad in **Annotate › Form Fields**) there are five tools: **Text Field**, **Checkbox**, **Radio Button**, **Dropdown**, and **List Box**. Drag on the page to create the field. The **Radio Button** tool stays active: each click adds an option to the same question.

On the Mac, in the inspector (<kbd>⌘</kbd> <kbd>I</kbd>), give the field a **Name**; for radio buttons you set the **Group** and **Option Value**, for dropdowns and list boxes the **Options**, one per line. Two fields with the same name always have the same value.

Mac only:

- **Highlight Fields** colors every field on the page, so you can see what's left to fill in;
- **Duplicate Across Pages** copies the selected field, with the same name, to every other page: handy for a date or initials that repeat.

## Prepare Form

**Prepare Form** turns a “flat” form, made only to be printed, into one you can fill in. On the Mac it's in the **Form** section of the Markup toolbar; on iPhone and iPad in **Annotate › Form Fields**, together with **Clear Form**.

Nabu looks through every page for closed cells and boxes, lines to write on, rows of underscores (“Date ____”), dot leaders, and boxes drawn as a character (☐). In scans it looks for the lines in the image and, if the page has no text, recognizes it first.

It creates single-line and multi-line text fields, checkboxes, date fields (when the label mentions a date, in your language's format), and rows of boxes for codes such as tax codes or ZIP codes. Each field's name comes from the label next to it. Where there's already a field it doesn't add another.

At the end a bar says how many fields it added: **Remove All** takes them away, **Done** keeps them. One Undo goes back. If the page has nothing that looks like a field, you see **No fields found**.

## Suggest Form Values

On devices with Apple Intelligence the [Assistant](/en/projects/nabu/docs/reading-and-assistant) helps you fill in: on the Mac choose **Tools › Assistant › Suggest Form Values**, on iPhone and iPad open **Tools › Assistant** in the title menu. In the **Fill In the Form** section type the information to use (name, address, dates, numbers…) and choose **Suggest Values**.

Each suggestion has a switch: keep the right ones and confirm with the button that fills in the chosen fields. Suggestions that are empty, equal to the current value, or not valid for the field (an option the dropdown doesn't have, a checkbox without a clear yes or no) are dropped. Everything happens on the device and what you type isn't saved.
