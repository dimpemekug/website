---
title: "Filling in and preparing forms"
description: "How to fill in PDF forms with Nabu, add fields by hand or with Prepare Form, export and import form data, and fill in forms from a spreadsheet."
project: "nabu"
order: 7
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

## Exporting and importing data

A form's values can be saved to a separate file and put back into another copy of the same form. On the Mac the commands are in **Tools › Form Fields**, on iPhone and iPad in the **Tools** section of the title menu; they appear when the document has fields.

- **Export Form Data…** saves the values as **FDF** or **XFDF**, which other PDF apps open too, as **CSV**, for Numbers and Excel, or as **JSON**. On the Mac you pick the format with the file extension, on iPhone and iPad with **Format**.
- **Import Form Data…** reads one of these files and puts the values into the fields with the same name; a message says how many fields it filled in and which fields of the file aren't in this form. A single Undo goes back.

## Filling in from a spreadsheet

**Fill In from Spreadsheet…** makes a filled copy of the form for each row of a CSV file (Numbers and Excel export it), with the titles in the first row.

1. Choose the file. In **Columns and Fields** each form field has its column: those with a title like the field's name are already matched, the others you pick or leave on **Don't Use**.
2. In **File names** choose **Numbered** or a column that names each copy.
3. With **Flatten the fields** the values become part of the pages and can't be changed anymore.
4. **Fill In…**: on the Mac choose the folder for the filled forms, and files with a name already there aren't overwritten; on iPhone and iPad they're saved together in a new folder.

## Suggest Form Values

On devices with Apple Intelligence the [Assistant](/en/projects/nabu/docs/reading-and-assistant) helps you fill in: on the Mac choose **Tools › Assistant › Suggest Form Values**, on iPhone and iPad open **Tools › Assistant** in the title menu. In the **Fill In the Form** section type the information to use (name, address, dates, numbers…) and choose **Suggest Values**.

Each suggestion has a switch: keep the right ones and confirm with the button that fills in the chosen fields. Suggestions that are empty, equal to the current value, or not valid for the field (an option the dropdown doesn't have, a checkbox without a clear yes or no) are dropped. Everything happens on the device and what you type isn't saved.
